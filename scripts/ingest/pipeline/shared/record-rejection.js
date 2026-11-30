/*
 * scripts/ingest/pipeline/shared/record-rejection.js
 *
 * Appends words to scripts/ingest/wip/rejected-words-<lang>.txt — the
 * flat, one-word-per-line lists filters/rejected-words.js reads. This is
 * the ONLY sanctioned way to add a rejection: the editorial call itself
 * ("does this word belong?") is one of the three token-spending steps
 * README.md names, but recording that call is mechanical and must be
 * scripted like everything else in this pipeline — never hand-edit the
 * list to add a new entry (hand edits are fine for correcting/removing a
 * stale one).
 *
 * Usage:
 *   node scripts/ingest/pipeline/shared/record-rejection.js \
 *     --lang es --reason "too common" --category finanzas \
 *     palabra1 palabra2 palabra3
 *
 * --lang is required. --reason and --category are accepted for
 * backward-compatible call sites and for the caller's own benefit (put
 * the "why" in your PROGRESS.md entry when it's worth explaining) but
 * are NOT persisted — simplified 2026-09-05 (user's call) from a JSON
 * registry of `{ word, lang, reason, category, date }` records down to
 * plain word lists, since every consumer only ever filtered on the exact
 * word, never queried the reason back out. Words are taken verbatim from
 * the remaining positional args.
 *
 * Skips (with a note, not an error) a word that:
 *   - already appears in that language's rejected-words-<lang>.txt
 *     (normalized) — no duplicate entries;
 *   - is currently present in js/data.<lang>.js (checked via
 *     filters/sinonimia-coverage.js) — rejecting a word that's actually
 *     landed is almost always a stale call or a mixed-up word list, so
 *     this is surfaced instead of silently recorded.
 */
'use strict';

const fs = require('fs');
const { normalizeWord } = require('./normalize-word');
const { loadRejectedWords, listPath } = require('../filters/rejected-words');
const { loadSinonimiaCoverage, isAlreadyCovered } = require('../filters/sinonimia-coverage');

function parseArgs(argv) {
  const out = { lang: null, reason: null, category: null, words: [], wordsByLang: {}, knownActive: false };
  let activeLang = null;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--lang') {
      activeLang = argv[++i];
      out.lang = out.lang || activeLang;
      if (!out.wordsByLang[activeLang]) out.wordsByLang[activeLang] = [];
      continue;
    }
    if (a === '--known-active') { out.knownActive = true; continue; }
    if (a === '--reason') { out.reason = argv[++i]; continue; }
    if (a === '--category') { out.category = argv[++i]; continue; }
    if (activeLang) out.wordsByLang[activeLang].push(a);
    else out.words.push(a);
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));

const groupedLangs = Object.keys(args.wordsByLang);
const validGrouped = groupedLangs.length > 0 && groupedLangs.every(lang => ['es', 'en'].includes(lang)) && args.words.length === 0;
if ((!validGrouped && (!args.lang || !['es', 'en'].includes(args.lang))) || (validGrouped && args.words.length)) {
  console.error('Usage: record-rejection.js [--known-active] --lang es|en [--reason "..."] [--category <situacion>] word1 [word2 ...]');
  console.error('   or: record-rejection.js [--known-active] --lang es word1 [word2 ...] --lang en word1 [word2 ...]');
  console.error('   --known-active skips the runtime coverage scan when every word was just verified active (e.g. during a full dictionary audit).');
  process.exit(1);
}
const jobs = validGrouped
  ? groupedLangs.map(lang => [lang, args.wordsByLang[lang]])
  : [[args.lang, args.words]];
if (jobs.some(([, words]) => words.length === 0)) {
  console.error('No words given.');
  process.exit(1);
}

// The coverage scan builds a large in-memory index. During a full-dictionary
// audit the rejected words are known to be active by construction, so callers
// can skip that expensive warning-only check after verifying the source IDs.
const landed = args.knownActive ? null : loadSinonimiaCoverage();

for (const [lang, words] of jobs) {
  const file = listPath(lang);
  const rejectedSet = loadRejectedWords(lang).set;
  let existingWords = [];
  if (fs.existsSync(file)) {
    existingWords = fs.readFileSync(file, 'utf8').split(/\r?\n/).map((w) => w.trim()).filter(Boolean);
  }

  let added = 0, skippedDup = 0, warnedLanded = 0;

  for (const word of words) {
    const folded = normalizeWord(word);
    if (rejectedSet.has(folded)) {
      console.log('skip (already recorded as rejected): ' + word);
      skippedDup++;
      continue;
    }
    if (landed && isAlreadyCovered(word, landed)) {
      console.log('! WARNING: "' + word + '" is currently present in js/data.' + lang + '.js — recording the rejection anyway, but double-check this isn\'t a mixed-up word list.');
      warnedLanded++;
    }
    existingWords.push(word);
    rejectedSet.add(folded);
    added++;
  }

  existingWords.sort((a, b) => a.localeCompare(b));
  fs.writeFileSync(file, existingWords.join('\n') + '\n', 'utf8');

  console.log('--- record-rejection summary (' + lang + ') ---');
  console.log('added        :', added);
  console.log('skipped_dup  :', skippedDup);
  console.log('warned_landed:', warnedLanded);
  console.log('list         :', file, '(' + existingWords.length + ' total words)');
}
