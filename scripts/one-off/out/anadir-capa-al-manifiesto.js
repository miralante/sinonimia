// Inserta la capa de correcciones (js/data.<lang>.manual-examples.js) al final
// del manifiesto, con el hash de su contenido, y comprueba que el manifiesto
// no se contradiga.
//
//   node scripts/one-off/out/anadir-capa-al-manifiesto.js
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..', '..', '..');

function contentHash(content) {
  return crypto.createHash('sha256').update(content).digest('hex').slice(0, 10);
}

const capas = ['es', 'en']
  .map(function (lang) { return 'js/data.' + lang + '.manual-examples.js'; })
  .filter(function (rel) { return fs.existsSync(path.join(ROOT, rel)); });

if (!capas.length) {
  console.error('No hay ficheros de capa en js/');
  process.exit(1);
}

const manifestPath = path.join(ROOT, 'js/dictionary-manifest.js');
let manifest = fs.readFileSync(manifestPath, 'utf8');
manifest = manifest.replace(/^\s*\{ file: "js\/data\.[a-z]+\.manual-examples\.js"[^\n]*\n/gm, '');
const lineas = capas.map(function (rel) {
  const hash = contentHash(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
  return '    { file: "' + rel + '", src: "' + rel + '?v=' + hash + '" },';
}).join('\n');
const fin = manifest.lastIndexOf('  ],\n};');
if (fin < 0) {
  console.error('No encuentro el final del manifiesto.');
  process.exit(1);
}
manifest = manifest.slice(0, fin) + lineas + '\n' + manifest.slice(fin);
fs.writeFileSync(manifestPath, manifest, 'utf8');
console.log('capa en el manifiesto:');
capas.forEach(function (rel) {
  const m = manifest.match(new RegExp('\\{ file: "' + rel.replace(/\./g, '\\.') + '", src: "([^"]+)"'));
  console.log('  ' + (m ? m[1] : rel));
});
