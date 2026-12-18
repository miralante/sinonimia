'use strict';

const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..', '..');
const MERGE_FILE = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', 'synonym-merges-');
const SEARCH_ALIAS_FILE = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', 'search-alias-merges-');
const { loadEditorialExclusions, normalizeWord: normalizeExclusionWord } = require('./editorial-exclusions');

function normalize(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();
}

function reapplyMergedHeadwords(dictionaries, mergedHeadwords) {
  for (const [lang, canonicalMap] of Object.entries(mergedHeadwords || {})) {
    const byId = new Map((dictionaries[lang] || []).map(entry => [entry.id, entry]));
    for (const [canonicalId, words] of canonicalMap) {
      const canonical = byId.get(canonicalId);
      if (!canonical) continue;
      canonical.synonyms = canonical.synonyms || [];
      const existing = new Set(canonical.synonyms.map(normalize));
      for (const word of words) {
        const key = normalize(word);
        if (key && key !== normalize(canonical.word) && !existing.has(key)) {
          canonical.synonyms.push(word);
          existing.add(key);
        }
      }
    }
  }
}

function applySynonymMerges(dictionaries, beforeLanguageMerge) {
  const redirects = {};
  const premergedCorrections = {};
  const mergedHeadwords = {};
  const searchAliasDecisions = {};
  const editoriallyExcludedIds = {};
  for (const lang of Object.keys(dictionaries)) {
    const file = MERGE_FILE + lang + '.json';
    const decisions = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
    const aliasFile = SEARCH_ALIAS_FILE + lang + '.json';
    searchAliasDecisions[lang] = fs.existsSync(aliasFile) ? JSON.parse(fs.readFileSync(aliasFile, 'utf8')) : [];
    editoriallyExcludedIds[lang] = new Set(loadEditorialExclusions(lang).decisions.map(exclusion => exclusion.id));
    redirects[lang] = new Map();
    premergedCorrections[lang] = new Set();
    mergedHeadwords[lang] = new Map();
    for (const decision of decisions) {
      for (const aliasId of decision.aliases || [decision.alias]) {
        redirects[lang].set(aliasId, decision.canonical);
        premergedCorrections[lang].add(aliasId);
      }
    }
    for (const decision of searchAliasDecisions[lang]) {
      for (const alias of decision.aliases || []) redirects[lang].set(alias.id, decision.canonical);
    }
  }

  for (const lang of Object.keys(dictionaries)) {
    const file = MERGE_FILE + lang + '.json';
    if (!fs.existsSync(file)) continue;
    const decisions = JSON.parse(fs.readFileSync(file, 'utf8'));
    const entries = dictionaries[lang];
    const byId = new Map(entries.map(entry => [entry.id, entry]));
    const removed = new Set();

    // Apply editorial corrections to aliases before merging them into their
    // canonical entry. Otherwise those corrections would reference an ID that
    // is removed by the merge and the alias's corrected synonyms/translations
    // would be lost.
    const aliasCorrectionFile = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', `synonym-corrections-${lang}.json`);
    if (fs.existsSync(aliasCorrectionFile)) {
      const { decisions: editorialExclusions } = loadEditorialExclusions(lang);
      const excludedIds = new Set(editorialExclusions.map(exclusion => exclusion.id));
      for (const correction of JSON.parse(fs.readFileSync(aliasCorrectionFile, 'utf8'))) {
        if (!premergedCorrections[lang].has(correction.entry) || excludedIds.has(correction.entry)) continue;
        const entry = byId.get(correction.entry);
        if (!entry) continue;
        const toRemove = new Set((correction.remove || []).map(normalize));
        const before = entry.synonyms || [];
        entry.synonyms = before.filter(synonym => !toRemove.has(normalize(synonym)));
        const removedCount = before.length - entry.synonyms.length;
        if (removedCount !== toRemove.size) {
          throw new Error(`${lang}/${entry.id}: expected to remove ${toRemove.size} listed synonym(s), found ${removedCount}`);
        }
        for (const key of correction.unset || []) delete entry[key];
        if (correction.set) Object.assign(entry, correction.set);
      }
    }

    if (typeof beforeLanguageMerge === 'function') beforeLanguageMerge(lang, dictionaries);

    for (const decision of decisions) {
      const canonical = byId.get(decision.canonical);
      const aliasIds = decision.aliases || [decision.alias];
      if (!canonical || !aliasIds.length) {
        throw new Error(`${lang}: invalid synonym merge for ${decision.canonical}`);
      }
      if (removed.has(canonical.id)) {
        throw new Error(`${lang}: canonical entry ${canonical.id} was also removed`);
      }

      canonical.synonyms = canonical.synonyms || [];
      const existing = new Set(canonical.synonyms.map(normalize));
      for (const aliasId of aliasIds) {
        const alias = byId.get(aliasId);
        if (!alias || alias === canonical || removed.has(alias.id)) {
          throw new Error(`${lang}: invalid or overlapping synonym merge ${canonical.id} <- ${aliasId}`);
        }
        if (!mergedHeadwords[lang].has(canonical.id)) mergedHeadwords[lang].set(canonical.id, new Set());
        if (alias.word) mergedHeadwords[lang].get(canonical.id).add(alias.word);
        for (const word of [alias.word, ...(alias.synonyms || [])]) {
          const key = normalize(word);
          if (key && key !== normalize(canonical.word) && !existing.has(key)) {
            canonical.synonyms.push(word);
            existing.add(key);
          }
        }

        if (alias.translation) {
          canonical.translation = canonical.translation || {};
          for (const [otherLanguage, value] of Object.entries(alias.translation)) {
            const current = canonical.translation[otherLanguage];
            const merged = [...new Set([...(Array.isArray(current) ? current : current ? [current] : []), ...(Array.isArray(value) ? value : [value])])];
            if (merged.length) canonical.translation[otherLanguage] = merged.length === 1 ? merged[0] : merged;
          }
        }
        removed.add(alias.id);
      }
    }

    // Search-only redirects are deliberately separate from synonym merges:
    // the source headword is searchable from the canonical entry without
    // being presented as an interchangeable word in the UI or games.
    for (const decision of searchAliasDecisions[lang]) {
      const canonical = byId.get(decision.canonical);
      if (!canonical || removed.has(decision.canonical) || !Array.isArray(decision.aliases) ||
          !decision.aliases.length || typeof decision.reason !== 'string' || !decision.reason.trim()) {
        throw new Error(`${lang}: invalid search-alias merge for ${decision.canonical}`);
      }
      const aliasIds = new Set(decision.aliases.map(aliasDecision => aliasDecision.id));
      canonical.searchAliases = canonical.searchAliases || [];
      const existing = new Set(canonical.searchAliases.map(normalize));
      for (const aliasDecision of decision.aliases) {
        const alias = byId.get(aliasDecision.id);
        if (!alias || alias === canonical || removed.has(alias.id) || !Array.isArray(aliasDecision.forms)) {
          throw new Error(`${lang}: invalid or overlapping search-alias merge ${canonical.id} <- ${aliasDecision.id}`);
        }
        const declaredForms = new Set(aliasDecision.forms.map(normalize));
        const requiredForms = [alias.word, ...(alias.searchAliases || []), ...(alias.synonyms || [])]
          .map(normalize).filter(Boolean);
        if (requiredForms.some(form => !declaredForms.has(form))) {
          throw new Error(`${lang}/${alias.id}: search-alias decision must explicitly include its headword, search aliases, and synonyms in forms`);
        }
        for (const form of aliasDecision.forms) {
          const key = normalize(form);
          if (!key || key === normalize(canonical.word)) continue;
          const wordCollision = entries.find(entry => normalize(entry.word) === key &&
            entry.id !== canonical.id && !aliasIds.has(entry.id) && !editoriallyExcludedIds[lang].has(entry.id));
          if (wordCollision) {
            throw new Error(`${lang}/${canonical.id}: search alias "${form}" is also a headword (${wordCollision.id})`);
          }
          if (!existing.has(key)) {
            canonical.searchAliases.push(form);
            existing.add(key);
          }
        }
        removed.add(alias.id);
      }
    }

    dictionaries[lang] = entries.filter(entry => !removed.has(entry.id));
    const survivingById = new Map(dictionaries[lang].map(entry => [entry.id, entry]));

    const correctionFile = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', `synonym-corrections-${lang}.json`);
    if (fs.existsSync(correctionFile)) {
      const { decisions: editorialExclusions } = loadEditorialExclusions(lang);
      const excludedIds = new Set(editorialExclusions.map(exclusion => exclusion.id));
      for (const correction of JSON.parse(fs.readFileSync(correctionFile, 'utf8'))) {
        if (premergedCorrections[lang].has(correction.entry)) continue;
        // Corrections for an explicitly excluded entry are historical only;
        // the entry is no longer part of the dictionary to correct. The same
        // applies when a later source revision removed the entry entirely.
        if (excludedIds.has(correction.entry)) continue;
        const entry = survivingById.get(correction.entry);
        if (!entry) continue;
        const toRemove = new Set((correction.remove || []).map(normalize));
        const before = entry.synonyms || [];
        entry.synonyms = before.filter(synonym => !toRemove.has(normalize(synonym)));
        const removedCount = before.length - entry.synonyms.length;
        if (removedCount !== toRemove.size) {
          throw new Error(`${lang}/${entry.id}: expected to remove ${toRemove.size} listed synonym(s), found ${removedCount}`);
        }
        for (const key of correction.unset || []) delete entry[key];
        if (correction.set) Object.assign(entry, correction.set);
      }
    }

    // A canonical correction may replace its synonym list after merges. Keep
    // every merged headword searchable even when that correction rewrites the
    // canonical's other synonyms.
    reapplyMergedHeadwords(dictionaries, mergedHeadwords);

    // Apply specific route exclusions after corrections and merged-headword
    // restoration so no earlier layer can reintroduce a removed synonym.
    const synonymExclusionFile = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', `synonym-exclusions-${lang}.json`);
    if (fs.existsSync(synonymExclusionFile)) {
      const exclusionsByEntry = new Map();
      for (const exclusion of JSON.parse(fs.readFileSync(synonymExclusionFile, 'utf8'))) {
        if (!exclusion.entry || !exclusion.candidate) continue;
        if (!exclusionsByEntry.has(exclusion.entry)) exclusionsByEntry.set(exclusion.entry, new Set());
        exclusionsByEntry.get(exclusion.entry).add(normalize(exclusion.candidate));
      }
      for (const entry of dictionaries[lang]) {
        const excluded = exclusionsByEntry.get(entry.id);
        if (excluded && entry.synonyms) entry.synonyms = entry.synonyms.filter(word => !excluded.has(normalize(word)));
      }
    }

    // Editorial exclusions are explicit, reviewable decisions for entries
    // that do not meet the product's acceptance criteria. Keep them separate
    // from synonym merges: an excluded word is removed, not redirected.
    const { decisions: exclusions } = loadEditorialExclusions(lang);
    if (exclusions.length) {
      const excludedIds = new Set();
      const correctionsById = new Map();
      const correctionFile = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', `synonym-corrections-${lang}.json`);
      if (fs.existsSync(correctionFile)) {
        for (const correction of JSON.parse(fs.readFileSync(correctionFile, 'utf8'))) {
          correctionsById.set(correction.entry, correction);
        }
      }
      for (const exclusion of exclusions) {
        const entry = byId.get(exclusion.id);
        if (removed.has(exclusion.id)) {
          throw new Error(`${lang}: editorial exclusion references missing or merged entry ${exclusion.id}`);
        }
        // A prior editorial pass may already have removed this entry from
        // the source shards. Keep the decision as history and treat it as
        // satisfied instead of making every dictionary load fail.
        if (!entry) continue;
        // An exclusion can refer to the editorially corrected headword, even
        // though applying that correction is skipped for excluded entries.
        const correctedWord = correctionsById.get(exclusion.id)?.set?.word;
        const acceptedWords = [entry.word || entry.palabra, correctedWord].filter(Boolean);
        if (!acceptedWords.some(word => normalizeExclusionWord(word) === normalizeExclusionWord(exclusion.word))) {
          throw new Error(`${lang}: editorial exclusion word does not match entry ${exclusion.id}`);
        }
        excludedIds.add(exclusion.id);
      }
      dictionaries[lang] = dictionaries[lang].filter(entry => !excludedIds.has(entry.id));
    }
  }

  for (const entries of Object.values(dictionaries)) {
    for (const entry of entries) {
      if (!entry.translation) continue;
      for (const [otherLanguage, value] of Object.entries(entry.translation)) {
        const redirectsForLanguage = redirects[otherLanguage];
        if (!redirectsForLanguage) continue;
        const values = Array.isArray(value) ? value : [value];
        const mapped = [...new Set(values.map(id => redirectsForLanguage.get(id) || id))];
        entry.translation[otherLanguage] = mapped.length === 1 && !Array.isArray(value) ? mapped[0] : mapped;
      }
    }
  }
  return { dictionaries, redirects, mergedHeadwords };
}

module.exports = { applySynonymMerges, normalize, reapplyMergedHeadwords };

