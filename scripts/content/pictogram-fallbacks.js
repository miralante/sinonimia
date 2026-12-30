// The one place that says which image an entry falls back to.
//
// The order is always the same, and it is the rule the whole picture pass
// follows:
//   1. a real pictogram from a library (ARASAAC, directly or through
//      OpenSymbols): the word's own picture, when the banks have one;
//   2. the generic of the entry's own category
//      (scripts/content/category-pictogram-defaults.js), when they have none;
//   3. the default generic image
//      (scripts/content/generic-pictogram-default.js), when the category
//      itself has no generic of its own.
//
// See "Category fallback when no pictogram exists at all" in
// doc/en/technical.md (doc/es/tecnico.md).
"use strict";

const CATEGORY_DEFAULTS = require("./category-pictogram-defaults.js");
const ALIASES = require("./category-pictogram-aliases.js");
const GENERIC_DEFAULT = require("./generic-pictogram-default.js");

// The canonical category an entry belongs to, or null when its `situacion`
// is not one the dictionary knows.
function canonicalCategory(situacion) {
  if (!situacion) return null;
  const alias = ALIASES[situacion];
  if (alias) return alias;
  return CATEGORY_DEFAULTS[situacion] ? situacion : null;
}

// The generic of the entry's own category, or null when the category has
// none. `lang` picks the alt text: Spanish or English.
function categoryFallback(situacion, lang) {
  const key = canonicalCategory(situacion);
  if (!key) return null;
  return withLang(CATEGORY_DEFAULTS[key], lang);
}

// The last resort: the default generic image.
function genericFallback(lang) {
  return withLang(GENERIC_DEFAULT, lang);
}

// The ids that are NOT a picture of their own: they stand for "this entry
// has no picture yet".
//
//   - fillers: 34557 is ARASAAC's "persona". The editorial corrections
//     wrote it as a placeholder, so hundreds of entries about fires,
//     contracts or medicines showed a human figure whose alt text
//     described the word instead of the picture.
//   - superseded: 4630 was the generic of "finanzas" until that category
//     changed its pictogram. The entries still showing it have to be
//     decided again against the new one.
//
// An entry showing one of them is decided as if it had no picture at all:
// the rule above applies to it, and the picture it shows today is never a
// reason to keep it.
const PLACEHOLDER_IDS = new Map([
  [34557, "filler: la figura de persona usada de relleno"],
  [4630, "superseded: el generico antiguo de finanzas"],
]);

// The same test for a placeholder: the id can arrive as a number or as the
// string the shards write it as.
function isPlaceholderImage(imageId) {
  if (imageId === null || imageId === undefined) return false;
  return PLACEHOLDER_IDS.has(Number(imageId));
}

function withLang(def, lang) {
  if (!def) return null;
  const alt = lang === "en" ? def.altEn || def.alt : def.alt;
  return { id: def.id, alt: alt, category: def.id };
}

// Every id that stands for "no specific picture": the category generics plus
// the default generic. An entry showing one of them is a candidate for a
// real library pictogram.
let genericIdSet = null;
function genericIds() {
  if (!genericIdSet) {
    genericIdSet = new Set([GENERIC_DEFAULT.id]);
    Object.values(CATEGORY_DEFAULTS).forEach((def) => genericIdSet.add(def.id));
  }
  return genericIdSet;
}

// The same test for a picture that is being decided: the id can arrive as a
// number or as the string the shards write it as.
function isGenericImage(imageId) {
  if (imageId === null || imageId === undefined) return false;
  return genericIds().has(Number(imageId));
}

module.exports = {
  CATEGORY_DEFAULTS,
  ALIASES,
  GENERIC_DEFAULT,
  PLACEHOLDER_IDS,
  canonicalCategory,
  categoryFallback,
  genericFallback,
  genericIds,
  isGenericImage,
  isPlaceholderImage,
};
