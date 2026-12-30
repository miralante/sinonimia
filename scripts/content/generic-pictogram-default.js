// The default generic image — the last resort when neither the pictogram
// banks nor the entry's own `situacion` category offer anything better.
// See "Category fallback when no pictogram exists at all" in
// doc/en/technical.md (doc/es/tecnico.md).
//
// The order is always: a real pictogram from a library (ARASAAC or
// OpenSymbols) -> the category's own generic icon
// (scripts/content/category-pictogram-defaults.js) -> this one. This icon
// claims nothing about the word: it is the plain "a picture" pictogram, so
// an entry that reaches it is honestly labelled as having no specific image.
module.exports = { id: 7107, alt: "Imagen", altEn: "Picture" };
