#!/usr/bin/env node
/*
 * Repairs the entries the picture pass left in a bad state.
 *
 * Two defects, two rules:
 *
 *   LOST   the entry had a real pictogram and now shows a generic. The
 *          pass decides from the generated index, which is one step behind
 *          the sources, so it can mistake an entry that has a real picture
 *          for one that has none and write a generic over it. The rule
 *          from now on: a generic NEVER replaces a real pictogram.
 *
 *   WRONG  the entry shows the generic of ANOTHER category. The category
 *          generics are real pictograms of the banks, and some of them are
 *          also the exact ARASAAC keyword match for a word of the
 *          dictionary: 12260 is the generic of "seguridad" and ARASAAC also
 *          returns it for "proteccion"; 4630 is the generic of "finanzas"
 *          and ARASAAC also returns it for "dinero". A library hit on one of
 *          those ids is not a picture of the word, it is a generic wearing
 *          the clothes of one. The rule from now on: a library hit is only
 *          a library hit when its id is NOT one of the project's own
 *          generic ids.
 *
 * The repair works on the picture every entry really shows, which is the
 * one the production dictionaries produce when the sources are loaded in
 * order (scripts/ingest/explore/effective-images.js). The generated index
 * is not used: it is one step behind the sources, and the defect is
 * exactly a disagreement between the two.
 *
 * The repair runs in three steps:
 *
 *   --step=decide   re-decides the defective entries with the fixed rule.
 *                   A LOST entry keeps the picture it had (the pass only
 *                   improves, it never degrades). A WRONG entry is decided
 *                   again: a real picture of the word if the banks have
 *                   one, its own category's generic if they do not.
 *   --step=apply    writes the decisions into the shards, the editorial
 *                   corrections and the rebase overlay — the three places
 *                   that decide the picture the app shows.
 *   --step=override writes the explicit override block for the entries
 *                   whose last write of the picture cannot be reached by
 *                   the anchor rule.
 *
 * Usage:
 *   node scripts/ingest/pipeline/picto-review/repair-generic-images.js [es|en|all] [--step=decide|apply|override|all] [--dry-run] [--online]
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..", "..", "..");
const JS_DIR = path.join(ROOT, "assets", "js");
const DEC_DIR = path.join(ROOT, "scripts", "ingest", "pipeline", "decisions");
const WIP_DIR = path.join(ROOT, "scripts", "ingest", "wip");
const STATE_PATH = path.join(WIP_DIR, "generic-images-state.jsonl");
const CACHE_PATH = path.join(WIP_DIR, "arasaac-search-cache.json");
const HEAD_IMAGES = path.join(WIP_DIR, "effective-head.json");
const NOW_IMAGES = path.join(WIP_DIR, "effective-now.json");

const fallbacks = require(path.join(ROOT, "scripts", "content", "pictogram-fallbacks.js"));
const build = require(path.join(ROOT, "scripts", "build", "build-dictionary-data.js"));
const { replaceEntryImages } = require(path.join(ROOT, "scripts", "ingest", "pipeline", "shared", "replace-entry-image.js"));
const overrides = require(path.join(ROOT, "scripts", "ingest", "pipeline", "picto-review", "apply-image-overrides.js"));

const args = process.argv.slice(2);
const langArg = args.find((a) => !a.startsWith("--")) || "all";
const stepArg = args.find((a) => a.startsWith("--step="));
const STEP = stepArg ? stepArg.split("=")[1] : "all";
const dryRun = args.includes("--dry-run");
const online = args.includes("--online");
const langs = langArg === "all" ? ["es", "en"] : [langArg];

function normalize(s) {
  return String(s)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

function readJson(file, fallback) {
  if (!fs.existsSync(file)) return fallback;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function writeJson(file, data) {
  if (!fs.existsSync(path.dirname(file))) fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 1) + "\n", "utf8");
}

// --- the state of the pass ----------------------------------------------------

// The decisions the pass took, one row per entry. The last row of an entry
// is the one that counts: the file is append-only, so a repair is appended
// on top of the decision it corrects.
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

function appendState(row) {
  fs.appendFileSync(STATE_PATH, JSON.stringify(row) + "\n", "utf8");
}

// --- the defects --------------------------------------------------------------

// The picture every entry shows now, and the one it showed in HEAD.
function loadImages() {
  return { head: readJson(HEAD_IMAGES, {}), now: readJson(NOW_IMAGES, {}) };
}

// The entries the repair has to fix.
//
//   lost   the entry shows a generic and HEAD showed a real pictogram.
//   wrong  the entry shows the generic of another category. The default
//          generic is not "another category": it is the last resort, the
//          one every category falls back to when it has no generic of its
//          own.
function findDefects(lang, head, now) {
  const genericIds = fallbacks.genericIds();
  const defaultId = fallbacks.genericFallback(lang).id;
  const lost = [];
  const wrong = [];
  const entries = now[lang] || {};
  Object.keys(entries).forEach((id) => {
    const entry = entries[id];
    const old = (head[lang] || {})[id];
    if (!old) return;
    const image = Number(entry.image);
    if (!genericIds.has(image)) return;
    if (!genericIds.has(Number(old.image))) {
      lost.push({ id: id, word: entry.word, situacion: entry.situacion, from: Number(old.image), fromAlt: old.alt, to: image });
      return;
    }
    if (image === defaultId) return;
    const own = fallbacks.categoryFallback(entry.situacion, lang);
    if (own && Number(own.id) !== image) {
      wrong.push({ id: id, word: entry.word, situacion: entry.situacion, got: image, own: Number(own.id), ownAlt: own.alt });
    }
  });
  return { lost: lost, wrong: wrong };
}

// --- the fixed rule -----------------------------------------------------------

// A library hit is only a library hit when its id is not one of the project's
// own generic pictograms.
function isLibraryHit(candidate, term) {
  if (fallbacks.isGenericImage(candidate.id)) return false;
  const norm = normalize(term);
  return (candidate.keywords || []).some((kw) => normalize(kw) === norm);
}

// The cache of ARASAAC searches, so the repair does not need the network.
function loadCache() {
  return readJson(CACHE_PATH, {});
}

// The ARASAAC search, for the words the cache does not hold yet.
async function searchArasaac(term, lang) {
  const url = "https://api.arasaac.org/api/pictograms/" + encodeURIComponent(lang) + "/search/" + encodeURIComponent(term);
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (res.status === 404) return [];
  if (!res.ok) throw new Error("ARASAAC " + res.status + " for " + term);
  const data = await res.json();
  return data
    .filter((r) => !r.schematic)
    .map((r) => ({ id: r.id, keywords: r.keywords || [] }));
}

// The alt text a picture shows in this language: the one most entries use.
function buildAltMap(now, lang) {
  const counts = new Map();
  const entries = now[lang] || {};
  Object.keys(entries).forEach((id) => {
    const entry = entries[id];
    if (!entry.alt) return;
    if (!counts.has(entry.image)) counts.set(entry.image, new Map());
    const seen = counts.get(entry.image);
    seen.set(entry.alt, (seen.get(entry.alt) || 0) + 1);
  });
  const altByImage = new Map();
  counts.forEach((seen, id) => {
    const best = [...seen.entries()].sort((a, b) => b[1] - a[1])[0];
    altByImage.set(id, best[0]);
  });
  return altByImage;
}

// Decide one entry again, with the fixed rule.
async function decideAgain(entry, lang, cache, altByImage, useCount) {
  const terms = [entry.word, ...(entry.synonyms || []).slice(0, 2)].filter(Boolean);
  for (const term of terms) {
    const key = lang + "|" + normalize(term);
    let candidates = cache[key];
    if (!candidates) {
      if (!online) continue;
      try {
        candidates = await searchArasaac(term, lang);
      } catch {
        candidates = [];
      }
      cache[key] = candidates;
    }
    const usable = candidates.filter((c) => isLibraryHit(c, term));
    if (usable.length) {
      // The least used picture wins, so the dictionary does not pile every
      // word of a family onto one image.
      const best = usable.slice().sort((a, b) => (useCount.get(a.id) || 0) - (useCount.get(b.id) || 0))[0];
      const alt = altByImage.get(best.id) || buildAlt(best.keywords);
      return { status: "library", imageId: best.id, alt: alt, term: term };
    }
  }
  const category = fallbacks.categoryFallback(entry.situacion, lang);
  if (category) return { status: "category", imageId: category.id, alt: category.alt, term: null };
  const generic = fallbacks.genericFallback(lang);
  return { status: "generic", imageId: generic.id, alt: generic.alt, term: null };
}

// The synonyms of every entry, from the generated index. The index is one
// step behind the sources, but the synonyms of an entry do not change with
// its picture, and the pass looks up the word and its two first synonyms.
function readIndexSynonyms(lang) {
  const pattern = new RegExp("^dict\\." + lang + "\\.idx\\.\\d+\\.js$");
  const files = fs
    .readdirSync(JS_DIR)
    .filter((f) => pattern.test(f))
    .sort((a, b) => Number(a.match(/(\d+)\.js$/)[1]) - Number(b.match(/(\d+)\.js$/)[1]));
  const map = new Map();
  files.forEach((file) => {
    const src = fs.readFileSync(path.join(JS_DIR, file), "utf8");
    const start = src.indexOf("[");
    const end = src.lastIndexOf("]");
    JSON.parse(src.slice(start, end).replace(/,\s*$/, "") + "]").forEach((row) => {
      if (!map.has(row[0])) map.set(row[0], row[3] || []);
    });
  });
  return map;
}

// The alt text of a picture the dictionary does not use yet: its own
// keywords, with the first letter in upper case.
function buildAlt(keywords) {
  const text = (keywords || []).slice(0, 3).join(", ");
  if (!text) return null;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// --- the steps ----------------------------------------------------------------

function decisionsFile(lang) {
  return path.join(WIP_DIR, "repair-decisions-" + lang + ".json");
}

function loadDecisions(lang) {
  return readJson(decisionsFile(lang), []);
}

async function stepDecide(lang) {
  const { head } = loadImages();
  if (!head[lang]) {
    console.log(`[${lang}] falta la imagen efectiva de HEAD (${HEAD_IMAGES}).`);
    return [];
  }
  // The picture every entry shows now is read from the sources, not from a
  // file left behind by an earlier run: the sources are the truth.
  const dictionaries = build.loadProductionDictionaries();
  const live = {};
  live[lang] = {};
  (dictionaries[lang] || []).forEach((entry) => {
    live[lang][entry.id] = {
      image: entry.image ? Number(entry.image.id) : null,
      alt: entry.image ? entry.image.alt : null,
      word: entry.word || null,
      situacion: entry.situacion || null,
    };
  });
  const defects = findDefects(lang, head, live);
  const cache = loadCache();
  const altByImage = buildAltMap(live, lang);
  const indexSynonyms = readIndexSynonyms(lang);
  const useCount = new Map();
  Object.keys(live[lang]).forEach((id) => {
    const image = live[lang][id].image;
    useCount.set(image, (useCount.get(image) || 0) + 1);
  });

  const decided = [];
  for (const d of defects.lost) {
    // The entry had a real pictogram and shows a generic now: it goes back
    // to the picture it had. The pass improves a picture, it never takes one
    // away, so the repair does not look for another one.
    decided.push({
      lang: lang,
      id: d.id,
      word: d.word,
      situacion: d.situacion,
      status: "library",
      imageId: d.from,
      alt: d.fromAlt,
      term: null,
      restored: true,
      at: new Date().toISOString(),
    });
  }
  for (const d of defects.wrong) {
    const entry = { id: d.id, word: d.word, situacion: d.situacion, synonyms: indexSynonyms.get(d.id) || [] };
    const result = await decideAgain(entry, lang, cache, altByImage, useCount);
    decided.push({
      lang: lang,
      id: d.id,
      word: d.word,
      situacion: d.situacion,
      status: result.status,
      imageId: result.imageId,
      alt: result.alt,
      term: result.term,
      at: new Date().toISOString(),
    });
  }

  console.log(`[${lang}] ${defects.lost.length} entrada(s) que perdieron un pictograma y ${defects.wrong.length} con el generico de otra categoria.`);
  decided.forEach((row) => {
    console.log(`  ${row.id} (${row.word}) -> ${row.status}/${row.imageId} ${JSON.stringify(row.alt)}`);
  });
  if (!dryRun) {
    writeJson(decisionsFile(lang), decided);
    decided.forEach((row) => appendState({ ...row, repaired: true }));
    fs.writeFileSync(CACHE_PATH, JSON.stringify(cache), "utf8");
  }
  return decided;
}

function stepApply(lang) {
  const decided = loadDecisions(lang);
  if (!decided.length) {
    console.log(`[${lang}] no hay decisiones reparadas que aplicar.`);
    return;
  }
  const wanted = new Map(decided.map((row) => [row.id, row]));

  // The shards: the picture an entry shows when it is loaded.
  const manifest = overrides.readManifest();
  const shards = (manifest[lang] || []).map((s) => s.file);
  const missing = [];
  // Where each entry could be reached: the shards that mention it and the
  // ones whose image field the rewriter could rewrite.
  const mentions = new Map();
  shards.forEach((file) => {
    const filePath = path.join(ROOT, file);
    // Another session may be writing the same shard: the file is read again
    // before writing, and the change is applied to whatever the file holds
    // at that moment, so a change that landed in between is not lost.
    let original = fs.readFileSync(filePath, "utf8");
    let rows = [];
    let rewritten = null;
    let report = {};
    for (let attempt = 0; attempt < 3; attempt += 1) {
      rows = [];
      wanted.forEach((row, id) => {
        if (original.indexOf('"' + id + '"') !== -1 || original.indexOf("'" + id + "'") !== -1) rows.push(row);
      });
      if (!rows.length) return;
      report = {};
      rewritten = replaceEntryImages(original, rows, report);
      const fresh = fs.readFileSync(filePath, "utf8");
      if (fresh === original) break;
      original = fresh;
      rewritten = null;
    }
    if (!rows.length) return;
    rows.forEach((row) => {
      if (!mentions.has(row.id)) mentions.set(row.id, { files: [], placed: false });
      const seen = mentions.get(row.id);
      seen.files.push(file);
      if (!report.missing || report.missing.indexOf(row.id) === -1) seen.placed = true;
    });
    if (report.missing && report.missing.length) {
      report.missing.forEach((id) => missing.push({ id: id, file: file }));
    }
    if (!rewritten || rewritten === original) return;
    if (!dryRun) fs.writeFileSync(filePath, rewritten, "utf8");
    console.log(`  ${file}: ${rows.length} entrada(s).`);
  });

  // The entries whose picture the rewriter could not reach anywhere: their
  // image is not in a field that can be rewritten, so the override block is
  // the only place where it can be set.
  const unplaced = [];
  wanted.forEach((row, id) => {
    const seen = mentions.get(id);
    if (!seen || !seen.placed) unplaced.push(id);
  });
  if (!dryRun) writeJson(path.join(WIP_DIR, "repair-unplaced-" + lang + ".json"), unplaced);

  // The editorial corrections.
  const corrFile = path.join(DEC_DIR, "synonym-corrections-" + lang + ".json");
  if (fs.existsSync(corrFile)) {
    const data = JSON.parse(fs.readFileSync(corrFile, "utf8"));
    let touched = 0;
    data.forEach((decision) => {
      const row = wanted.get(decision.entry);
      if (!row || !decision.set || !decision.set.image) return;
      decision.set.image = { id: Number(row.imageId), alt: row.alt };
      touched += 1;
    });
    if (touched && !dryRun) fs.writeFileSync(corrFile, JSON.stringify(data, null, 2) + "\n", "utf8");
    console.log(`  synonym-corrections-${lang}.json: ${touched} imagen(es).`);
  }

  // The rebase overlay.
  const overlayFile = path.join(DEC_DIR, "rebase-merge-09fc.json");
  if (fs.existsSync(overlayFile)) {
    const overlay = JSON.parse(fs.readFileSync(overlayFile, "utf8"));
    let touched = 0;
    Object.keys(overlay.languages || {}).forEach((l) => {
      const merge = overlay.languages[l];
      Object.keys(merge.updates || {}).forEach((id) => {
        const row = wanted.get(id);
        const update = merge.updates[id];
        if (!row || !update || !update.set || !update.set.image) return;
        update.set.image = { id: Number(row.imageId), alt: row.alt };
        touched += 1;
      });
      (merge.add || []).forEach((entry) => {
        const row = wanted.get(entry.id);
        if (!row || !entry.image) return;
        entry.image = { id: Number(row.imageId), alt: row.alt };
        touched += 1;
      });
    });
    if (touched && !dryRun) fs.writeFileSync(overlayFile, JSON.stringify(overlay, null, 2) + "\n", "utf8");
    console.log(`  rebase-merge-09fc.json: ${touched} imagen(es).`);
  }

  if (missing.length) {
    console.log(`  ${missing.length} entrada(s) con la imagen en una forma que el reescritor no alcanza (van al bloque de override).`);
  }
  return missing;
}

// The override block: the last word about the picture of an entry. It is
// written for the entries whose picture the rewriter cannot reach, so the
// block runs after every write of that entry and the entry keeps the decided
// picture.
//
// The block belongs to apply-image-overrides.js, which owns it: it decides
// from the picture every entry really shows, which is the only way to know
// whether a block is needed.
function stepOverride() {
  const decided = loadDecisions("es").length + loadDecisions("en").length;
  if (!decided) {
    console.log("no hay decisiones reparadas que aplicar.");
    return;
  }
  overrides.writeOverrides({ dryRun: dryRun });
}

(async () => {
  for (const lang of langs) {
    console.log("\n=== " + lang + (dryRun ? " (DRY RUN)" : ""));
    if (STEP === "decide" || STEP === "all") await stepDecide(lang);
    if (STEP === "apply" || STEP === "all") stepApply(lang);
  }
  if (STEP === "override" || STEP === "all") stepOverride();
})();
