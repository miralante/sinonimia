// Construye la capa de correcciones de ejemplos para el arbol en el que se
// ejecuta, a partir del volcado del diagnostico (out/fallos-diccionario.json).
//
//   node scripts/one-off/build-capa-desde-fallos.js            (informe)
//   node scripts/one-off/build-capa-desde-fallos.js --apply
//
// Por que no se copia la capa de otro arbol: una capa copiada carries
// correcciones que en este arbol pueden ser innecesarias (el ejemplo ya era
// valido) y correcciones que aqui faltan. Aqui la capa sale de los fallos
// REALES de este arbol: para cada campo roto se usa la frase escrita a mano
// (out/frases-<lang>.json) si existe, y si no la forma que ya aparece en la
// frase (el "suggestion" del diagnostico).
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..', '..');
const OUT_DIR = path.join(__dirname, 'out');
const APPLY = process.argv.includes('--apply');

function normalize(text) {
  return text.toString().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
function contentHash(content) {
  return crypto.createHash('sha256').update(content).digest('hex').slice(0, 10);
}

const diagFile = path.join(OUT_DIR, 'fallos-diccionario.json');
if (!fs.existsSync(diagFile)) {
  console.error('Falta ' + diagFile + '. Ejecuta antes: node scripts/one-off/diag-fallos-diccionario.js');
  process.exit(1);
}
const diag = JSON.parse(fs.readFileSync(diagFile, 'utf8'));

const manual = {};
['es', 'en'].forEach(function (language) {
  const file = path.join(OUT_DIR, 'frases-' + language + '.json');
  if (fs.existsSync(file)) Object.assign(manual, JSON.parse(fs.readFileSync(file, 'utf8')));
});

const capas = { es: new Map(), en: new Map() };
const problemas = [];
const pendientes = [];

diag.failures.forEach(function (failure) {
  const language = failure.language;
  const id = failure.id;
  const field = failure.field;
  const key = language + '/' + id;
  if (!capas[language]) capas[language] = new Map();
  const campos = capas[language].get(id) || {};
  capas[language].set(id, campos);

  const escrito = manual[key] && manual[key][field];
  if (escrito && typeof escrito.word === 'string' && typeof escrito.text === 'string') {
    campos[field] = { word: escrito.word, text: escrito.text };
    return;
  }
  if (failure.kind === 'word-absent' && failure.suggestion && typeof failure.text === 'string') {
    campos[field] = { word: failure.suggestion, text: failure.text };
    return;
  }
  if (failure.kind === 'missing-example' && failure.value && typeof failure.value.word === 'string') {
    campos[field] = { word: failure.value.word, text: failure.value.text || '' };
    return;
  }
  // fallos que no son de ejemplo (traduccion, tema) se resuelven a mano
  if (failure.kind !== 'word-absent' && failure.kind !== 'missing-example') {
    pendientes.push(failure);
    return;
  }
  pendientes.push(failure);
});

// autocomprobacion con la misma regla de check.js
Object.keys(capas).forEach(function (language) {
  capas[language].forEach(function (campos, id) {
    ['example', 'exampleSynonym'].forEach(function (field) {
      const value = campos[field];
      if (!value) return;
      if (!value.text || !value.word) {
        problemas.push(language + '/' + id + ' ' + field + ': frase o palabra vacía');
        return;
      }
      if (normalize(value.text).indexOf(normalize(value.word)) === -1) {
        problemas.push(language + '/' + id + ' ' + field + ': "' + value.word + '" no está en la frase');
      }
    });
  });
});

// ------------------------------------------------------------------ salida
const files = {};
Object.keys(capas).forEach(function (language) {
  const lines = [];
  lines.push('/*');
  lines.push(' * Correcciones de los ejemplos del diccionario (scripts/one-off/build-capa-desde-fallos.js).');
  lines.push(' *');
  lines.push(' * check.js exige que la palabra de cada ejemplo aparezca dentro de su frase:');
  lines.push(' * es lo que permite al juego de la frase tapar esa palabra. Esta capa deja el');
  lines.push(' * campo `word` en la forma que aparece en la frase y sustituye algunas frases');
  lines.push(' * por otras que sí contienen el término.');
  lines.push(' *');
  lines.push(' * Se carga al final del manifiesto: sus entradas ganan a las de los shards anteriores.');
  lines.push(' */');
  lines.push('(()=>{');
  lines.push('  const d=globalThis.DICCIONARIOS?.' + language + '; if(!d)return;');
  lines.push('  const byId=new Map(d.map(entry=>[entry.id,entry]));');
  lines.push('  const set=(id,fields)=>{const entry=byId.get(id); if(entry)Object.assign(entry,fields);};');
  capas[language].forEach(function (campos, id) {
    lines.push('  set(' + JSON.stringify(id) + ',' + JSON.stringify(campos) + ');');
  });
  lines.push('})();');
  files['js/data.' + language + '.manual-examples.js'] = lines.join('\n') + '\n';
});

Object.keys(capas).forEach(function (language) {
  console.log(language + ': ' + capas[language].size + ' entradas -> js/data.' + language + '.manual-examples.js');
});
console.log('problemas: ' + problemas.length);
problemas.slice(0, 20).forEach(function (p) { console.log('  ' + p); });
if (pendientes.length) {
  console.log('pendientes sin frase escrita: ' + pendientes.length);
  pendientes.slice(0, 20).forEach(function (p) {
    console.log('  ' + p.kind + ' ' + p.language + '/' + p.id + ' [' + p.field + '] "' + (p.oldWord || '') + '"');
  });
}

if (!APPLY) {
  console.log('\n(informe; usa --apply para escribir)');
  process.exit(problemas.length || pendientes.length ? 1 : 0);
}

// ------------------------------------------------------------------ manifiesto
const manifestPath = path.join(ROOT, 'js/dictionary-manifest.js');
let manifest = fs.readFileSync(manifestPath, 'utf8');
manifest = manifest.replace(/^\s*\{ file: "js\/data\.[a-z]+\.manual-examples\.js"[^\n]*\n/gm, '');
const nuevas = Object.keys(files).map(function (relative) {
  const hash = contentHash(fs.readFileSync(path.join(ROOT, relative), 'utf8'));
  return '    { file: "' + relative + '", src: "' + relative + '?v=' + hash + '" },';
}).join('\n');
const fin = manifest.lastIndexOf('  ],\n};');
if (fin < 0) {
  console.error('No encuentro el final del manifiesto.');
  process.exit(1);
}
manifest = manifest.slice(0, fin) + nuevas + '\n' + manifest.slice(fin);

Object.keys(files).forEach(function (relative) {
  fs.writeFileSync(path.join(ROOT, relative), files[relative], 'utf8');
  console.log('escrito ' + relative);
});
fs.writeFileSync(manifestPath, manifest, 'utf8');
console.log('manifiesto actualizado');
