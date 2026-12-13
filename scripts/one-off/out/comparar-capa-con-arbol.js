// Compara la capa de correcciones con lo que hay ahora en el arbol: cuantas
// entradas cambiarian de verdad si la capa se anadiera a este arbol.
//
//   node scripts/one-off/out/comparar-capa-con-arbol.js
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..', '..');

function normalize(text) {
  return String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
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

// valores actuales de los shards, en el orden del manifiesto (gana el ultimo)
const manifest = fs.readFileSync(path.join(ROOT, 'js', 'dictionary-manifest.js'), 'utf8');
const ficheros = [];
const reFichero = /file:\s*"(js\/data\.([^."]+)\.[^"]+\.js)"/g;
let mf;
while ((mf = reFichero.exec(manifest))) ficheros.push({ rel: mf[1], lang: mf[2] });

const actuales = { es: new Map(), en: new Map() };
const reId = /"id":"([^"]+)"/g;
ficheros.forEach(function (info) {
  const full = path.join(ROOT, info.rel);
  if (!fs.existsSync(full)) return;
  const set = actuales[info.lang];
  if (!set) return;
  const text = fs.readFileSync(full, 'utf8');
  reId.lastIndex = 0;
  let m;
  while ((m = reId.exec(text))) {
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
    set.set(m[1], { example: data.example, exampleSynonym: data.exampleSynonym });
  }
});

let iguales = 0, diferentes = 0, ausentes = 0, yaValidas = 0;
const muestras = [];
['es', 'en'].forEach(function (lang) {
  const capaFile = path.join(ROOT, 'js', 'data.' + lang + '.manual-examples.js');
  if (!fs.existsSync(capaFile)) return;
  const capa = entriesDeCapa(capaFile);
  const actualesLang = actuales[lang];
  capa.forEach(function (campos, id) {
    const actual = actualesLang.get(id);
    if (!actual) { ausentes++; return; }
    let cambia = false;
    ['example', 'exampleSynonym'].forEach(function (campo) {
      const mio = campos[campo];
      const suyo = actual[campo];
      if (!mio) return;
      if (!suyo) { cambia = true; return; }
      if (mio.word !== suyo.word || mio.text !== suyo.text) cambia = true;
    });
    if (!cambia) { iguales++; return; }
    diferentes++;
    // ¿el valor actual ya era valido? (la capa sobra aqui)
    const suyo = actual.exampleSynonym || actual.example;
    if (suyo && suyo.text && suyo.word && normalize(suyo.text).indexOf(normalize(suyo.word)) !== -1) {
      yaValidas++;
      if (muestras.length < 6) muestras.push({ lang, id, mio: campos, suyo: actual });
    }
  });
});

console.log('entradas de la capa: ' + (iguales + diferentes + ausentes));
console.log('  identicas al valor actual : ' + iguales);
console.log('  cambiarian                 : ' + diferentes + ' (de ellas, el valor actual ya era valido: ' + yaValidas + ')');
console.log('  la entrada no existe aqui  : ' + ausentes);
muestras.forEach(function (m) {
  console.log('  ej. ' + m.lang + '/' + m.id);
  console.log('     capa: ' + JSON.stringify(m.mio));
  console.log('     aqui: ' + JSON.stringify(m.suyo));
});
