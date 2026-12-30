#!/usr/bin/env node
/*
 * Reports the entries that are still on a GENERIC image, so the fix pass
 * has a target list it can trust.
 *
 * An entry is compliant when it has been through the pass and its picture
 * is the one the pass chose for it:
 *   - a library pictogram, its own picture (scripts/ingest/wip/
 *     generic-images-state.jsonl says so);
 *   - the generic of its own category, because the banks have nothing for
 *     the word;
 *   - the default generic image, because its category has no generic of
 *     its own.
 *
 * An entry on a generic image with no decision yet is NOT compliant: it is
 * the target list of the pass.
 *
 * It reads the generated index shards (assets/js/dict.<lang>.idx.*.js),
 * which already carry id, word, synonyms and situacion, and takes the
 * picture every entry really shows from the sources loaded in order
 * (`loadProductionDictionaries`): the generated index is one step behind
 * them, and a census taken from the index mistakes the entries that already
 * have a real pictogram for the ones that have none.
 *
 * Usage: node scripts/ingest/pipeline/picto-review/audit-generic-images.js [es|en|all]
 */
"use strict";

const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..", "..", "..", "..");
const fallbacks = require(path.join(ROOT, "scripts", "content", "pictogram-fallbacks.js"));
const build = require(path.join(ROOT, "scripts", "build", "build-dictionary-data.js"));

const langArg = process.argv[2] || "all";
const langs = langArg === "all" ? ["es", "en"] : [langArg];

const JS_DIR = path.join(ROOT, "assets", "js");
const STATE_PATH = path.join(ROOT, "scripts", "ingest", "wip", "generic-images-state.jsonl");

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
  return rows.map((r) => ({
    id: r[0],
    word: r[1],
    synonyms: r[3] || [],
    imageId: r[4],
    situacion: r[5],
  }));
}

// The decisions the pass has already taken.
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

const genericIds = fallbacks.genericIds();
const done = loadState();

// The picture every entry really shows: the production dictionaries are the
// sources loaded in order. The generated index is one step behind them, and
// a census taken from the index mistakes the entries that already have a
// real pictogram for the ones that have none.
const dictionaries = build.loadProductionDictionaries();

for (const lang of langs) {
  const rows = readIndex(lang);
  const effective = new Map();
  (dictionaries[lang] || []).forEach((entry) => {
    effective.set(entry.id, entry.image ? Number(entry.image.id) : null);
  });
  rows.forEach((entry) => {
    const image = effective.get(entry.id);
    if (image !== undefined && image !== null) entry.imageId = image;
  });
  const pending = [];
  const compliant = { library: 0, category: 0, generic: 0 };
  const situations = new Map();
  const unmapped = new Map();
  const pendingBySituacion = new Map();

  for (const entry of rows) {
    const situacion = entry.situacion || "(sin situacion)";
    situations.set(situacion, (situations.get(situacion) || 0) + 1);
    if (!fallbacks.canonicalCategory(situacion)) {
      unmapped.set(situacion, (unmapped.get(situacion) || 0) + 1);
    }
    if (!genericIds.has(entry.imageId)) continue;
    const row = done.get(lang + "|" + entry.id);
    if (!row || row.status === "error") {
      pending.push(entry);
      pendingBySituacion.set(situacion, (pendingBySituacion.get(situacion) || 0) + 1);
    } else {
      compliant[row.status] = (compliant[row.status] || 0) + 1;
    }
  }

  console.log(`\n=== ${lang}: ${rows.length} entries`);
  console.log(`  compliant: ${compliant.library || 0} with a library pictogram, ${compliant.category || 0} on their category's generic, ${compliant.generic || 0} on the default generic`);
  console.log(`  STILL TO PROCESS: ${pending.length}`);
  if (pending.length) {
    console.log("  pending per situacion:");
    [...pendingBySituacion.entries()].sort((a, b) => b[1] - a[1]).forEach(([s, n]) => console.log(`    ${s.padEnd(16)} ${String(n).padStart(6)}`));
    console.log("  first 15 pending entries:");
    pending.slice(0, 15).forEach((e) => console.log(`    ${e.id} (${e.word}) [${e.situacion}] -> ${e.imageId}`));
  }
  if (unmapped.size) {
    console.log("  !! categories with NO generic of their own (they fall back to the default generic):");
    [...unmapped.entries()].sort((a, b) => b[1] - a[1]).forEach(([s, n]) => console.log(`    ${s.padEnd(24)} ${n}`));
  }
  console.log("  entries per situacion:");
  [...situations.entries()]
    .sort((a, b) => b[1] - a[1])
    .forEach(([s, n]) => {
      const own = fallbacks.categoryFallback(s, lang);
      console.log(`    ${s.padEnd(16)} ${String(n).padStart(6)}   ${own ? "generic " + own.id : "NO CATEGORY DEFAULT"}`);
    });
}

// Every generic pictogram has to be in img/, or an entry pointing at it
// would show a broken image.
const missing = [...genericIds].filter((id) => !fs.existsSync(path.join(ROOT, "img", id + ".png")));
console.log(`\ngeneric pictograms missing from img/: ${missing.length ? missing.join(", ") : "none"}`);
