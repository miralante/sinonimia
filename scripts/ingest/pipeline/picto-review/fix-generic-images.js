#!/usr/bin/env node
/*
 * Gives every entry that sits on a GENERIC image a proper picture, in the
 * order the product defines:
 *
 *   1. a real pictogram from a library (ARASAAC directly, OpenSymbols as
 *      the cross-check): the word's own picture, when the banks have one;
 *   2. the generic of the entry's own category
 *      (scripts/content/category-pictogram-defaults.js), when they have none;
 *   3. the default generic image
 *      (scripts/content/generic-pictogram-default.js), when the category
 *      itself has no generic of its own.
 *
 * The target list is the set of entries whose current image is one of the
 * generic pictograms (their own category's, another category's, or the
 * default one). Every target is put through the three steps above, and the
 * pass repeats until no target is left: the state file
 * (scripts/ingest/wip/generic-images-state.jsonl) remembers what each entry
 * already went through, so a re-run picks up exactly where it stopped.
 *
 * Why ARASAAC and not the other banks OpenSymbols aggregates: the app
 * stores every pictogram as img/<id>.png, and <id> is the ARASAAC
 * pictogram id. An OpenSymbols result from another bank (Mulberry, Sclera,
 * Tawasol) has its own id space and would collide with the ARASAAC one, so
 * it cannot be applied automatically — and the project's own rule
 * (scripts/content/search-pictogram.js) says a multi-bank result needs a
 * human before it is trusted. Those candidates are written to the review
 * file instead: scripts/ingest/wip/generic-images-review.md.
 *
 * The pass runs in two phases, because they have very different costs:
 *   --phase=decide  searches the banks and records a decision for every
 *                   target (no shard is written; this is the slow part, and
 *                   it is safe to repeat: the decisions are appended to the
 *                   state file as they are made).
 *   --phase=apply   writes the recorded decisions into the source shards.
 *                   Every shard is read once and written once, which matters
 *                   because some shards are megabytes long and the folder
 *                   lives under OneDrive.
 *
 * The OpenSymbols cross-check is optional (--opensymbols) and off by default:
 * it cannot change any assignment (its ids belong to another bank's id
 * space), it only fills the review file for a human, and its search endpoint
 * answers far slower than ARASAAC (measured: ~6.7 s per search against
 * ~0.12 s for ARASAAC), so a whole pass with it on takes hours. Run it as a
 * second, separate pass over the entries that fell back to a category
 * pictogram.
 *
 * Usage:
 *   node scripts/ingest/pipeline/picto-review/fix-generic-images.js [es|en|all] [--dry-run] [--limit=N] [--retry] [--phase=decide|apply|all] [--opensymbols] [--concurrency=N] [--reverse]
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ROOT = path.join(__dirname, "..", "..", "..", "..");
const fallbacks = require(path.join(ROOT, "scripts", "content", "pictogram-fallbacks.js"));
const build = require(path.join(ROOT, "scripts", "build", "build-dictionary-data.js"));
const { replaceEntryImage, replaceEntryImages } = require(path.join(ROOT, "scripts", "ingest", "pipeline", "shared", "replace-entry-image.js"));

const JS_DIR = path.join(ROOT, "assets", "js");
const WIP_DIR = path.join(ROOT, "scripts", "ingest", "wip");
const STATE_PATH = path.join(WIP_DIR, "generic-images-state.jsonl");
const REVIEW_PATH = path.join(WIP_DIR, "generic-images-review.md");

const args = process.argv.slice(2);
const langArg = args.find((a) => !a.startsWith("--")) || "all";
const dryRun = args.includes("--dry-run");
const retry = args.includes("--retry");
const limitArg = args.find((a) => a.startsWith("--limit="));
const LIMIT = limitArg ? parseInt(limitArg.split("=")[1], 10) : Infinity;
const phaseArg = args.find((a) => a.startsWith("--phase="));
const PHASE = phaseArg ? phaseArg.split("=")[1] : "all";
const cacheArg = args.find((a) => a.startsWith("--cache="));
const CACHE_PATH = cacheArg ? path.resolve(cacheArg.split("=")[1]) : path.join(WIP_DIR, "arasaac-search-cache.json");
// Two workers on the same list would decide the same entries twice, so one
// of them walks the list from the other end: they meet in the middle.
const reverse = args.includes("--reverse");
// The OpenSymbols cross-check only fills the review file for a human, and
// its search is slow, so it is opt-in.
const OPEN_SYMBOLS = args.includes("--opensymbols");
const concurrencyArg = args.find((a) => a.startsWith("--concurrency="));
const CONCURRENCY = concurrencyArg ? Math.max(1, parseInt(concurrencyArg.split("=")[1], 10)) : 8;

const langs = langArg === "all" ? ["es", "en"] : [langArg];

function loadDotEnv() {
  const envPath = path.join(ROOT, ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (!m) continue;
    const key = m[1];
    const value = m[2].replace(/^["']|["']$/, "");
    if (!(key in process.env)) process.env[key] = value;
  }
}
loadDotEnv();

function normalize(s) {
  return String(s)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

// --- the dictionary, read from the generated index shards -------------------

// The index shards carry id, word, synonyms, image id and situacion for every
// entry, so the census is fast; the detail chunks carry the alt text.
function readIndex(lang) {
  const pattern = new RegExp("^dict\\." + lang + "\\.idx\\.\\d+\\.js$");
  const files = fs.readdirSync(JS_DIR).filter((f) => pattern.test(f));
  files.sort((a, b) => Number(a.match(/(\d+)\.js$/)[1]) - Number(b.match(/(\d+)\.js$/)[1]));
  const rows = [];
  for (const file of files) {
    const src = fs.readFileSync(path.join(JS_DIR, file), "utf8");
    const start = src.indexOf("[");
    const end = src.lastIndexOf("]");
    rows.push.apply(rows, JSON.parse(src.slice(start, end).replace(/,\s*$/, "") + "]"));
  }
  return rows.map((r) => ({ id: r[0], word: r[1], synonyms: r[3] || [], imageId: r[4], situacion: r[5] }));
}

function readAlts(lang) {
  const pattern = new RegExp("^dict\\." + lang + "\\.det\\.\\d+\\.js$");
  const files = fs.readdirSync(JS_DIR).filter((f) => pattern.test(f));
  const alts = new Map();
  for (const file of files) {
    const src = fs.readFileSync(path.join(JS_DIR, file), "utf8");
    const start = src.indexOf("{");
    const end = src.lastIndexOf("}");
    const obj = JSON.parse(src.slice(start, end + 1));
    Object.keys(obj).forEach((id) => {
      const alt = obj[id][0];
      if (!alts.has(id)) alts.set(id, alt);
    });
  }
  return alts;
}

// The alt text an image id already shows in a language: the one most entries
// use, so a new entry showing the same picture says the same thing.
function buildAltMap(lang, entries) {
  const counts = new Map();
  entries.forEach((entry) => {
    const alt = entry.alt;
    if (!alt) return;
    if (!counts.has(entry.imageId)) counts.set(entry.imageId, new Map());
    const seen = counts.get(entry.imageId);
    seen.set(alt, (seen.get(alt) || 0) + 1);
  });
  const map = new Map();
  counts.forEach((seen, id) => {
    const best = [...seen.entries()].sort((a, b) => b[1] - a[1])[0];
    map.set(id, best[0]);
  });
  return map;
}

// The alt map of a language, read once. The English pass needs the Spanish
// one too: when the alt of a picture is the same string in both languages,
// the English alt is the Spanish one carried over, and the English keywords
// of the picture are the honest alt.
const altMaps = new Map();
function altMapOf(lang) {
  if (!altMaps.has(lang)) {
    const entries = readIndex(lang);
    const alts = readAlts(lang);
    entries.forEach((entry) => {
      entry.alt = alts.get(entry.id);
    });
    altMaps.set(lang, buildAltMap(lang, entries));
  }
  return altMaps.get(lang);
}

// --- the pictogram banks ----------------------------------------------------

let openSymbolsToken = null;

async function getOpenSymbolsToken() {
  if (openSymbolsToken) return openSymbolsToken;
  const secret = process.env.OPENSYMBOLS_SECRET;
  if (!secret) return null;
  try {
    const res = await fetch("https://www.opensymbols.org/api/v2/token?secret=" + encodeURIComponent(secret), { method: "POST" });
    if (!res.ok) return null;
    const data = await res.json();
    openSymbolsToken = data.access_token || null;
    return openSymbolsToken;
  } catch {
    return null;
  }
}

async function searchOpenSymbols(term, locale) {
  const token = await getOpenSymbolsToken();
  if (!token) return [];
  const url =
    "https://www.opensymbols.org/api/v2/symbols?q=" + encodeURIComponent(term) +
    "&locale=" + encodeURIComponent(locale) +
    "&access_token=" + encodeURIComponent(token);
  // A hanging request would stall the whole batch, so every call has a
  // deadline: a bank that does not answer in time is simply "no result".
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) return [];
  const results = await res.json();
  return results.map((r) => ({ name: r.name, bank: r.repo_key, license: r.license, author: r.author, imageUrl: r.image_url }));
}

async function searchArasaac(term, locale) {
  const url = "https://api.arasaac.org/api/pictograms/" + encodeURIComponent(locale) + "/search/" + encodeURIComponent(term);
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (res.status === 404) return [];
  if (!res.ok) throw new Error("ARASAAC HTTP " + res.status);
  const results = await res.json();
  return results.map((p) => ({
    id: p._id,
    schematic: !!p.schematic,
    keywords: (p.keywords || []).map((k) => k.keyword).filter(Boolean),
  }));
}

async function downloadImage(id) {
  const dest = path.join(ROOT, "img", id + ".png");
  if (fs.existsSync(dest)) return true;
  const url = "https://static.arasaac.org/pictograms/" + id + "/" + id + "_500.png";
  const res = await fetch(url);
  if (!res.ok) return false;
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  return true;
}

// --- the state file ---------------------------------------------------------

// One line per decision, appended: the pass writes it thousands of times,
// and a JSON object would have to be rewritten whole every time.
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
        // A half-written line is skipped; the entry is decided again.
      }
    });
  return done;
}

function appendState(row) {
  if (!fs.existsSync(WIP_DIR)) fs.mkdirSync(WIP_DIR, { recursive: true });
  fs.appendFileSync(STATE_PATH, JSON.stringify(row) + "\n", "utf8");
}

function loadJson(file, fallback) {
  if (!fs.existsSync(file)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

// --- the source shards ------------------------------------------------------

function readManifest() {
  const src = fs.readFileSync(path.join(JS_DIR, "dictionary-manifest.js"), "utf8");
  const ctx = {};
  ctx.window = ctx;
  // eslint-disable-next-line no-eval
  eval(src.replace(/window\.SINONIMIA_DICTIONARY_SHARDS/g, "ctx.SINONIMIA_DICTIONARY_SHARDS"));
  return ctx.SINONIMIA_DICTIONARY_SHARDS;
}

// Which shard holds which entry id. One pass over the shards of a language.
function buildShardIndex(files) {
  const index = new Map();
  files.forEach((file) => {
    const src = fs.readFileSync(path.join(ROOT, file), "utf8");
    // Every id the shard writes, in any of its formats.
    const re = /(?:["']id["']|\bid)\s*[:=]{1,3}\s*["']([^"']+)["']|\bset\s*\(\s*["']([^"']+)["']/g;
    let match;
    while ((match = re.exec(src)) !== null) {
      const id = match[1] || match[2];
      if (!id) continue;
      if (!index.has(id)) index.set(id, []);
      const list = index.get(id);
      if (list[list.length - 1] !== file) list.push(file);
    }
  });
  return index;
}

// A rewritten shard has to stay a valid script and keep every entry it
// had: a rewrite that loses a line or breaks the syntax is a bug, not a
// change. Returns the problem found, or null when the shard is fine.
function checkShard(original, rewritten) {
  try {
    new vm.Script(rewritten, { filename: "shard" });
  } catch (err) {
    return "syntax error: " + err.message;
  }
  const count = (text) => (text.match(/(?:["']id["']|\bid)\s*[:=]/g) || []).length;
  const before = count(original);
  const after = count(rewritten);
  if (before !== after) return "entry count changed: " + before + " -> " + after;
  const lines = (text) => text.split(/\r?\n/).length;
  if (lines(original) !== lines(rewritten)) return "line count changed: " + lines(original) + " -> " + lines(rewritten);
  return null;
}

// The dictionary is built from the source shards plus two decision layers:
// the editorial corrections (synonym-corrections-<lang>.json) and the rebase
// overlay (rebase-merge-09fc.json). Both are applied on top of the shards,
// and both can carry an image in their `set` blocks. When they do, that
// image is the one the dictionary ends up with, so the decided picture has
// to be written there as well — otherwise an entry whose picture was fixed
// editorially keeps the old generic one and the pass looks half done.
//
// The files are rewritten with the same shape they already have (two-space
// JSON), so the diff only shows the pictures that changed.
function applyImagesToDecisions(rows) {
  const wanted = new Map(rows.map((row) => [row.lang + "|" + row.id, row]));
  const DECISIONS_DIR = path.join(ROOT, "scripts", "ingest", "pipeline", "decisions");

  ["es", "en"].forEach((lang) => {
    const file = path.join(DECISIONS_DIR, "synonym-corrections-" + lang + ".json");
    if (!fs.existsSync(file)) return;
    const data = JSON.parse(fs.readFileSync(file, "utf8"));
    let touched = 0;
    let kept = 0;
    data.forEach((decision) => {
      const row = wanted.get(lang + "|" + decision.entry);
      if (!row || !decision.set || !decision.set.image) return;
      if (wouldLosePicture([decision.set.image.id], row.imageId)) {
        kept += 1;
        return;
      }
      decision.set.image = { id: Number(row.imageId), alt: row.alt };
      touched += 1;
    });
    if (touched && !dryRun) fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n", "utf8");
    console.log(`  synonym-corrections-${lang}.json: ${touched} image(s) updated.`);
    if (kept) console.log(`  synonym-corrections-${lang}.json: ${kept} picture(s) kept (a generic never replaces a real one).`);
  });

  const overlayFile = path.join(DECISIONS_DIR, "rebase-merge-09fc.json");
  if (!fs.existsSync(overlayFile)) return;
  const overlay = JSON.parse(fs.readFileSync(overlayFile, "utf8"));
  let touched = 0;
  let kept = 0;
  Object.keys(overlay.languages || {}).forEach((lang) => {
    const merge = overlay.languages[lang];
    Object.keys(merge.updates || {}).forEach((id) => {
      const update = merge.updates[id];
      const row = wanted.get(lang + "|" + id);
      if (!row || !update.set || !update.set.image) return;
      if (wouldLosePicture([update.set.image.id], row.imageId)) {
        kept += 1;
        return;
      }
      update.set.image = { id: Number(row.imageId), alt: row.alt };
      touched += 1;
    });
    (merge.add || []).forEach((entry) => {
      const row = wanted.get(lang + "|" + entry.id);
      if (!row || !entry.image) return;
      if (wouldLosePicture([entry.image.id], row.imageId)) {
        kept += 1;
        return;
      }
      entry.image = { id: Number(row.imageId), alt: row.alt };
      touched += 1;
    });
  });
  if (touched && !dryRun) fs.writeFileSync(overlayFile, JSON.stringify(overlay, null, 2) + "\n", "utf8");
  console.log(`  rebase-merge-09fc.json: ${touched} image(s) updated.`);
  if (kept) console.log(`  rebase-merge-09fc.json: ${kept} picture(s) kept (a generic never replaces a real one).`);
}

// --- the pass ---------------------------------------------------------------

(async () => {
  const done = loadState();
  const cache = loadJson(CACHE_PATH, {});
  const manifest = readManifest();
  const review = [];
  const failed = [];

  // Every generic pictogram has to be in img/ before an entry can point at
  // it: the app serves them locally and the offline copy needs the file.
  if (!dryRun && PHASE !== "apply") {
    const missing = [];
    for (const id of fallbacks.genericIds()) {
      if (!fs.existsSync(path.join(ROOT, "img", id + ".png"))) missing.push(id);
    }
    for (const id of missing) {
      const ok = await downloadImage(id);
      console.log(`  generic pictogram ${id}: ${ok ? "downloaded" : "COULD NOT BE DOWNLOADED"}`);
    }
  }

  // The picture every entry really shows: the production dictionaries are
  // the sources loaded in order (shards, then the editorial corrections,
  // then the rebase overlay). The generated index is one step behind them,
  // and a census taken from the index mistakes the entries that have a
  // real pictogram for the ones that have none: the pass then writes a
  // generic over a real picture.
  const dictionaries = build.loadProductionDictionaries();

  for (const lang of langs) {
    const entries = readIndex(lang);
    const alts = readAlts(lang);
    entries.forEach((entry) => {
      entry.alt = alts.get(entry.id);
    });
    // The picture the entry shows today, from the sources.
    const effective = new Map();
    (dictionaries[lang] || []).forEach((entry) => {
      effective.set(entry.id, entry.image ? Number(entry.image.id) : null);
    });
    entries.forEach((entry) => {
      const image = effective.get(entry.id);
      if (image !== undefined && image !== null) entry.imageId = image;
    });
    const altByImage = altMapOf(lang);
    const spanishAlts = lang === "en" ? altMapOf("es") : null;
    const useCount = new Map();
    entries.forEach((entry) => useCount.set(entry.imageId, (useCount.get(entry.imageId) || 0) + 1));

    const genericIds = fallbacks.genericIds();
    // A target is an entry that shows a generic picture or a placeholder:
    // the filler the corrections wrote when they had nothing, or a generic
    // the category has already replaced. Both have to be decided again.
    const targets = entries.filter((entry) => genericIds.has(entry.imageId) || fallbacks.isPlaceholderImage(entry.imageId));
    const pending = targets.filter((entry) => {
      if (retry) return true;
      const row = done.get(lang + "|" + entry.id);
      return !row || row.status === "error";
    });
    if (reverse) pending.reverse();
    const wanted = pending.slice(0, LIMIT);

    console.log(`\n[${lang}] ${entries.length} entries, ${targets.length} on a generic image, ${pending.length} to decide this run${dryRun ? " (DRY RUN — no writes)" : ""}.`);

    if (PHASE !== "apply" && wanted.length) {
      let processed = 0;
      let stateSize = fs.existsSync(STATE_PATH) ? fs.statSync(STATE_PATH).size : 0;
      for (let i = 0; i < wanted.length; i += 250) {
        // Another worker may be deciding entries at the same time: the
        // state file is the shared memory, so it is re-read whenever it
        // grows and the entries it already holds are skipped.
        const currentSize = fs.existsSync(STATE_PATH) ? fs.statSync(STATE_PATH).size : 0;
        if (currentSize !== stateSize) {
          stateSize = currentSize;
          loadState().forEach((row, key) => done.set(key, row));
        }
        const batch = wanted.slice(i, i + 250).filter((entry) => {
          const row = done.get(lang + "|" + entry.id);
          return !row || row.status === "error";
        });
        if (!batch.length) continue;
        const decisions = [];
        for (let j = 0; j < batch.length; j += CONCURRENCY) {
          const chunk = batch.slice(j, j + CONCURRENCY);
          const results = await Promise.all(chunk.map((entry) => decide(entry, lang, altByImage, useCount, cache, spanishAlts)));
          results.forEach((result, k) => decisions.push({ entry: chunk[k], result }));
        }
        decisions.forEach(({ entry, result }) => {
          const row = {
            lang: lang,
            id: entry.id,
            word: entry.word,
            situacion: entry.situacion,
            status: result.status,
            imageId: result.imageId,
            alt: result.alt,
            term: result.term || null,
            at: new Date().toISOString(),
          };
          if (!dryRun) appendState(row);
          done.set(lang + "|" + entry.id, row);
          if (result.openSymbolsHit) review.push({ ...row, ...result.openSymbolsHit });
        });
        processed += batch.length;
        // The search cache is a pure shortcut: it is written every few
        // batches, not every batch, because it grows to a few megabytes and
        // this folder lives under OneDrive.
        if (!dryRun && processed % 2500 === 0) fs.writeFileSync(CACHE_PATH, JSON.stringify(cache));
        const counts = decisions.reduce((acc, { result }) => {
          const key = result ? result.status : "error";
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        }, {});
        console.log(
          `[${lang}] ${processed}/${wanted.length} decided — library: ${counts.library || 0}, category: ${counts.category || 0}, default generic: ${counts.generic || 0}, errors: ${counts.error || 0}`
        );
      }
    }

    if (PHASE !== "decide") {
      // The apply phase: every shard that holds a decided entry is read
      // once and written once.
      const shardIndexes = buildShardIndex(manifest[lang].map((s) => s.file));
      const byFile = new Map();
      for (const [key, row] of done) {
        if (!key.startsWith(lang + "|")) continue;
        if (row.status === "error") continue;
        const files = shardIndexes.get(row.id) || [];
        files.forEach((file) => {
          if (!byFile.has(file)) byFile.set(file, []);
          byFile.get(file).push(row);
        });
      }
      let touched = 0;
      let kept = 0;
      byFile.forEach((rows, file) => {
        const filePath = path.join(ROOT, file);
        const original = fs.readFileSync(filePath, "utf8");
        // The whole shard is rewritten in one pass: the single-entry
        // version walked it once per entry, which on the big shards meant
        // tens of gigabytes of scanning.
        //
        // The first pass reads what each entry shows today. The generated
        // index is one step behind the shards, so an entry that already has
        // a real pictogram can still look generic there; writing the
        // decided generic over it would take the picture away.
        const report = {};
        replaceEntryImages(original, rows, report);
        const writable = rows.filter((row) => {
          if (!wouldLosePicture(report.previous ? report.previous.get(row.id) : null, row.imageId)) return true;
          kept += 1;
          return false;
        });
        const src = replaceEntryImages(original, writable) || original;
        const problem = checkShard(original, src);
        if (problem) {
          console.error(`  ! ${file}: ${problem} — the file was left untouched.`);
          failed.push({ file: file, problem: problem });
          return;
        }
        if (src !== original && !dryRun) {
          fs.writeFileSync(filePath, src, "utf8");
          touched += 1;
        }
      });
      console.log(`[${lang}] apply: ${byFile.size} shard(s) with decided entries, ${touched} written.`);
      if (kept) console.log(`[${lang}] apply: ${kept} picture(s) kept (a generic never replaces a real one).`);
    }
  }

  if (PHASE !== "decide") {
    // The dictionary is not only the source shards. The editorial
    // corrections (synonym-corrections-<lang>.json) and the rebase overlay
    // (rebase-merge-09fc.json) are applied on top of them, and their `set`
    // blocks can carry an image. When they do, that image is the one the
    // dictionary ends up with — an entry whose picture was fixed
    // editorially keeps the old generic one unless the decided picture is
    // written there too.
    const decidedRows = [];
    for (const [key, row] of done) {
      if (row.status === "error") continue;
      decidedRows.push(row);
    }
    applyImagesToDecisions(decidedRows);
  }

  if (review.length && !dryRun) {
    const lines = [
      "# Pictogram candidates that need a human decision",
      "",
      "These entries fall back to their category's generic pictogram, but OpenSymbols",
      "has a candidate from another bank. The project's rule is that a multi-bank",
      "result is applied by hand (see scripts/content/search-pictogram.js): its id",
      "belongs to that bank's own id space and does not fit img/<arasaac-id>.png.",
      "",
    ];
    review.forEach((r) => {
      lines.push(`- **${r.lang}/${r.id}** (${r.word}, [${r.situacion}]) — "${r.name}" [${r.bank}, ${r.license}, ${r.author}] ${r.imageUrl} (matched "${r.term}")`);
    });
    fs.writeFileSync(REVIEW_PATH, lines.join("\n") + "\n");
    console.log(`\nReview file: ${REVIEW_PATH} (${review.length} candidates)`);
  }

  if (failed.length) {
    console.log(`\n${failed.length} shard(s) were left untouched because the rewrite broke them:`);
    failed.forEach((f) => console.log(`  - ${f.file}: ${f.problem}`));
  }
  if (!dryRun) fs.writeFileSync(CACHE_PATH, JSON.stringify(cache));
})();

// A generic never replaces a real pictogram: the pass improves a picture, it
// never takes one away. `previousIds` are the pictograms the entry shows
// today and `newImageId` the one the pass decided.
//
// A placeholder is not a real pictogram: it is the filler the editorial
// corrections wrote when they had nothing, so the generic may replace it.
function wouldLosePicture(previousIds, newImageId) {
  if (!fallbacks.isGenericImage(newImageId)) return false;
  return (previousIds || []).some((id) => id !== null && id !== undefined &&
    !fallbacks.isGenericImage(id) && !fallbacks.isPlaceholderImage(id));
}

// The three steps of the order, for one entry.
async function decide(entry, lang, altByImage, useCount, cache, spanishAlts) {
  const terms = [entry.word, ...(entry.synonyms || []).slice(0, 2)].filter(Boolean);
  let openSymbolsHit = null;

  for (const term of terms) {
    const key = lang + "|" + normalize(term);
    let candidates = cache[key];
    if (!candidates) {
      try {
        const results = await searchArasaac(term, lang);
        candidates = results
          .filter((r) => !r.schematic)
          .map((r) => ({ id: r.id, keywords: r.keywords }));
        cache[key] = candidates;
      } catch (err) {
        cache[key] = [];
        return { status: "error", error: err.message, imageId: entry.imageId, alt: entry.alt };
      }
    }
    const normTerm = normalize(term);
    // A library hit is only a library hit when its id is not one of the
    // project's own generic pictograms. Those ids mean "the generic of a
    // category", and several of them are also the exact ARASAAC keyword
    // match for a word of the dictionary: 12260 is the generic of
    // "seguridad" and ARASAAC also returns it for "proteccion", 4630 is the
    // generic of "finanzas" and is also the match for "dinero". A hit on
    // one of them is not a picture of the word, it is a generic wearing the
    // clothes of one, and the entry ends up showing the generic of another
    // category.
    //
    // A placeholder id is not a picture either: it is the filler the
    // corrections wrote when they had nothing, or a generic the category
    // has already replaced. It is never assigned to an entry.
    const usable = candidates.filter(
      (c) => !fallbacks.isGenericImage(c.id) && !fallbacks.isPlaceholderImage(c.id) &&
        c.keywords.some((kw) => normalize(kw) === normTerm)
    );
    if (usable.length) {
      // The least-used picture wins, so the dictionary does not pile every
      // word of a family onto one image.
      const best = usable.slice().sort((a, b) => (useCount.get(a.id) || 0) - (useCount.get(b.id) || 0))[0];
      const downloaded = await downloadImage(best.id);
      if (!downloaded) {
        return { status: "error", error: "could not download pictogram " + best.id, imageId: entry.imageId, alt: entry.alt };
      }
      // The alt of the picture in this language, unless it is the Spanish
      // one carried over: then the keywords of the picture in this language
      // are the honest alt.
      let alt = altByImage.get(best.id) || null;
      if (alt && spanishAlts && spanishAlts.get(best.id) === alt) alt = null;
      alt = alt || buildAlt(best.keywords) || entry.alt;
      return { status: "library", imageId: best.id, alt: alt, term: term };
    }
    // OpenSymbols is the cross-check for the other banks: its candidates go
    // to the review file, they are never applied by hand (see the file
    // header). Only the word itself is looked up there; the synonyms are
    // already covered by ARASAAC's own search above.
    if (OPEN_SYMBOLS && !openSymbolsHit && term === terms[0]) {
      try {
        const hits = await searchOpenSymbols(term, lang);
        if (hits.length) {
          const hit = hits[0];
          openSymbolsHit = { name: hit.name, bank: hit.bank, license: hit.license, author: hit.author, imageUrl: hit.imageUrl, term: term };
        }
      } catch {
        // OpenSymbols is best-effort: it only feeds the review file.
      }
    }
  }

  const category = fallbacks.categoryFallback(entry.situacion, lang);
  if (category) return { status: "category", imageId: category.id, alt: category.alt, term: null, openSymbolsHit: openSymbolsHit };
  const generic = fallbacks.genericFallback(lang);
  return { status: "generic", imageId: generic.id, alt: generic.alt, term: null, openSymbolsHit: openSymbolsHit };
}

function buildAlt(keywords) {
  const text = (keywords || []).slice(0, 3).join(", ");
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : null;
}
