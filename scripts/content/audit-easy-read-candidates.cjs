const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '../..');
const read = p => JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const progress = read('scripts/content/easy-read-progress.json');
const candidates = read('scripts/content/easy-read-next-candidates.json');
const reviewed = new Set(progress.batches.filter(b=>b.language==='es').flatMap(b=>b.ids));
const active = new Map();
for (const file of fs.readdirSync(path.join(root, 'assets', 'js')).filter(f=>/^dict\.es\.idx\.\d+\.js$/.test(f))) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', 'js',file),'utf8'), {
    SinonimiaDictionary:{defineIndex:(lang, shard, rows)=>rows.forEach(row=>active.set(row[0],row))}
  });
}
const exclusions = new Set(read('scripts/ingest/pipeline/decisions/editorial-exclusions-es.json').map(e=>e.id));
const pending = [...active.keys()].filter(id=>!reviewed.has(id));
const invalid = Object.keys(candidates.entries).filter(id=>!active.has(id)||reviewed.has(id)||exclusions.has(id));
if (invalid.length) throw Error('Candidatas fuera del conjunto pendiente: '+invalid.join(', '));
for (const [id,e] of Object.entries(candidates.entries)) {
  if (!e.definition || !e.synonyms?.length || !e.example || !e.exampleSynonym || !e.source) throw Error('Borrador incompleto: '+id);
  for (const field of ['definition', 'example', 'exampleSynonym']) {
    const sentences = e[field].split(/[.!?]+/).filter(s => s.trim());
    if (sentences.some(s => (s.match(/[\p{L}\p{N}]+/gu) || []).length > 12)) {
      throw Error('Frase demasiado larga: ' + id + ' / ' + field);
    }
  }
  if (!e.synonyms.some(s => e.exampleSynonym.toLocaleLowerCase('es').includes(s.toLocaleLowerCase('es')))) {
    throw Error('Sinónimo ausente del ejemplo: ' + id);
  }
  if (e.definition.split(/[.!?]+/).filter(s=>s.trim()).length>2) throw Error('Demasiadas frases: '+id);
}
console.log(JSON.stringify({active:active.size,reviewed:reviewed.size,pending:pending.length,candidates:Object.keys(candidates.entries).length,excludedActive:[...active.keys()].filter(id=>exclusions.has(id)).length},null,2));
