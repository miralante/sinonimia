#!/usr/bin/env node
// One-off: fix mismatched pictogram id/alt for specific entries in a data file.
// Usage: node scripts/ingest/pipeline/batch/apply-picto-fixes.js <es|en> <fixesFile.js> [dataFile.js]
const fs = require("fs");
const path = require("path");
const { replaceImage } = require("../shared/data-source-edit.js");
const ROOT = path.join(__dirname, "..", "..", "..", "..");

const lang = process.argv[2];
const fixesPath = process.argv[3];
if (!lang || !fixesPath) {
  console.error("Usage: node scripts/ingest/pipeline/batch/apply-picto-fixes.js <es|en> <fixesFile.js>");
  process.exit(1);
}
const fixes = require(path.resolve(fixesPath)); // [{ id, imgId, alt }]

const filePath = process.argv[4]
  ? path.resolve(process.argv[4])
  : path.join(ROOT, "assets", "js", "data." + lang + ".js");
let src = fs.readFileSync(filePath, "utf8");

async function downloadImage(id) {
  const dest = path.join(ROOT, "img", id + ".png");
  if (fs.existsSync(dest)) return true;
  const url = "https://static.arasaac.org/pictograms/" + id + "/" + id + "_500.png";
  const res = await fetch(url);
  if (!res.ok) return false;
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  return true;
}

// A failed anchor surfaces as a skipped entry, never as a guess.
(async () => {
  for (const fix of fixes) {
    const newLine = replaceImage(src, fix.id, fix.imgId, fix.alt);
    if (newLine === null) {
      console.log("! entry id not found: " + fix.id);
      continue;
    }
    src = newLine;
    const ok = await downloadImage(fix.imgId);
    console.log((ok ? "OK " : "FAIL ") + fix.id + " -> img " + fix.imgId + (ok ? "" : " (download failed)"));
  }
  fs.writeFileSync(filePath, src, "utf8");
})();
