const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '../..');
const read = p => JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const progress = read('scripts/content/easy-read-progress.json');
const batches = progress.batches.filter(b=>b.language==='es');
const reviewed = new Set(batches.flatMap(b=>b.ids));
const active = new Map();
for (const file of fs.readdirSync(path.join(root,'js')).filter(f=>/^dict\.es\.idx\.\d+\.js$/.test(f))) {
  vm.runInNewContext(fs.readFileSync(path.join(root,'js',file),'utf8'), {
    SinonimiaDictionary:{defineIndex:(lang, shard, rows)=>rows.forEach(row=>active.set(row[0],row))}
  });
}
const exclusions = new Set(read('scripts/ingest/pipeline/decisions/editorial-exclusions-es.json').map(e=>e.id));
const pending = [...active.keys()].filter(id=>!reviewed.has(id));
const duplicateCount = batches.reduce((n,b)=>n+b.ids.length,0)-reviewed.size;
const invalidSizes = batches.filter(b=>b.ids.length!==50).map(b=>b.batch);
const reviewedInactive = [...reviewed].filter(id=>!active.has(id));
const excludedActive = [...active.keys()].filter(id=>exclusions.has(id));
const report = {active:active.size,reviewedActive:[...reviewed].filter(id=>active.has(id)).length,pending:pending.length,duplicateCount,invalidSizes,reviewedInactive,excludedActive};
if(process.argv.includes('--ids')) report.pendingIds=pending.sort();
console.log(JSON.stringify(report,null,2));
if(duplicateCount||invalidSizes.length||reviewedInactive.length||excludedActive.length) process.exitCode=1;

const enBatches = progress.batches.filter(b=>b.language==='en');
const enIds = enBatches.flatMap(b=>b.ids);
const enActive = new Set();
for (const file of fs.readdirSync(path.join(root,'js')).filter(f=>/^dict\.en\.idx\.\d+\.js$/.test(f))) {
  vm.runInNewContext(fs.readFileSync(path.join(root,'js',file),'utf8'), {
    SinonimiaDictionary:{defineIndex:(lang, shard, rows)=>rows.forEach(row=>enActive.add(row[0]))}
  });
}
const enExclusions = new Set(read('scripts/ingest/pipeline/decisions/editorial-exclusions-en.json').map(e=>e.id));
if (enBatches.some(b=>b.ids.length!==50) || new Set(enIds).size!==enIds.length ||
    enIds.some(id=>!enActive.has(id)) || [...enActive].some(id=>enExclusions.has(id))) {
  throw Error('Cobertura inglesa inconsistente');
}
