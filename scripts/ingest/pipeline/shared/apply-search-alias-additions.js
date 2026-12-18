'use strict';

const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..', '..');

function normalize(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();
}

function applySearchAliasAdditions(dictionaries, options = {}) {
  const added = {};
  for (const lang of Object.keys(dictionaries)) {
    const decisionsPath = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', `search-alias-additions-${lang}.json`);
    if (!fs.existsSync(decisionsPath)) continue;
    const rejectionPath = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'filters', `rejected-words-${lang}.txt`);
    const rejected = new Set(fs.readFileSync(rejectionPath, 'utf8').split(/\r?\n/)
      .map(normalize).filter(Boolean));
    const entries = dictionaries[lang] || [];
    const byId = new Map(entries.map(entry => [entry.id, entry]));
    const headwords = new Map();
    const synonyms = new Map();
    const aliases = new Map();
    const owners = new Map();
    function addOwner(index, form, entry) {
      const key = normalize(form);
      if (!key) return;
      if (!index.has(key)) index.set(key, []);
      const matches = index.get(key);
      if (!matches.some(match => match.id === entry.id)) matches.push(entry);
    }
    for (const entry of entries) {
      addOwner(headwords, entry.word, entry);
      for (const synonym of entry.synonyms || []) addOwner(synonyms, synonym, entry);
      for (const alias of entry.searchAliases || []) addOwner(aliases, alias, entry);
    }

    added[lang] = 0;
    const decisions = JSON.parse(fs.readFileSync(decisionsPath, 'utf8'));
    for (const decision of decisions) {
      const entry = byId.get(decision.entry);
      if (!entry) {
        const mergedEntries = options.skipMissingEntriesByLanguage?.[lang];
        if (mergedEntries?.has(decision.entry)) continue;
        throw new Error(`${lang}: search-alias addition references missing entry ${decision.entry}`);
      }
      if (typeof decision.reason !== 'string' || !decision.reason.trim() ||
          !decision.evidence || typeof decision.evidence !== 'object') {
        throw new Error(`${lang}/${decision.entry}: search-alias addition requires a reason and evidence`);
      }
      if (!Array.isArray(decision.add) || decision.add.length === 0) {
        throw new Error(`${lang}/${decision.entry}: search-alias addition must contain at least one form`);
      }
      entry.searchAliases = entry.searchAliases || [];
      const existing = new Set(entry.searchAliases.map(normalize));
      for (const form of decision.add) {
        if (typeof form !== 'string' || !form.trim()) {
          throw new Error(`${lang}/${decision.entry}: search aliases must be non-empty strings`);
        }
        const key = normalize(form);
        if (!rejected.has(key)) {
          throw new Error(`${lang}/${decision.entry}: "${form}" is not in rejected-words-${lang}.txt`);
        }
        if (key === normalize(entry.word)) continue;
        const headwordMatches = headwords.get(key) || [];
        if (headwordMatches.some(match => match.id !== entry.id)) {
          throw new Error(`${lang}/${decision.entry}: search alias "${form}" collides with another headword`);
        }
        const synonymMatches = synonyms.get(key) || [];
        if (synonymMatches.some(match => match.id !== entry.id)) {
          throw new Error(`${lang}/${decision.entry}: search alias "${form}" is already a synonym of another entry`);
        }
        const aliasMatches = aliases.get(key) || [];
        if (aliasMatches.some(match => match.id !== entry.id)) {
          throw new Error(`${lang}/${decision.entry}: search alias "${form}" already points to another entry`);
        }
        // A same-entry synonym already gives this form an exact search route.
        if (synonymMatches.some(match => match.id === entry.id) || existing.has(key)) continue;
        entry.searchAliases.push(form);
        existing.add(key);
        addOwner(aliases, form, entry);
        added[lang] += 1;
      }
    }
  }
  return { dictionaries, added };
}

module.exports = { applySearchAliasAdditions };
