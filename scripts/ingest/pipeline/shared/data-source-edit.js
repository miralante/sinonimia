"use strict";

/**
 * Replace one field in a dictionary source string without using line endings
 * as byte offsets. The sticky field pattern must match exactly at its anchor.
 */
function replaceAnchoredField(source, anchor, fieldMarkers, fieldPattern, makeReplacement) {
  if (typeof source !== "string" || typeof anchor !== "string" || !anchor) return null;
  if (!Array.isArray(fieldMarkers) || !fieldMarkers.length) return null;
  if (!(fieldPattern instanceof RegExp) || typeof makeReplacement !== "function") return null;

  const anchorPos = source.indexOf(anchor);
  if (anchorPos < 0) return null;
  const searchFrom = anchorPos + anchor.length;
  const fieldStarts = fieldMarkers
    .map((marker) => source.indexOf(marker, searchFrom))
    .filter((position) => position >= 0);
  if (!fieldStarts.length) return null;
  const fieldStart = Math.min(...fieldStarts);

  const flags = fieldPattern.flags.replace(/[gy]/g, "") + "y";
  const matcher = new RegExp(fieldPattern.source, flags);
  matcher.lastIndex = fieldStart;
  const match = matcher.exec(source);
  if (!match || match.index !== fieldStart) return null;

  const replacement = makeReplacement(match[0], match);
  if (typeof replacement !== "string") {
    throw new TypeError("makeReplacement must return a string");
  }
  return source.slice(0, fieldStart) + replacement + source.slice(fieldStart + match[0].length);
}

/** Preserve the source's newline style when generated text is rewritten. */
function preserveLineEndings(original, edited) {
  const styles = new Set(original.match(/\r\n|\n|\r/g) || []);
  // Field edits keep the original text around the replaced property. If the
  // source already mixes newline styles, returning the edited text unchanged
  // preserves each untouched line instead of normalizing the whole file.
  if (styles.size > 1) return edited;
  if (!styles.size) return edited;

  const [style] = styles;
  const normalized = edited.replace(/\r\n|\r/g, "\n");
  return style === "\n" ? normalized : normalized.replace(/\n/g, style);
}

/** Return the first offset after a balanced JS object; quoted braces are ignored. */
function findObjectEnd(source, start) {
  if (typeof source !== "string" || source[start] !== "{") {
    throw new Error("Object start must point at an opening brace");
  }
  let depth = 0;
  let inString = false;
  for (let i = start; i < source.length; i++) {
    const ch = source[i];
    if (inString) {
      if (ch === "\\") i++;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === "{") depth++;
    else if (ch === "}" && --depth === 0) return i + 1;
  }
  throw new Error("Unbalanced entry object");
}

/**
 * Change the image of one entry, written as compact JSON or as JavaScript.
 * Returns null when the entry or its image is not found, never a guess.
 */
function replaceImage(source, entryId, imageId, alt) {
  const id = JSON.stringify(entryId).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const anchor = new RegExp("\\{\\s*(?:id|\"id\")\\s*:\\s*" + id + "\\s*,").exec(source);
  if (!anchor) return null;
  const end = findObjectEnd(source, anchor.index);
  const entry = source.slice(anchor.index, end);
  const field = /([{,]\s*)(image|"image")(\s*:\s*)\{\s*(?:id|"id")\s*:\s*\d+\s*,\s*(?:alt|"alt")\s*:\s*"(?:[^"\\]|\\.)*"\s*,?\s*\}/;
  if (!field.test(entry)) return null;
  const image = JSON.stringify({ id: Number(imageId), alt });
  const edited = entry.replace(field, (match, before, name, colon) => before + name + colon + image);
  return source.slice(0, anchor.index) + edited + source.slice(end);
}

module.exports = { findObjectEnd, preserveLineEndings, replaceAnchoredField, replaceImage };
