const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '../..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const progress = JSON.parse(read('scripts/content/easy-read-progress.json'));
const reviewed = new Set(progress.batches.filter(b => b.language === 'es').flatMap(b => b.ids));
const drafts = JSON.parse(read('scripts/content/easy-read-next-candidates.json')).entries;
const excluded = new Set(JSON.parse(read('scripts/ingest/pipeline/decisions/editorial-exclusions-es.json')).map(e => e.id));
const active = new Set();
for (const file of fs.readdirSync(path.join(root, 'assets', 'js')).filter(f => /^dict\.es\.idx\.\d+\.js$/.test(f))) {
  vm.runInNewContext(read('assets/js/' + file), {
    SinonimiaDictionary: {defineIndex: (lang, shard, rows) => rows.forEach(row => active.add(row[0]))}
  });
}
const entries = [...active].filter(id => !reviewed.has(id)).sort().map(id => ({
  id,
  status: drafts[id]?.review?.state === 'contexto_comprobado' ? 'contexto_comprobado' : Object.hasOwn(drafts, id) ? 'borrador_parcial' : 'pendiente'
}));
if (entries.some(e => excluded.has(e.id))) throw Error('Entrada excluida en el diccionario activo');
for (const id of Object.keys(drafts)) {
  if (!active.has(id) || reviewed.has(id)) throw Error('Borrador fuera del conjunto pendiente: ' + id);
}
const inventory = JSON.stringify({language: 'es', entries}, null, 2) + '\n';
const target = path.join(root, 'scripts/content/easy-read-pending.json');
if (process.argv.includes('--write')) fs.writeFileSync(target, inventory);
else if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== inventory) {
  console.error('Inventario pendiente desactualizado. Regenera con --write.');
  process.exitCode = 1;
}
console.log(JSON.stringify({pending: entries.length, drafts: entries.filter(e => Object.hasOwn(drafts, e.id)).length, contextChecked: entries.filter(e => e.status === 'contexto_comprobado').length}));
