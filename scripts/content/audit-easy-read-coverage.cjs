const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '../..');
const read = p => JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const log = read('scripts/content/easy-read-progress.json');
const seen = {es:new Set(),en:new Set()};
for (const batch of log.batches) {
  if (!seen[batch.language] || batch.ids.length !== 50) throw Error('Lote inválido '+batch.batch);
  for (const id of batch.ids) {
    if (seen[batch.language].has(id)) throw Error('Entrada repetida '+batch.language+'/'+id);
    seen[batch.language].add(id);
  }
}
const active = {es:new Set(),en:new Set()};
for (const file of fs.readdirSync(path.join(root,'js')).filter(f=>/^dict\.(es|en)\.idx\.\d+\.js$/.test(f))) {
  vm.runInNewContext(fs.readFileSync(path.join(root,'js',file),'utf8'),{
    SinonimiaDictionary:{defineIndex:(lang, shard, rows)=>rows.forEach(row=>active[lang].add(row[0]))}
  });
}
const report = {};
for (const lang of ['es','en']) {
  const exclusions=read('scripts/ingest/pipeline/decisions/editorial-exclusions-'+lang+'.json');
  const excluded=new Set(exclusions.map(e=>e.id));
  const overlap=[...active[lang]].filter(id=>excluded.has(id));
  const missing=[...seen[lang]].filter(id=>!active[lang].has(id));
  if (overlap.length || missing.length) throw Error('Cobertura inconsistente '+lang+' '+JSON.stringify({overlap:overlap.slice(0,5),missing:missing.slice(0,5)}));
  report[lang]={active:active[lang].size,reviewed:seen[lang].size,pending:active[lang].size-seen[lang].size,editoriallyExcluded:excluded.size};
}
console.log(JSON.stringify(report,null,2));
