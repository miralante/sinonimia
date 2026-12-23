#!/usr/bin/env node
'use strict';

/* Apply individually reviewed synonym additions to their canonical source entries. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { findObjectEnd, preserveLineEndings, replaceAnchoredField } = require('./shared/data-source-edit');

const ROOT = path.resolve(__dirname, '../../..');
const args = process.argv.slice(2);
const lang = args.find(arg => arg === 'es' || arg === 'en');
const dryRun = args.includes('--dry-run');
const skipNoncanonical = args.includes('--skip-noncanonical');
const selectedEntries = new Set();
for (let i = 0; i < args.length; i += 1) {
  if (args[i] !== '--entry') continue;
  const entryId = args[i + 1];
  if (!entryId || entryId.startsWith('--')) throw new Error('--entry requires an entry ID');
  selectedEntries.add(entryId);
  i += 1;
}
if (!lang) {
  console.error('Usage: node scripts/ingest/pipeline/apply-reviewed-synonym-additions.js <es|en> [--entry <id> ...] [--dry-run] [--skip-noncanonical]');
  process.exit(2);
}

function normalize(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();
}

const ctx = {};
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
const manifestPath = path.join(ROOT, 'assets/js/dictionary-manifest.js');
vm.runInContext(fs.readFileSync(manifestPath, 'utf8'), ctx, { filename: 'assets/js/dictionary-manifest.js' });
const shardFiles = (ctx.SINONIMIA_DICTIONARY_SHARDS[lang] || []).map(shard => shard.file);
const decisionPath = path.join(ROOT, 'scripts/ingest/pipeline/decisions', `synonym-additions-${lang}.json`);
const decisions = JSON.parse(fs.readFileSync(decisionPath, 'utf8'));
const decisionsByEntry = new Map(decisions.map(decision => [decision.entry, decision]));
for (const entryId of selectedEntries) {
  if (!decisionsByEntry.has(entryId)) throw new Error(`${lang}: no synonym-addition decision for ${entryId}`);
}
const selectedDecisions = selectedEntries.size
  ? decisions.filter(decision => selectedEntries.has(decision.entry))
  : decisions;
const edits = new Map();
let additions = 0;

// Index every selected source entry in one pass. Reading all 3,000+ shards
// once per decision made large reviewed batches needlessly expensive.
const matchesByEntry = new Map(selectedDecisions.map(decision => [decision.entry, []]));
for (const relative of shardFiles) {
  const file = path.join(ROOT, relative);
  const original = fs.readFileSync(file, 'utf8');
  const idPattern = /"id":"([^"]+)"/g;
  let match;
  while ((match = idPattern.exec(original)) !== null) {
    const matches = matchesByEntry.get(match[1]);
    if (matches) matches.push({ file, relative, first: match.index, original });
  }
}

for (const decision of selectedDecisions) {
  if (!decision.entry || !Array.isArray(decision.add) || decision.add.length === 0) {
    throw new Error(`${lang}: invalid synonym addition decision`);
  }
  const anchor = `"id":"${decision.entry}"`;
  const matches = matchesByEntry.get(decision.entry) || [];
  if (matches.length !== 1 && skipNoncanonical) {
    console.log(`${lang}/${decision.entry}: registry only (${matches.length} source matches)`);
    continue;
  }
  if (matches.length !== 1) {
    throw new Error(`${lang}/${decision.entry}: expected exactly one source entry, found ${matches.length}`);
  }
  const { file, relative } = matches[0];
  const original = edits.get(file)?.text ?? matches[0].original;
  const currentFirst = original.indexOf(anchor);
  if (currentFirst < 0) throw new Error(`${lang}/${decision.entry}: source entry disappeared from ${relative}`);
  if (original.indexOf(anchor, currentFirst + anchor.length) >= 0) {
    throw new Error(`${lang}/${decision.entry}: duplicate id anchor in ${relative}`);
  }
  const objectStart = original.lastIndexOf('{', currentFirst);
  const objectEnd = findObjectEnd(original, objectStart);
  const objectText = original.slice(objectStart, objectEnd);
  const parsed = JSON.parse(objectText);
  if (parsed.id !== decision.entry || !Array.isArray(parsed.synonyms)) {
    if (skipNoncanonical) {
      console.log(`${lang}/${decision.entry}: registry only (source object is a patch or example)`);
      continue;
    }
    throw new Error(`${lang}/${decision.entry}: source object shape changed in ${relative}`);
  }
  const before = new Set(parsed.synonyms.map(normalize));
  const accepted = decision.add.filter(word => typeof word === 'string' && word.trim() && !before.has(normalize(word)));
  if (!accepted.length) continue;
  const editedObject = replaceAnchoredField(
    objectText,
    anchor,
    ['"synonyms":'],
    /"synonyms":\[[^\]]*\]/,
    current => {
      const currentSynonyms = JSON.parse(current.slice('"synonyms":'.length));
      const seen = new Set(currentSynonyms.map(normalize));
      const merged = [...currentSynonyms];
      for (const word of accepted) {
        if (!seen.has(normalize(word))) {
          merged.push(word);
          seen.add(normalize(word));
        }
      }
      return '"synonyms":' + JSON.stringify(merged);
    }
  );
  if (!editedObject) throw new Error(`${lang}/${decision.entry}: could not locate synonyms field`);
  const next = original.slice(0, objectStart) + editedObject + original.slice(objectEnd);
  edits.set(file, { relative, original: fs.readFileSync(file, 'utf8'), text: next });
  additions += accepted.length;
  console.log(`${lang}/${decision.entry}: ${accepted.join(', ')}`);
}

if (!dryRun) {
  for (const [file, edit] of edits) {
    const current = fs.readFileSync(file, 'utf8');
    if (current !== edit.original) throw new Error(`${edit.relative}: changed during review; refusing to overwrite`);
    fs.writeFileSync(file, preserveLineEndings(current, edit.text), 'utf8');
  }
}
console.log(`${dryRun ? 'Would add' : 'Added'} ${additions} synonym(s) across ${edits.size} source file(s).`);
