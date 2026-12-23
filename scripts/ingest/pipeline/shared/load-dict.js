/*
 * scripts/ingest/pipeline/shared/load-dict.js
 *
 * The dictionaries as the app gets them, { es: [...], en: [...] }, for any
 * script that needs whole entries and not just the folded coverage set.
 * It is the loader of the build: a second one here fell behind it and
 * failed on the corrections of entries that were later removed.
 * It reads every source shard, so it takes minutes. Not a filter itself:
 * it lives in shared/ (not filters/) for that reason.
 */
'use strict';

const { loadProductionDictionaries } = require('../../../build/build-dictionary-data.js');

// The scripts pass the file of their language, but both languages always load.
function loadDict() {
  return loadProductionDictionaries();
}

module.exports = { loadDict };
