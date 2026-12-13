// Corrige el overlay `synonym-corrections-<lang>.json` en su origen.
//
// Por que: el pipeline de ingest reescribe los shards aplicando este overlay.
// Si el overlay guarda una frase en la que la palabra NO aparece, el shard
// vuelve a quedar roto y la puerta de check.js (que exige que la palabra del
// ejemplo aparezca en su frase) vuelve a fallar, aunque exista una capa que
// lo tapone. La correccion durable va en el overlay, no solo en la capa.
//
// Prioridad de la correccion:
//   1. la frase curada de la capa manual (ya escrita y validada)
//   2. el ajuste mecanico: se busca la flexion del termino dentro de la frase
//      que el propio overlay ya guarda y se mueve el campo `word` ahi
//
// node scripts/one-off/parchar-overlay.js [--apply]
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const APPLY = process.argv.includes('--apply');

// ------------------------------------------------------------------ utilidades
function normalize(text) {
  return String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
function visible(text, word) {
  const n = normalize(word);
  return !!n && normalize(text).indexOf(n) !== -1;
}
function tokenize(text) {
  const out = [];
  const re = /\S+/g;
  let m;
  while ((m = re.exec(text))) {
    const raw = m[0];
    const bare = raw.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
    if (!bare) continue;
    const at = m.index + raw.indexOf(bare);
    out.push({ raw: bare, norm: normalize(bare), start: at, end: at + bare.length });
  }
  return out;
}
function commonPrefix(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}
function isInflection(a, b) {
  if (a === b) return true;
  const p = commonPrefix(a, b);
  const short = Math.min(a.length, b.length);
  if (p >= 4) return true;
  if (p >= 3 && short >= 4) return true;
  if (p >= 2 && short >= 3) {
    const inf = /(?:ar|er|ir)$/.test(a) || /(?:ar|er|ir)$/.test(b);
    const eng = /(?:ing|ed|es|s)$/.test(a) || /(?:ing|ed|es|s)$/.test(b);
    if (inf || eng) return true;
  }
  return false;
}
const STOPWORDS = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'un', 'una', 'unos', 'unas', 'en', 'con',
  'a', 'al', 'y', 'o', 'u', 'e', 'por', 'para', 'sin', 'sobre', 'entre', 'desde', 'hasta', 'ante', 'tras',
  'su', 'sus', 'mi', 'mis', 'tu', 'tus', 'lo', 'le', 'les', 'que', 'se', 'the', 'a', 'an', 'of', 'to']);
function isCompatible(a, b) {
  if (STOPWORDS.has(a) && STOPWORDS.has(b)) return true;
  if (a === b + 's' || a === b + 'es' || b === a + 's' || b === a + 'es') return true;
  return false;
}
function align(targetWords, window) {
  let total = 0, ti = 0, hard = 0, covered = 0, weak = 0;
  for (const tw of targetWords) {
    let bestIndex = -1, bestScore = 0, bestHard = false;
    for (let wi = ti; wi < window.length; wi++) {
      const w = window[wi].norm;
      let score = 0, hardMiss = false;
      if (w === tw) score = 3;
      else if (isInflection(w, tw)) score = 2;
      else if (isCompatible(w, tw)) score = 1;
      else hardMiss = true;
      if (hardMiss) break;
      if (score > bestScore) { bestScore = score; bestIndex = wi; bestHard = false; }
      else if (bestScore === 0) { bestHard = true; }
    }
    if (bestIndex < 0 || bestHard) { hard++; continue; }
    total += bestScore;
    covered++;
    if (bestScore < 2) weak++;
    ti = bestIndex + 1;
  }
  return { total, hard, covered, weak };
}
/** Porcion de la frase que corresponde al objetivo (solo flexiones). */
function matchPhrase(target, text) {
  const targetWords = normalize(target).split(/\s+/).filter(Boolean);
  const tokens = tokenize(text);
  if (!targetWords.length || !tokens.length) return null;
  let best = null;
  for (let len = Math.max(1, targetWords.length - 2); len <= targetWords.length + 2; len++) {
    for (let i = 0; i + len <= tokens.length; i++) {
      const window = tokens.slice(i, i + len);
      const score = align(targetWords, window);
      if (score.hard > 0) continue;
      if (score.covered < targetWords.length) continue;
      if (!best || score.total > best.score.total
        || (score.total === best.score.total && score.weak < best.score.weak)) {
        best = { score, window };
      }
    }
  }
  if (!best) return null;
  return { value: text.slice(best.window[0].start, best.window[best.window.length - 1].end), weak: best.score.weak };
}

// ------------------------------------------------------------------ carga
function entriesDeCapa(file) {
  const src = fs.readFileSync(file, 'utf8');
  const map = new Map();
  const re = /set\("([^"]+)",(\{.*\})\);/g;
  let m;
  while ((m = re.exec(src))) {
    try { map.set(m[1], JSON.parse(m[2])); } catch (e) { /* linea no parseable */ }
  }
  return map;
}

/** Diccionario construido: id -> { example, exampleSynonym } con word/text. */
function diccionarioConstruido() {
  const jsDir = path.join(ROOT, 'js');
  const out = { es: new Map(), en: new Map() };
  const files = fs.readdirSync(jsDir).filter(function (f) { return /^dict\..*\.det\./.test(f); }).sort();
  files.forEach(function (file) {
    const text = fs.readFileSync(path.join(jsDir, file), 'utf8');
    const m = /SinonimiaDictionary\.defineDetail\("([a-z]+)",\d+,(\{[\s\S]*\})\);\s*$/.exec(text.trim());
    if (!m) return;
    const language = m[1];
    let data;
    try { data = JSON.parse(m[2]); } catch (e) { return; }
    const map = out[language];
    if (!map) return;
    Object.keys(data).forEach(function (id) {
      const campos = data[id];
      if (!Array.isArray(campos)) return;
      map.set(id, {
        example: { word: campos[1], text: campos[2] },
        exampleSynonym: { word: campos[3], text: campos[4] },
      });
    });
  });
  return out;
}

/**
 * Ejemplos que tiene hoy cada entrada en los shards (lo que ve check.js) y
 * si esa entrada existe. Solo se guardan las entradas que pide `idsPedidos`.
 */
function ejemplosEnShards(idsPedidos) {
  const out = { es: new Map(), en: new Map() };
  const manifest = fs.readFileSync(path.join(ROOT, 'js', 'dictionary-manifest.js'), 'utf8');
  const reFichero = /file:\s*"(js\/data\.([^."]+)\.[^"]+\.js)"/g;
  const ficheros = [];
  let mf;
  while ((mf = reFichero.exec(manifest))) ficheros.push({ rel: mf[1], lang: mf[2] });
  const re = /"id":"([^"]+)"/g;
  ficheros.forEach(function (info) {
    const set = out[info.lang];
    if (!set) return;
    const full = path.join(ROOT, info.rel);
    if (!fs.existsSync(full)) return;
    const text = fs.readFileSync(full, 'utf8');
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text))) {
      const id = m[1];
      if (!idsPedidos(info.lang).has(id)) continue;
      // objeto de la entrada: desde la llave "id" hasta su cierre balanceado
      const inicio = text.lastIndexOf('{', m.index);
      if (inicio < 0) continue;
      let depth = 0, fin = -1, enCadena = false;
      for (let i = inicio; i < text.length; i++) {
        const ch = text[i];
        if (enCadena) {
          if (ch === '\\') i++;
          else if (ch === '"') enCadena = false;
          continue;
        }
        if (ch === '"') enCadena = true;
        else if (ch === '{') depth++;
        else if (ch === '}' && --depth === 0) { fin = i + 1; break; }
      }
      if (fin < 0) continue;
      let data = null;
      try { data = JSON.parse(text.slice(inicio, fin)); } catch (e) { continue; }
      set.set(id, data);
    }
  });
  return out;
}

// ------------------------------------------------------------------ parche
let totalCampos = 0;
let parcheados = 0;
const porIdioma = {};
const pendientes = [];

// 1) ids candidatos por idioma: entradas del overlay con algun campo roto
const candidatos = { es: new Set(), en: new Set() };
const overlays = {};
for (const lang of ['es', 'en']) {
  const overlayFile = path.join(ROOT, 'scripts', 'ingest', 'pipeline', 'decisions', 'synonym-corrections-' + lang + '.json');
  if (!fs.existsSync(overlayFile)) continue;
  const data = JSON.parse(fs.readFileSync(overlayFile, 'utf8'));
  overlays[lang] = { file: overlayFile, data };
  data.forEach(function (entry) {
    if (!entry || !entry.set || !entry.entry) return;
    ['example', 'exampleSynonym'].forEach(function (campo) {
      const ov = entry.set[campo];
      if (!ov || typeof ov.word !== 'string' || typeof ov.text !== 'string') return;
      if (visible(ov.text, ov.word)) return;
      candidatos[lang].add(entry.entry);
    });
  });
}

// 2) que tiene hoy cada entrada en los shards
const enShards = ejemplosEnShards(function (lang) { return candidatos[lang]; });

for (const lang of ['es', 'en']) {
  if (!overlays[lang]) continue;
  const overlayFile = overlays[lang].file;
  const data = overlays[lang].data;
  const capaFile = path.join(ROOT, 'js', 'data.' + lang + '.manual-examples.js');
  const capa = fs.existsSync(capaFile) ? entriesDeCapa(capaFile) : new Map();
  const shardsLang = enShards[lang] || new Map();

  const stats = { rotos: 0, capa: 0, flexion: 0, muerte: 0, noAplicado: 0, necesitaFrase: 0 };
  let cambios = 0;

  data.forEach(function (entry) {
    if (!entry || !entry.set || !entry.entry) return;
    ['example', 'exampleSynonym'].forEach(function (campo) {
      const ov = entry.set[campo];
      if (!ov || typeof ov.word !== 'string' || typeof ov.text !== 'string') return;
      if (visible(ov.text, ov.word)) return;
      stats.rotos++;
      totalCampos++;

      const deCapa = capa.get(entry.entry);
      const valorCapa = deCapa && deCapa[campo];
      const shard = shardsLang.get(entry.entry);

      let reemplazo = null;
      let origen = null;

      if (valorCapa && typeof valorCapa.word === 'string' && typeof valorCapa.text === 'string') {
        // La capa ya tiene la frase buena: se la devolvemos al overlay para
        // que el pipeline no la revierta al reescribir los shards.
        reemplazo = valorCapa;
        origen = 'capa';
      } else if (!shard) {
        stats.muerte++;
        return;
      } else {
        const actual = shard[campo];
        const shardRoto = actual && typeof actual.word === 'string' && typeof actual.text === 'string'
          && !visible(actual.text, actual.word);
        const shardEsElOverlay = actual && actual.text === ov.text;
        if (!shardRoto && !shardEsElOverlay) {
          // El pipeline no aplica este valor a esta entrada: no hay riesgo.
          stats.noAplicado++;
          return;
        }
        const flexion = matchPhrase(ov.word, ov.text);
        if (flexion) {
          reemplazo = { word: flexion.value, text: ov.text };
          origen = 'flexion';
        } else {
          stats.necesitaFrase++;
          pendientes.push({
            lang, id: entry.entry, campo,
            word: ov.word, text: ov.text,
            rotoAhora: !!shardRoto,
            shard: actual ? { word: actual.word, text: actual.text } : null,
            entrada: shard ? { word: shard.word, definition: shard.definition, synonyms: shard.synonyms } : null,
          });
        }
      }

      if (!origen) return;
      entry.set[campo] = { word: reemplazo.word, text: reemplazo.text };
      stats[origen]++;
      cambios++;
      parcheados++;
    });
  });

  porIdioma[lang] = stats;

  if (APPLY && cambios) {
    const salida = JSON.stringify(data, null, 2) + '\n';
    const tmp = overlayFile + '.tmp';
    fs.writeFileSync(tmp, salida, 'utf8');
    fs.renameSync(tmp, overlayFile);
    console.log('[' + lang + '] overlay reescrito: ' + cambios + ' campo(s)');
  } else if (cambios) {
    console.log('[' + lang + '] ' + cambios + ' campo(s) a parchear (dry-run)');
  }
}

console.log('');
for (const lang of Object.keys(porIdioma)) {
  const s = porIdioma[lang];
  console.log(lang + ': campos rotos=' + s.rotos +
    ' | corregidos con la capa=' + s.capa +
    ' | corregidos por flexion=' + s.flexion +
    ' | no los aplica el pipeline=' + s.noAplicado +
    ' | entradas muertas=' + s.muerte +
    ' | necesitan frase nueva=' + s.necesitaFrase);
}
console.log('total de campos rotos en los overlays: ' + totalCampos);
if (pendientes.length) {
  console.log('');
  console.log('pendientes de redaccion (' + pendientes.length + '):');
  const rotosAhora = pendientes.filter(function (p) { return p.rotoAhora; });
  console.log('  de ellos, ROTOS EN EL SHARD HOY (fallan ya): ' + rotosAhora.length);
  fs.writeFileSync(path.join(ROOT, 'scripts', 'one-off', 'out', 'pendientes-overlay.json'), JSON.stringify(pendientes, null, 2), 'utf8');
  console.log('  volcados en scripts/one-off/out/pendientes-overlay.json');
  pendientes.forEach(function (p) {
    console.log('  ' + (p.rotoAhora ? '[ROTO AHORA] ' : '[latente] ') + p.lang + '/' + p.id + ' [' + p.campo + '] word="' + p.word + '"');
    console.log('     overlay: ' + p.text);
    if (p.shard) console.log('     shard  : word="' + p.shard.word + '" text="' + p.shard.text + '"');
  });
}
