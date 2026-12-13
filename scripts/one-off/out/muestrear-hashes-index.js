// Muestreo rapido: comprueba los hashes de los manifiestos contra el
// contenido INDEXADO (lo que se publicara) en una muestra de ficheros.
//
//   node scripts/one-off/out/muestrear-hashes-index.js
'use strict';
const { execSync } = require('child_process');
const crypto = require('crypto');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..', '..');

function blobDeIndex(rel) {
  return execSync('git cat-file blob ":"' + rel + '"', { cwd: ROOT, maxBuffer: 256 * 1024 * 1024 });
}
function hashDeBuffer(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
}
function entradasDe(manifestRel) {
  const texto = execSync('git cat-file blob ":"' + manifestRel + '"', { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 }).toString();
  const mapa = new Map();
  const re = /\{ file: "(js\/[^"]+)", src: "\1\?v=([a-f0-9]{10})" \}/g;
  let m;
  while ((m = re.exec(texto))) mapa.set(m[1], m[2]);
  return mapa;
}

function muestrear(manifestRel, etiqueta, n) {
  const mapa = entradasDe(manifestRel);
  const claves = Array.from(mapa.keys());
  const elegidas = [];
  for (let i = 0; i < claves.length; i += Math.max(1, Math.floor(claves.length / n))) elegidas.push(claves[i]);
  let ok = 0, mal = 0;
  elegidas.forEach(function (rel) {
    const real = hashDeBuffer(blobDeIndex(rel));
    if (real === mapa.get(rel)) ok++;
    else { mal++; console.log('   NO COINCIDE ' + rel + '  manifiesto=' + mapa.get(rel) + '  index=' + real); }
  });
  console.log(etiqueta + ': ' + mapa.size + ' entradas | muestra=' + elegidas.length + ' correctas=' + ok + ' no coinciden=' + mal);
  return mal;
}

let fallos = 0;
fallos += muestrear('js/dictionary-manifest.js', 'manifiesto de fuentes', 25);
fallos += muestrear('js/dictionary-data.js', 'manifiesto del diccionario construido', 25);
console.log('');
console.log(fallos ? 'HAY DESAJUSTES' : 'OK: la muestra cuadra con el contenido indexado');
