'use strict';

const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..', '..');

function normalize(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();
}

/**
 * Restore reviewed synonyms after the easy-read layer replaces their list.
 *
 * data.<lang>.manual-examples.js replaces the whole synonym list of an entry with
 * its easy-read version, usually one simple word. The other reviewed synonyms go to
 * Synonyms remain on the sense-specific entry even when the synonym has an entry of
 * its own; search can still route that word to its own entry.
 * Run it after every layer that can change `synonyms`.
 */
function applyHiddenAliases(dictionaries) {
  const added = {};
  for (const lang of Object.keys(dictionaries)) {
    const file = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', `synonym-additions-${lang}.json`);
    if (!fs.existsSync(file)) continue;
    const entries = dictionaries[lang] || [];
    const byId = new Map(entries.map(entry => [entry.id, entry]));
    added[lang] = 0;
    for (const decision of JSON.parse(fs.readFileSync(file, 'utf8'))) {
      const entry = byId.get(decision.entry);
      // applySynonymAdditions already reports the decisions without an entry.
      if (!entry) continue;
      const known = new Set([...(entry.synonyms || [])].map(normalize));
      for (const word of decision.add) {
        const key = normalize(word);
        if (known.has(key)) continue;
        entry.synonyms = entry.synonyms || [];
        entry.synonyms.push(word);
        known.add(key);
        added[lang] += 1;
      }
    }
  }
  return { dictionaries, added };
}

module.exports = { applyHiddenAliases };
