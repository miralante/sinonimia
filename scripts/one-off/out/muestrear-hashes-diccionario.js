// Muestreo rapido del manifiesto construido (js/dictionary-data.js), que usa
// formato JSON sin espacios: {"file":"...","src":"...?v=..."}
//
//   node scripts/one-off/out/muestrear-hashes-diccionario.js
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

const texto = execSync('git cat-file blob ":js/dictionary-data.js"', { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 }).toString();
const re = /"file":"(js\/dict\.[^"]+)",\s*"src":"\1\?v=([a-f0-9]{10})"/g;
const mapa = new Map();
let m;
while ((m = re.exec(texto))) mapa.set(m[1], m[2]);

const claves = Array.from(mapa.keys());
const elegidas = [];
for (let i = 0; i < claves.length; i += Math.max(1, Math.floor(claves.length / 30))) elegidas.push(claves[i]);
let ok = 0, mal = 0;
elegidas.forEach(function (rel) {
  const real = hashDeBuffer(blobDeIndex(rel));
  if (real === mapa.get(rel)) ok++;
  else { mal++; console.log('   NO COINCIDE ' + rel + '  manifiesto=' + mapa.get(rel) + '  index=' + real); }
});
console.log('manifiesto del diccionario construido: ' + mapa.size + ' entradas | muestra=' + elegidas.length + ' correctas=' + ok + ' no coinciden=' + mal);
process.exit(mal ? 1 : 0);
