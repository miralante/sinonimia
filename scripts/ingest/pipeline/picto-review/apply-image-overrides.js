#!/usr/bin/env node
/*
 * Closes the entries whose last image write cannot be reached by rewriting
 * the image where it is written.
 *
 * The anchor rule of scripts/ingest/pipeline/shared/replace-entry-image.js
 * finds the image of an entry by walking from the entry's own anchor to the
 * next one. That works for the shapes that write the id inside the object:
 *
 *   {id:"x",word:"…",image:{id:7024,alt:"…"}}
 *
 * but not for the shapes that write the id somewhere else:
 *
 *   add("x","Word",…)            the picture lives in the helper, shared by
 *                                 every entry the helper adds;
 *   d.push({id:"x",…,image:{...other.image}})   the picture is inherited
 *                                 from another entry;
 *   {"x":{…,image:{id:7024,…}}}   an update map keyed by the id;
 *   {"x":{…}}                     an update map that does not mention the
 *                                 picture at all, so the entry keeps the
 *                                 one it was born with.
 *
 * For those, the picture is set where the entry is written, but not in a
 * field the rewriter can touch. This pass writes the decided picture in an
 * explicit block, appended to the last shard that mentions the entry, so the
 * block runs after every write of that entry and the entry keeps the decided
 * picture.
 *
 * The block is marked with a sentinel comment, so the pass can be run again
 * and it rewrites its own block instead of piling blocks up, keeping the
 * entries it already held.
 *
 * The pass decides from the picture every entry really shows (the sources
 * loaded in order), not from the generated index: the index is one step
 * behind the sources, and a disagreement between the two is exactly what
 * this block exists to settle.
 *
 * Usage:
 *   node scripts/ingest/pipeline/picto-review/apply-image-overrides.js [--dry-run]
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..", "..", "..");
const JS_DIR = path.join(ROOT, "assets", "js");
const STATE_PATH = path.join(ROOT, "scripts", "ingest", "wip", "generic-images-state.jsonl");
const build = require(path.join(ROOT, "scripts", "build", "build-dictionary-data.js"));
const fallbacks = require(path.join(ROOT, "scripts", "content", "pictogram-fallbacks.js"));

const BASE_SENTINEL = "/* Imágenes genéricas sustituidas por la pasada de pictogramas";

const dryRun = process.argv.includes("--dry-run");

function loadState() {
  const done = new Map();
  if (!fs.existsSync(STATE_PATH)) return done;
  fs.readFileSync(STATE_PATH, "utf8")
    .split(/\r?\n/)
    .filter(Boolean)
    .forEach((line) => {
      try {
        const row = JSON.parse(line);
        done.set(row.lang + "|" + row.id, row);
      } catch {
        // A half-written line is skipped.
      }
    });
  return done;
}

function readManifest() {
  const src = fs.readFileSync(path.join(JS_DIR, "dictionary-manifest.js"), "utf8");
  const ctx = {};
  ctx.window = ctx;
  // eslint-disable-next-line no-eval
  eval(src.replace(/window\.SINONIMIA_DICTIONARY_SHARDS/g, "ctx.SINONIMIA_DICTIONARY_SHARDS"));
  return ctx.SINONIMIA_DICTIONARY_SHARDS;
}

// The order the shards are loaded in: the Spanish ones first, then the
// English ones, and inside each language the order of the manifest. The
// example-correction shards are loaded again at the end of the build, but
// they never set a picture, so they are left out here.
function loadOrder(manifest) {
  const order = [];
  ["es", "en"].forEach((lang) => {
    (manifest[lang] || []).forEach((shard) => {
      if (shard.file.endsWith(".manual-examples.js")) return;
      order.push(shard.file);
    });
  });
  return order;
}

// The shards of one language, in load order. The owner of an entry is
// looked for in its own language: a block of the other language would run
// before the shards of this one and would not be the last word.
function shardsOf(manifest, lang) {
  return (manifest[lang] || []).map((shard) => shard.file).filter((file) => !file.endsWith(".manual-examples.js"));
}

// The block that writes the decided pictures of a language. It is appended to
// the shard that owns the entries.
function buildBlock(lang, rows) {
  const entries = [...rows.entries()]
    .sort((a, b) => (a[0] < b[0] ? -1 : 1))
    .map(([id, row]) => {
      return "    " + JSON.stringify(id) + ':{"id":' + row.imageId + ',"alt":' + JSON.stringify(row.alt) + "}";
    })
    .join(",\n");
  return [
    "",
    sentinelFor(lang) + " No editar a mano: lo escribe scripts/ingest/pipeline/picto-review/apply-image-overrides.js. */",
    "(()=>{const d=globalThis.DICCIONARIOS?." + lang + ";if(!d)return;const rows={",
    entries,
    "};for(const [id,image] of Object.entries(rows)){const row=d.find(q=>q.id===id);if(row)row.image={id:image.id,alt:image.alt};}})();",
    "",
  ].join("\n");
}

function sentinelFor(lang) {
  return BASE_SENTINEL + " (" + lang + ").";
}

// The rows a block of a previous run already holds. The body of the block is
// a plain JSON object, so it is read back as one.
function readBlock(text, lang) {
  const rows = new Map();
  let at = text.indexOf(BASE_SENTINEL);
  while (at !== -1) {
    const end = text.indexOf("})();", at);
    const block = end === -1 ? text.slice(at) : text.slice(at, end + 5);
    if (block.indexOf("DICCIONARIOS?." + lang) !== -1) {
      const bodyStart = block.indexOf("const rows={");
      const bodyEnd = block.indexOf("};for(const", bodyStart);
      if (bodyStart !== -1 && bodyEnd !== -1) {
        const body = block.slice(bodyStart + "const rows=".length, bodyEnd + 1);
        try {
          const parsed = JSON.parse(body);
          Object.keys(parsed).forEach((id) => {
            rows.set(id, { imageId: parsed[id].id, alt: parsed[id].alt });
          });
        } catch {
          // A block that cannot be read is written again from scratch.
        }
      }
    }
    at = text.indexOf(BASE_SENTINEL, at + BASE_SENTINEL.length);
  }
  return rows;
}

// Removes the blocks of a previous run, so the pass can be repeated.
function stripBlocks(text) {
  let out = text;
  for (;;) {
    const at = out.indexOf(BASE_SENTINEL);
    if (at === -1) break;
    const end = out.indexOf("\n", out.indexOf("})();", at));
    if (end === -1) {
      out = out.slice(0, at);
      break;
    }
    // The blank lines the previous run left before the block go too, so the
    // file does not grow a new one on every pass.
    const head = out.slice(0, at).replace(/\n+$/, "\n");
    out = head + out.slice(end + 1);
  }
  return out;
}

// The picture every entry really shows: the production dictionaries are the
// sources loaded in order (shards, then the editorial corrections, then the
// rebase overlay). The generated index is one step behind them, and a
// disagreement between the two is exactly what this pass has to settle.
function currentImages() {
  const dictionaries = build.loadProductionDictionaries();
  const out = {};
  Object.keys(dictionaries).forEach((lang) => {
    const map = new Map();
    (dictionaries[lang] || []).forEach((entry) => {
      map.set(entry.id, entry.image ? Number(entry.image.id) : null);
    });
    out[lang] = map;
  });
  return out;
}

function main() {
  writeOverrides();
}

// The pass itself, so the repair pass can run it after it has written the
// decided pictures in the shards.
function writeOverrides(options) {
  const isDryRun = options && options.dryRun !== undefined ? options.dryRun : dryRun;
  const state = loadState();
  const manifest = readManifest();
  const order = loadOrder(manifest);
  // The sources of every shard, read once.
  const sources = new Map();
  order.forEach((file) => {
    if (!sources.has(file)) sources.set(file, fs.readFileSync(path.join(ROOT, file), "utf8"));
  });

  const wanted = new Map(); // lang -> { id -> row }
  ["es", "en"].forEach((lang) => {
    const map = new Map();
    state.forEach((row, key) => {
      if (!key.startsWith(lang + "|")) return;
      if (row.status === "error") return;
      map.set(row.id, row);
    });
    wanted.set(lang, map);
  });

  const byFile = new Map(); // file -> { lang -> { id -> row } }
  const orphans = [];
  const genericIds = fallbacks.genericIds();
  const keepRealByLang = new Map(); // lang -> Set of ids that keep their real picture

  console.log("Leyendo el diccionario actual (las fuentes en orden, no el índice generado)...");
  const current = currentImages();

  ["es", "en"].forEach((lang) => {
    const decided = wanted.get(lang);
    const images = current[lang] || new Map();
    const ownShards = shardsOf(manifest, lang);
    // A generic never replaces a real pictogram: an entry that shows a real
    // picture keeps it, even if an old decision says otherwise.
    const keepReal = new Set();
    decided.forEach((row, id) => {
      const shown = images.get(id);
      if (shown === undefined || shown === null) return;
      // A placeholder is not a real picture: the entry may lose it.
      const shownIsReal = !genericIds.has(Number(shown)) && !fallbacks.isPlaceholderImage(shown);
      if (shownIsReal && genericIds.has(Number(row.imageId))) keepReal.add(id);
    });
    keepRealByLang.set(lang, keepReal);

    decided.forEach((row, id) => {
      if (keepReal.has(id)) return;
      // An entry that is not in the dictionary has no picture to decide.
      if (!images.has(id)) return;
      if (images.get(id) === Number(row.imageId)) return;
      if (typeof row.alt !== "string" || !row.alt) {
        orphans.push({ lang: lang, id: id, reason: "no alt text" });
        return;
      }
      // The last shard of its language that mentions the entry: the block is
      // written there, so it runs after every write of that entry.
      let owner = null;
      for (let i = ownShards.length - 1; i >= 0; i -= 1) {
        const text = sources.get(ownShards[i]);
        if (text.includes('"' + id + '"') || text.includes("'" + id + "'")) {
          owner = ownShards[i];
          break;
        }
      }
      if (!owner) {
        orphans.push({ lang: lang, id: id, reason: "the entry is not written in any shard" });
        return;
      }
      if (!byFile.has(owner)) byFile.set(owner, new Map());
      const perLang = byFile.get(owner);
      if (!perLang.has(lang)) perLang.set(lang, new Map());
      perLang.get(lang).set(id, row);
    });
  });

  console.log(`${byFile.size} shard(s) need an image override.`);
  byFile.forEach((perLang, file) => {
    perLang.forEach((rows, lang) => {
      console.log(`  ${file}: ${rows.size} ${lang} entrada(s).`);
    });
  });
  orphans.forEach((o) => console.log(`  ! ${o.lang}/${o.id}: ${o.reason}.`));

  if (isDryRun) {
    console.log("DRY RUN — no shard was written.");
    return;
  }

  // The shards that already carry a block of a previous run: their rows are
  // kept, because the entries they name are still decided that way, and a
  // block that is written again must not drop them.
  const touched = new Set(byFile.keys());
  order.forEach((file) => {
    if (touched.has(file)) return;
    const text = sources.get(file);
    if (text.indexOf(BASE_SENTINEL) !== -1) touched.add(file);
  });

  touched.forEach((file) => {
    const filePath = path.join(ROOT, file);
    const original = fs.readFileSync(filePath, "utf8");
    let text = stripBlocks(original);
    // The blocks of every language that owns entries in this shard.
    const perLang = byFile.get(file) || new Map();
    ["es", "en"].forEach((lang) => {
      const rows = new Map(readBlock(original, lang));
      const extra = perLang.get(lang);
      if (extra) extra.forEach((row, id) => rows.set(id, row));
      // The entries that keep their real picture lose the row of a previous
      // run: the block runs after the shard, so a row left there would take
      // the picture away for ever.
      const keep = keepRealByLang.get(lang);
      if (keep) keep.forEach((id) => rows.delete(id));
      if (!rows.size) return;
      text += buildBlock(lang, rows);
    });
    fs.writeFileSync(filePath, text, "utf8");
  });
  console.log(`${touched.size} shard(s) written.`);
}

// The block machinery is also used by the repair pass, which has to write the
// same block for the entries it repairs.
module.exports = { BASE_SENTINEL, sentinelFor, buildBlock, readBlock, stripBlocks, readManifest, loadOrder, writeOverrides };

if (require.main === module) main();
