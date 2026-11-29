'use strict';

const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..', '..');

function normalize(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();
}

/** Apply reviewed synonym additions after historical corrections and overlays. */
function applySynonymAdditions(dictionaries) {
  const added = {};
  for (const lang of Object.keys(dictionaries)) {
    const file = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', `synonym-additions-${lang}.json`);
    if (!fs.existsSync(file)) continue;
    const decisions = JSON.parse(fs.readFileSync(file, 'utf8'));
    const byId = new Map((dictionaries[lang] || []).map(entry => [entry.id, entry]));
    added[lang] = 0;
    for (const decision of decisions) {
      const entry = byId.get(decision.entry);
      if (!entry) throw new Error(`${lang}: synonym addition references missing entry ${decision.entry}`);
      if (!Array.isArray(decision.add) || !decision.add.length) {
        throw new Error(`${lang}/${decision.entry}: synonym addition must contain at least one word`);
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

module.exports = { applySynonymAdditions };
