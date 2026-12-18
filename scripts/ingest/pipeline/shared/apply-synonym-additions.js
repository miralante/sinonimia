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
function applySynonymAdditions(dictionaries, options = {}) {
  const added = {};
  const processedEntries = {};
  for (const lang of Object.keys(dictionaries)) {
    if (options.onlyLanguages && !options.onlyLanguages.includes(lang)) continue;
    const file = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', `synonym-additions-${lang}.json`);
    if (!fs.existsSync(file)) continue;
    const decisions = JSON.parse(fs.readFileSync(file, 'utf8'));
    const synonymExclusionFile = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', `synonym-exclusions-${lang}.json`);
    const excludedRoutes = new Map();
    if (fs.existsSync(synonymExclusionFile)) {
      for (const exclusion of JSON.parse(fs.readFileSync(synonymExclusionFile, 'utf8'))) {
        if (!exclusion.entry || !exclusion.candidate) continue;
        if (!excludedRoutes.has(exclusion.entry)) excludedRoutes.set(exclusion.entry, new Set());
        excludedRoutes.get(exclusion.entry).add(normalize(exclusion.candidate));
      }
    }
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
    processedEntries[lang] = new Set();
    added[lang] = 0;
    for (const decision of decisions) {
      const entry = byId.get(decision.entry);
      if (!entry) {
        const alreadyApplied = options.skipMissingEntriesByLanguage?.[lang];
        if (alreadyApplied && alreadyApplied.has(decision.entry)) continue;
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
      processedEntries[lang].add(decision.entry);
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
        if (excludedRoutes.get(decision.entry)?.has(key)) continue;
        if (!existing.has(key)) {
          entry.synonyms.push(word);
          existing.add(key);
          added[lang] += 1;
        }
      }
    }
  }
  return { dictionaries, added, processedEntries };
}

module.exports = { applySynonymAdditions, rejectedHeadwordForEntryId };
