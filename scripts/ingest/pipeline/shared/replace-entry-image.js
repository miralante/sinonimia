"use strict";

/**
 * Rewrites the image of an entry in a dictionary source shard.
 *
 * The shards are not one format: the same entry can be written as a push
 * (`DICCIONARIOS.es.push({id:"x",...})`), as an add (`add({id:"x",...})`),
 * as an override (`set("x",{image:{id:1,alt:"a"},...})`, where the id is
 * the first argument and NOT part of the object) or as a patch
 * (`Object.assign(e,{image:{id:1,alt:"a"}})`). The keys inside the image
 * field are quoted in some shards and not in others. The last write wins
 * when the shards are loaded, so every write of that entry's image has to
 * be rewritten, not only the first one.
 *
 * The replacement keeps the quoting style of the field it replaces, so the
 * diff stays as small as the format allows.
 */

function escapeRe(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Every way an entry id can be written in a shard.
function anchorPattern(entryId) {
  const id = escapeRe(entryId);
  return (
    "\\{\\s*(?:id|\"id\"|'id')\\s*:\\s*[\"']" + id + "[\"']" +
    "|\\bset\\s*\\(\\s*[\"']" + id + "[\"']" +
    "|\\b(?:id|\"id\"|'id')\\s*={2,3}\\s*[\"']" + id + "[\"']"
  );
}

// The same three shapes, but for any id at once: the batch rewrite needs to
// find every anchor in one pass, not one pass per entry.
const ANCHOR_ANY =
  /\{\s*(?:id|"id"|'id')\s*:\s*["']([^"']+)["']|\bset\s*\(\s*["']([^"']+)["']|\b(?:id|"id"|'id')\s*={2,3}\s*["']([^"']+)["']/g;

// The image field itself, in the shapes the shards use: the keys may be
// quoted, and the alt text is always a quoted string.
const IMAGE_FIELD =
  /(?<image>"image"|'image'|image)\s*:\s*\{\s*(?<id>"id"|'id'|id)\s*:\s*\d+\s*,\s*(?<alt>"alt"|'alt'|alt)\s*:\s*(?<value>"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')\s*,?\s*\}/;

function escapeAlt(alt, quote) {
  return String(alt).replace(/\\/g, "\\\\").split(quote).join("\\" + quote);
}

// The parts of an image field, so that only the two values that change
// (the pictogram id and the alt text) can be replaced and everything else
// — the keys, the quoting style, the spaces and the line breaks — stays
// exactly as it was. A field written across four lines keeps its four
// lines, and the shard keeps its shape.
const FIELD_PARTS =
  /^(?<pre>.*?)(?<idk>"id"|'id'|id)(?<idws>\s*:\s*)(?<idv>\d+)(?<mid>.*?)(?<altk>"alt"|'alt'|alt)(?<altws>\s*:\s*)(?<altv>"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')(?<post>[\s\S]*)$/s;

/**
 * The same image field with a new pictogram id and a new alt text, in the
 * same shape it had. Returns null when the field cannot be read.
 */
function rewriteImageField(fieldText, imageId, alt) {
  const parts = FIELD_PARTS.exec(fieldText);
  if (!parts) return null;
  const quote = parts.groups.altv[0];
  return (
    parts.groups.pre +
    parts.groups.idk +
    parts.groups.idws +
    Number(imageId) +
    parts.groups.mid +
    parts.groups.altk +
    parts.groups.altws +
    quote +
    escapeAlt(alt, quote) +
    quote +
    parts.groups.post
  );
}

/**
 * Replace the image of `entryId` everywhere it is written in `source`.
 * Returns the new source, or null when the entry's image is not in it.
 */
function replaceEntryImage(source, entryId, imageId, alt) {
  if (typeof source !== "string" || !entryId) return null;

  // Every anchor of the source, in order. An entry's picture is the first
  // image field written after its own anchor, and it belongs to that entry
  // only until another entry starts: a shard that patches an entry without
  // writing an image of its own must not steal the next entry's picture.
  const anchors = [];
  const anchorRe = new RegExp(ANCHOR_ANY.source, "g");
  let match;
  while ((match = anchorRe.exec(source)) !== null) {
    anchors.push({ id: match[1] || match[2] || match[3], start: match.index, end: match.index + match[0].length });
  }
  if (!anchors.length) return null;

  let result = source;
  let changed = 0;
  // The anchors are walked from the first to the last, and `delta` keeps
  // the offsets of the original source pointing at the same place in the
  // rewritten text: a replacement can be longer or shorter than the field
  // it replaces, and every anchor after it moves.
  let delta = 0;
  for (let i = 0; i < anchors.length; i += 1) {
    if (anchors[i].id !== entryId) continue;
    const windowStart = anchors[i].end + delta;
    const windowEnd = (i + 1 < anchors.length ? anchors[i + 1].start : source.length) + delta;
    const window = result.slice(windowStart, windowEnd);
    const field = IMAGE_FIELD.exec(window);
    if (!field) continue;
    const replacement = rewriteImageField(field[0], imageId, alt);
    if (!replacement) continue;
    const rewritten = window.slice(0, field.index) + replacement + window.slice(field.index + field[0].length);
    result = result.slice(0, windowStart) + rewritten + result.slice(windowEnd);
    delta += rewritten.length - window.length;
    changed += 1;
  }
  return changed ? result : null;
}

/**
 * Replace the image of several entries in one pass over the source.
 *
 * `replaceEntryImage` walks the whole source once per entry, which on the
 * big shards (15 MB, thousands of entries) means tens of gigabytes of
 * scanning. This version scans the source twice in total — once for the
 * anchors of every id and once for the image fields — and then places each
 * entry's image in the same place the single-entry version would.
 *
 * The rule is the same: an entry's image is the first image field written
 * after the entry's anchor, and it belongs to that entry only until the
 * next entry starts. A shard that patches an entry without writing an
 * image of its own (the `edits` maps, for example) must not take the
 * next entry's picture. When two entries claim the same field, the last
 * one in `rows` wins, which is what the single-entry version does too,
 * because it applies the entries one after the other over the text it has
 * already rewritten.
 *
 * `rows` is a list of {id, imageId, alt}. Returns the new source, or null
 * when nothing was replaced.
 *
 * `report`, when given, is filled with the ids of the rows whose picture was
 * placed (`report.placed`) and of the rows whose picture could not be reached
 * (`report.missing`): an entry that writes its picture in a helper, inherits
 * it from another entry, or keeps the one it was born with has no image
 * field the rewriter can touch. Those entries need the explicit override of
 * scripts/ingest/pipeline/picto-review/apply-image-overrides.js.
 *
 * `report.previous` holds the pictogram each row had before the rewrite
 * (`{ id -> [oldImageId, ...] }`). The caller needs it to know whether it is
 * replacing a real pictogram with a generic one: the pass may improve a
 * picture, but it must never take one away.
 */
function replaceEntryImages(source, rows, report) {
  if (typeof source !== "string" || !rows || !rows.length) return null;
  const wanted = new Map();
  rows.forEach((row) => {
    if (!row || !row.id) return;
    if (!wanted.has(row.id)) wanted.set(row.id, row);
  });
  if (!wanted.size) return null;

  // Every anchor of the source, in order.
  const anchors = [];
  const anchorRe = new RegExp(ANCHOR_ANY.source, "g");
  let match;
  while ((match = anchorRe.exec(source)) !== null) {
    anchors.push({ id: match[1] || match[2] || match[3], start: match.index, end: match.index + match[0].length });
  }
  if (!anchors.length) return null;

  // The anchors of the entries this pass decided.
  const wantedAnchors = new Map();
  anchors.forEach((anchor, index) => {
    if (!wanted.has(anchor.id)) return;
    if (!wantedAnchors.has(anchor.id)) wantedAnchors.set(anchor.id, []);
    wantedAnchors.get(anchor.id).push({ start: anchor.start, end: anchor.end, index: index });
  });
  if (!wantedAnchors.size) return null;

  // Every image field of the source, in order.
  const fields = [];
  const fieldRe = new RegExp(IMAGE_FIELD.source, "g");
  while ((match = fieldRe.exec(source)) !== null) {
    fields.push({ start: match.index, end: match.index + match[0].length, groups: match.groups, text: match[0] });
  }

  // The replacement each image field gets: the last entry that claims it.
  const claimed = new Map();
  // The pictogram each row had before the rewrite.
  const previous = new Map();
  const placed = new Set();
  rows.forEach((row) => {
    const entryAnchors = wantedAnchors.get(row.id);
    if (!entryAnchors) return;
    entryAnchors.forEach((anchor) => {
      // The picture of an entry is the first image field written after its
      // anchor, and only while no other entry starts: a shard that patches
      // an entry without writing an image of its own must not take the
      // next entry's picture.
      const windowStart = anchor.end;
      const next = anchors[anchor.index + 1];
      const windowEnd = next ? next.start : source.length;
      const field = findField(source, fields, windowStart, windowEnd);
      if (!field) return;
      const text = rewriteImageField(field.text, row.imageId, row.alt);
      if (!text) return;
      claimed.set(field, text);
      placed.add(row.id);
      if (!previous.has(row.id)) previous.set(row.id, []);
      previous.get(row.id).push(readImageId(field.text));
    });
  });
  if (report) {
    report.placed = [...placed];
    report.missing = [...wanted.keys()].filter((id) => !placed.has(id));
    report.previous = previous;
  }
  if (!claimed.size) return null;

  const ordered = [...claimed.entries()].sort((a, b) => a[0].start - b[0].start);
  let result = "";
  let cursor = 0;
  ordered.forEach(([field, text]) => {
    result += source.slice(cursor, field.start) + text;
    cursor = field.end;
  });
  result += source.slice(cursor);
  return result;
}

// The pictogram id an image field carries, or null when it cannot be read.
function readImageId(fieldText) {
  const parts = FIELD_PARTS.exec(fieldText);
  return parts ? Number(parts.groups.idv) : null;
}

// The first image field inside the window, or null when there is none.
function findField(source, fields, windowStart, windowEnd) {  let low = 0;
  let high = fields.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (fields[mid].start < windowStart) low = mid + 1;
    else high = mid;
  }
  const candidate = fields[low];
  if (candidate && candidate.start >= windowStart && candidate.end <= windowEnd) return candidate;
  // The field list comes from a single scan of the whole source, so a field
  // that a window scan would have found can still be missing from it (a
  // match that overlaps the previous one). The window is scanned directly
  // in that case: it is rare, and it is the same scan the single-entry
  // version does.
  const window = source.slice(windowStart, windowEnd);
  const field = IMAGE_FIELD.exec(window);
  if (!field) return null;
  return { start: windowStart + field.index, end: windowStart + field.index + field[0].length, groups: field.groups, text: field[0] };
}

module.exports = { replaceEntryImage, replaceEntryImages, anchorPattern, IMAGE_FIELD };
