// Diagnóstico: TODOS los fallos de contenido que check.js puede reportar.
//
// Replica la carga de check.js exactamente (módulo sloppy, mismo manifiesto,
// mismo eval concatenado de los 3071 shards) para que la lista de fallos sea
// exactamente la que ve la puerta. El volcado a JSON permite analizar y
// corregir sin volver a cargar los 86 MB de fuentes en cada iteración.
//
//   node scripts/one-off/diag-fallos-diccionario.js
//
// NOTA 1: este fichero NO lleva 'use strict' a propósito: check.js evalúa las
// fuentes en modo sloppy y algunos shards del pipeline editorial asignan
// variables globales implícitas (p. ej. `i`). En modo estricto, esos shards
// fallan y el diagnóstico no ve el mismo diccionario que la puerta.
//
// NOTA 2: todos los nombres de este módulo llevan prefijo `sh`: el eval de
// las fuentes comparte ámbito de var con este módulo (modo sloppy), así que
// un nombre genérico (`add`, `files`, `entries`...) podría ser pisado por un
// shard.
// eslint-disable no-eval
const fs = require('fs');
const path = require('path');

const shRoot = path.join(__dirname, '..', '..');
const shOutDir = path.join(__dirname, 'out');

function shNormalize(text) {
  return text.toString().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

const shValidTopics = ["tramites", "salud", "vida-diaria", "finanzas", "vivienda", "trabajo", "legal", "tecnologia", "seguridad", "educacion", "conocimiento",
  "arte", "comida", "historia", "naturaleza", "deportes", "juegos", "sociedad"];

// ---------------------------------------------------------------- carga (igual que check.js)
function shLoadAsGlobal(relativePath, pattern, replacement) {
  const src = fs.readFileSync(path.join(shRoot, relativePath), 'utf8').split(pattern).join(replacement);
  // eslint-disable-next-line no-eval
  eval(src);
}

shLoadAsGlobal(
  'js/dictionary-manifest.js',
  'window.SINONIMIA_DICTIONARY_SHARDS',
  'global.SINONIMIA_DICTIONARY_SHARDS'
);

const shManifest = global.SINONIMIA_DICTIONARY_SHARDS;
const shFiles = [];
Object.keys(shManifest).forEach(function (language) {
  shManifest[language].forEach(function (shard) { shFiles.push(shard.file); });
});

console.log('shards: ' + shFiles.length);
process.stdout.write('cargando fuentes... ');
const shSource = shFiles.map(function (relativePath) {
  return '// source: ' + relativePath + '\n' + fs.readFileSync(path.join(shRoot, relativePath), 'utf8')
    .split('window.DICCIONARIOS').join('global.DICCIONARIOS');
}).join('\n;\n');
// eslint-disable-next-line no-eval
eval(shSource);
console.log('ok');

const shDict = global.DICCIONARIOS;
const shLanguages = Object.keys(shDict);

// ---------------------------------------------------------------- helpers
function shTokenize(text) {
  const out = [];
  const re = /\S+/g;
  let m;
  while ((m = re.exec(text))) {
    const raw = m[0];
    const bare = raw.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
    if (!bare) continue;
    out.push({ raw, norm: shNormalize(bare), start: m.index, end: m.index + raw.length });
  }
  return out;
}

function shCommonPrefix(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

/**
 * Busca en la frase la forma que encaja con la palabra registrada.
 * Devuelve { form, how } o null:
 *   exact  -> la palabra ya aparece (no debería llegar aquí)
 *   stem   -> un token comparte raíz con la palabra (inflexión)
 *   multi  -> secuencia contigua de tokens que coincide casi entera
 */
function shFindForm(target, text) {
  const t = shNormalize(target);
  const tokens = shTokenize(text);
  const tWords = t.split(/\s+/).filter(Boolean);

  if (tWords.length > 1) {
    const n = tWords.length;
    let best = null;
    for (let i = 0; i + n <= tokens.length; i++) {
      let same = 0;
      for (let j = 0; j < n; j++) if (tokens[i + j].norm === tWords[j]) same++;
      if (!best || same > best.same) best = { i, same };
      if (best.same === n) break;
    }
    if (best && best.same >= n - 1) {
      const slice = tokens.slice(best.i, best.i + n);
      return { form: text.slice(slice[0].start, slice[slice.length - 1].end), how: 'multi' };
    }
    return null;
  }

  const head = tWords[0];
  if (!head) return null;
  const stem = head.length > 5 ? head.slice(0, head.length - 3) : head.slice(0, Math.max(3, head.length - 2));
  let best = null;
  for (const tok of tokens) {
    if (tok.norm === head) return { form: tok.raw, how: 'exact' };
    const common = shCommonPrefix(tok.norm, stem);
    if (common < Math.max(4, stem.length - 1)) continue;
    if (!best || common > best.common) best = { tok, common };
  }
  return best ? { form: best.tok.raw, how: 'stem', score: best.common } : null;
}

// ---------------------------------------------------------------- comprobaciones (espejo de check.js)
const shImgDir = path.join(shRoot, 'img');
const shImagesOnDisk = new Set(fs.readdirSync(shImgDir));
const shExclusions = {};
shLanguages.forEach(function (language) {
  const p = path.join(shRoot, 'scripts/ingest/pipeline/decisions/editorial-exclusions-' + language + '.json');
  shExclusions[language] = new Set(
    fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')).map(function (e) { return e.id; }) : []
  );
});

const shIdsByLanguage = Object.fromEntries(shLanguages.map(function (language) {
  return [language, new Set(shDict[language].map(function (e) { return e.id; }))];
}));

const shFailures = [];
const shCounters = {};

function shAddFailure(kind, language, entry, extra) {
  shCounters[kind] = (shCounters[kind] || 0) + 1;
  shFailures.push(Object.assign({ kind, language, id: entry.id }, extra || {}));
}

shLanguages.forEach(function (language) {
  const shEntries = shDict[language];
  const seen = Object.create(null);
  shEntries.forEach(function (entry) {
    if (seen[entry.id]) shAddFailure('duplicate-id', language, entry);
    seen[entry.id] = true;

    if (shValidTopics.indexOf(entry.situacion) === -1) {
      shAddFailure('bad-topic', language, entry, { situacion: entry.situacion, headword: entry.word });
    }

    if (!entry.image || !entry.image.id || !entry.image.alt) {
      shAddFailure('missing-image', language, entry);
    } else if (!shImagesOnDisk.has(entry.image.id + '.png')) {
      shAddFailure('missing-image-file', language, entry, { image: entry.image.id });
    }

    if (!shExclusions[language].has(entry.id)) {
      [['example', entry.example], ['exampleSynonym', entry.exampleSynonym]].forEach(function (pair) {
        const field = pair[0], value = pair[1];
        if (!value || !value.text || !value.word) {
          shAddFailure('missing-example', language, entry, { field, headword: entry.word,
            synonyms: entry.synonyms, value: value || null });
          return;
        }
        if (shNormalize(value.text).indexOf(shNormalize(value.word)) === -1) {
          const suggestion = shFindForm(value.word, value.text);
          shAddFailure('word-absent', language, entry, {
            field, headword: entry.word, synonyms: entry.synonyms,
            oldWord: value.word, text: value.text,
            suggestion: suggestion ? suggestion.form : null,
            how: suggestion ? suggestion.how : null,
          });
        }
      });
    }

    if (entry.translation) {
      if (typeof entry.translation !== 'object' || Array.isArray(entry.translation)) {
        shAddFailure('bad-translation-shape', language, entry);
      } else {
        Object.keys(entry.translation).forEach(function (targetLang) {
          if (targetLang === language) {
            shAddFailure('translation-self', language, entry, { targetLang });
            return;
          }
          if (!shDict[targetLang]) {
            shAddFailure('translation-unknown-language', language, entry, { targetLang });
            return;
          }
          const raw = entry.translation[targetLang];
          const ids = Array.isArray(raw) ? raw : [raw];
          ids.forEach(function (otherId) {
            if (typeof otherId !== 'string') {
              shAddFailure('translation-bad-id', language, entry, { targetLang, otherId: String(otherId) });
              return;
            }
            if (!shIdsByLanguage[targetLang].has(otherId)) {
              shAddFailure('translation-unknown-id', language, entry, { targetLang, otherId });
            }
          });
        });
      }
    }
  });
});

// ---------------------------------------------------------------- salida
if (!fs.existsSync(shOutDir)) fs.mkdirSync(shOutDir, { recursive: true });
const shOutFile = path.join(shOutDir, 'fallos-diccionario.json');
fs.writeFileSync(shOutFile, JSON.stringify({
  generated: new Date().toISOString(),
  shardCount: shFiles.length,
  entries: shLanguages.map(function (l) { return [l, shDict[l].length]; }),
  counters: shCounters,
  failures: shFailures,
}, null, 2), 'utf8');

console.log('entradas: ' + shLanguages.map(function (l) { return l + ' ' + shDict[l].length; }).join(' + '));
console.log('fallos totales: ' + shFailures.length);
console.log(JSON.stringify(shCounters, null, 2));
console.log('volcado: ' + shOutFile);

const absent = shFailures.filter(function (f) { return f.kind === 'word-absent'; });
const withSuggestion = absent.filter(function (f) { return f.suggestion; });
console.log('\nword-absent con forma reconocible: ' + withSuggestion.length + ' / ' + absent.length);
console.log('\n--- 15 muestras (word-absent) ---');
withSuggestion.slice(0, 15).forEach(function (f) {
  console.log(`${f.language}/${f.id} ${f.field}: "${f.oldWord}" -> "${f.suggestion}" (${f.how})`);
  console.log(`   "${f.text}"`);
});
const noSuggestion = absent.filter(function (f) { return !f.suggestion; });
if (noSuggestion.length) {
  console.log('\n--- sin forma reconocible: ' + noSuggestion.length + ' ---');
  noSuggestion.slice(0, 15).forEach(function (f) {
    console.log(`${f.language}/${f.id} ${f.field}: "${f.oldWord}"   entrada="${f.headword}"`);
    console.log(`   "${f.text}"`);
  });
}
const others = shFailures.filter(function (f) { return f.kind !== 'word-absent'; });
if (others.length) {
  console.log('\n--- otros fallos ---');
  others.forEach(function (f) {
    console.log(JSON.stringify(f));
  });
}
