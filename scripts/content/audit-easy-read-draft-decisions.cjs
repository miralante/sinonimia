const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '../..');
const read = p => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const candidates = read('scripts/content/easy-read-next-candidates.json').entries;
const progress = read('scripts/content/easy-read-progress.json');
const reviewed = new Set(progress.batches.filter(b => b.language === 'es').flatMap(b => b.ids));
const failures = [];
let documented = 0;
let partial = 0;
for (const [id, entry] of Object.entries(candidates)) {
  if (reviewed.has(id)) failures.push({id, reason: 'Ya figura en un lote revisado'});
  if (!entry.review) continue;
  documented++;
  if (entry.review.state === 'acepcion_parcial') partial++;
  if (!['contexto_comprobado', 'acepcion_parcial'].includes(entry.review.state) || !entry.review.note?.trim()) {
    failures.push({id, reason: 'Decisión contextual incompleta'});
  }
  if (entry.review.runtime !== 'pendiente de integrar en un lote de 50') {
    failures.push({id, reason: 'Estado de integración incoherente'});
  }
}
console.log(JSON.stringify({candidates: Object.keys(candidates).length, documented, partial, contextChecked: documented - partial, failures}, null, 2));
if (failures.length) process.exitCode = 1;
