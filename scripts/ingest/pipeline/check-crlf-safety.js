#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { findObjectEnd, preserveLineEndings, replaceAnchoredField, replaceImage } = require("./shared/data-source-edit.js");

const IMAGE_FIELD_RE = /imagen: \{ id: \d+, alt: "(?:[^"\\]|\\.)*" \},/;
const CRLF = "\r\n";
const fixture = [
  "DICCIONARIOS.es = [",
  "  {",
  '    id: "es-1",',
  '    palabra: "primera",',
  '    imagen: { id: 10, alt: "alt anterior" },',
  '    definicion: "contenido anterior",',
  "  },",
  "  {",
  '    id: "es-2",',
  '    imagen: { id: 20, alt: "otra ficha" },',
  "  },",
  "];",
  "",
].join(CRLF);

const replaced = replaceAnchoredField(
  fixture,
  'id: "es-1",',
  ["imagen: {"],
  IMAGE_FIELD_RE,
  () => 'imagen: { id: 11, alt: "alt nuevo" },',
);
assert.ok(replaced, "replaces an anchored field in CRLF input");
assert.ok(replaced.includes('    imagen: { id: 11, alt: "alt nuevo" },\r\n'));
assert.ok(replaced.includes('    id: "es-2",\r\n    imagen: { id: 20, alt: "otra ficha" },'));
assert.equal((replaced.match(/\r\n/g) || []).length, (fixture.match(/\r\n/g) || []).length);
assert.equal((replaced.match(/(?<!\r)\n/g) || []).length, 0, "does not introduce bare LF");
assert.equal(replaceAnchoredField(fixture, 'id: "missing",', ["imagen: {"], IMAGE_FIELD_RE, () => ""), null);

const malformed = fixture.replace('imagen: { id: 10, alt: "alt anterior" },', "imagen: { id: nope },");
assert.equal(replaceAnchoredField(malformed, 'id: "es-1",', ["imagen: {"], IMAGE_FIELD_RE, () => ""), null);

assert.equal(preserveLineEndings("uno\r\ndos\r\n", "uno\ndos\n"), "uno\r\ndos\r\n");
assert.equal(preserveLineEndings("uno\ndos\n", "uno\r\ndos\r\n"), "uno\ndos\n");
assert.equal(
  preserveLineEndings("uno\r\ndos\n", "cambio\n"),
  "cambio\n",
  "mixed-style edits are left unchanged rather than normalized",
);

const jsonLikeObject = [
  '{"id":"en-1",',
  '"example":{"text":"a brace } inside a string"},',
  '"alt":"línea con llave { y CRLF"',
  "},",
  '{"id":"en-2"}',
].join(CRLF);
const firstObjectEnd = findObjectEnd(jsonLikeObject, 0);
assert.equal(jsonLikeObject.slice(firstObjectEnd, firstObjectEnd + 3), ",\r\n");
assert.equal(jsonLikeObject.slice(firstObjectEnd).includes('"id":"en-2"'), true);

// replaceImage: the two ways an entry is written, with CRLF, a brace in a text and an example that names an image.
const images = [
  'DICCIONARIOS.es = [{"id":"es-1","word":"Uno","image":{"id":10,"alt":"con } y \\"comillas\\""},"definition":"a"},{"id":"es-12","image":{"id":20,"alt":"b"}}];',
  "(()=>{DICCIONARIOS.es.push(",
  '  { id: "es-3", word: "Tres", image: { id: 30, alt: "c" }, definition: "d" },',
  '  { id: "es-4", word: "Cuatro" }, { id: "es-5", image: { id: 50, alt: "e" } }',
  ");})();",
  "",
].join(CRLF);
const readImages = (source) => {
  const DICCIONARIOS = {};
  new Function("DICCIONARIOS", source)(DICCIONARIOS);
  return Object.fromEntries(DICCIONARIOS.es.map((entry) => [entry.id, entry.image && entry.image.id + "|" + entry.image.alt]));
};
const before = readImages(images);
for (const id of ["es-1", "es-12", "es-3"]) {
  const edited = replaceImage(images, id, 99, 'nuevo "alt" $&');
  assert.deepEqual(readImages(edited), { ...before, [id]: '99|nuevo "alt" $&' }, `changes only the image of ${id}`);
  assert.equal((edited.match(/\r\n/g) || []).length, (images.match(/\r\n/g) || []).length);
}
assert.equal(replaceImage(images, "missing", 99, "x"), null);
assert.equal(replaceImage(images, "es-4", 99, "x"), null, "an entry without image never edits the next one");

// Guard dictionary writers against the specific unsafe locator from the
// incident: searching for a literal newline with indexOf/lastIndexOf.
const ingestRoot = path.join(__dirname, "..", "..");
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!["decisions", "wip", "tests"].includes(entry.name)) walk(full);
    } else if (entry.isFile() && full.endsWith(".js")) {
      files.push(full);
    }
  }
}
walk(ingestRoot);
const dictionaryPath = /data\.(?:(?:es|en)(?:\.\d+)?|\$\{[^}]+\}(?:\.\d+)?)\.js/;
const fieldMutators = [
  "batch/apply-picto-fixes.js",
  "picto-review/apply-picto-decisions.js",
  "picto-review/close-picto-backlog.js",
  "picto-review/resolve-shared-pictograms.js",
  "picto-review/reuse-es-pictogram.js",
];
const dictionaryWriters = files.filter((file) => {
  const source = fs.readFileSync(file, "utf8");
  return /writeFileSync\s*\(/.test(source) && dictionaryPath.test(source);
});
assert.ok(dictionaryWriters.length >= fieldMutators.length, "CRLF guard must discover the dictionary writer scripts");
const unsafeNewlineSearch = /\b(?:last)?indexOf\s*\(\s*(["'`])((?:\\.|[^\\])*?)\1/gs;
const offenders = dictionaryWriters.filter((file) => {
  const source = fs.readFileSync(file, "utf8");
  for (const match of source.matchAll(unsafeNewlineSearch)) {
    if (/\\[rn]|[\r\n]/.test(match[2])) return true;
  }
  return /(?:IMAGEN|IMAGE)_FIELD_RE/.test(source) && !source.includes("replaceAnchoredField");
});
assert.deepEqual(offenders, [], "dictionary writers must use the tested anchored-field helper, never a newline-only locator");

for (const relative of fieldMutators) {
  const source = fs.readFileSync(path.join(__dirname, relative), "utf8");
  assert.match(source, /replace(?:AnchoredField|Image)\(/, `${relative} must use a CRLF-tested field editor`);
}

const lineEndingWriters = [
  "batch/insert-batch-en.js",
  "batch/insert-batch-es.js",
  "batch/inject-batch-translations-all-es.js",
];
for (const relative of lineEndingWriters) {
  const source = fs.readFileSync(path.join(__dirname, relative), "utf8");
  assert.ok(source.includes("preserveLineEndings"), `${relative} must preserve its source newline style`);
}

console.log("CRLF-safe dictionary edit checks passed.");
