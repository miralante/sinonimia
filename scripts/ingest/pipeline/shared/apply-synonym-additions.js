'use strict';

const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..', '..');
const { loadRejectedWords } = require('../filters/rejected-words');

function normalize(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();
}

function rejectedHeadwordForEntryId(entryId, rejectedSet) {
  const id = normalize(entryId);
  const slug = id.replace(/^round\d+-/, '');
  for (const rejected of rejectedSet) {
    const rejectedSlug = normalize(rejected).replace(/\s+/g, '-');
    if (id === rejected || slug === rejectedSlug || slug.startsWith(rejectedSlug + '-')) {
      return rejected;
    }
  }
  return null;
}

/** Apply reviewed synonym additions after historical corrections and overlays. */
function applySynonymAdditions(dictionaries) {
  const added = {};
  for (const lang of Object.keys(dictionaries)) {
    const file = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', `synonym-additions-${lang}.json`);
    if (!fs.existsSync(file)) continue;
    const decisions = JSON.parse(fs.readFileSync(file, 'utf8'));
    const byId = new Map((dictionaries[lang] || []).map(entry => [entry.id, entry]));
    const rejected = loadRejectedWords(lang);
    const exclusionsFile = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', `editorial-exclusions-${lang}.json`);
    const excludedIds = fs.existsSync(exclusionsFile)
      ? new Set(JSON.parse(fs.readFileSync(exclusionsFile, 'utf8')).map(entry => entry.id))
      : new Set();
    const reviewFile = path.join(ROOT, 'scripts', 'ingest', 'wip', 'editorial-full-review.json');
    const pendingIds = fs.existsSync(reviewFile)
      ? new Set((JSON.parse(fs.readFileSync(reviewFile, 'utf8')).pending?.[lang] || []).map(entry => entry.id))
      : new Set();
    added[lang] = 0;
    for (const decision of decisions) {
      const entry = byId.get(decision.entry);
      if (!entry) {
        const rejectedHeadword = rejected.available
          ? rejectedHeadwordForEntryId(decision.entry, rejected.set)
          : null;
        if (rejectedHeadword) {
          console.log(`! Skipping ${lang} synonym addition for ${decision.entry}: rejected headword "${rejectedHeadword}"`);
          continue;
        }
        if (excludedIds.has(decision.entry)) {
          console.log(`! Skipping ${lang} synonym addition for ${decision.entry}: editorially excluded entry`);
          continue;
        }
        if (pendingIds.has(decision.entry)) {
          console.log(`! Skipping ${lang} synonym addition for ${decision.entry}: entry is still pending editorial review`);
          continue;
        }
        throw new Error(`${lang}: synonym addition references missing entry ${decision.entry}`);
      }
      if (!Array.isArray(decision.add)) {
        throw new Error(`${lang}/${decision.entry}: synonym addition must be an array`);
      }
      if (!decision.add.length) {
        if (typeof decision.note !== 'string' || !decision.note.trim()) {
          throw new Error(`${lang}/${decision.entry}: an empty synonym decision needs an explanatory note`);
        }
        continue;
      }
      entry.synonyms = entry.synonyms || [];
      const existing = new Set(entry.synonyms.map(normalize));
      for (const word of decision.add) {
        if (typeof word !== 'string' || !word.trim()) {
          throw new Error(`${lang}/${decision.entry}: synonym additions must be non-empty strings`);
        }
        const key = normalize(word);
        if (!existing.has(key)) {
          entry.synonyms.push(word);
          existing.add(key);
          added[lang] += 1;
        }
      }
    }
  }
  return { dictionaries, added };
}

module.exports = { applySynonymAdditions, rejectedHeadwordForEntryId };
