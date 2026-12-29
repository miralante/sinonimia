const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '../..');
const read = p => JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const progress = read('scripts/content/easy-read-progress.json');
const batches = progress.batches.filter(b=>b.language==='es');
const reviewed = new Set(batches.flatMap(b=>b.ids));
const active = new Map();
for (const file of fs.readdirSync(path.join(root, 'assets', 'js')).filter(f=>/^dict\.es\.idx\.\d+\.js$/.test(f))) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', 'js',file),'utf8'), {
    SinonimiaDictionary:{defineIndex:(lang, shard, rows)=>rows.forEach(row=>active.set(row[0],row))}
  });
}
const exclusions = new Set(read('scripts/ingest/pipeline/decisions/editorial-exclusions-es.json').map(e=>e.id));
const groupIds = new Map();
for (const b of batches) {
  const group = Math.ceil(b.batch / 2);
  if (!groupIds.has(group)) groupIds.set(group, new Set());
  b.ids.forEach(id => groupIds.get(group).add(id));
}
const orphanGroupEntries = [];
for (const [group, ids] of groupIds) {
  const entries = read('scripts/content/easy-read-group-' + String(group).padStart(3, '0') + '.json');
  for (const id of Object.keys(entries)) {
    if (!ids.has(id)) orphanGroupEntries.push({group, id});
  }
}
const pending = [...active.keys()].filter(id=>!reviewed.has(id));
const duplicateCount = batches.reduce((n,b)=>n+b.ids.length,0)-reviewed.size;
const reviewedInactive = [...reviewed].filter(id=>!active.has(id));
const excludedActive = [...active.keys()].filter(id=>exclusions.has(id));
const lastEsBatch = Math.max(...batches.map(b=>b.batch));
const invalidSizes = batches.filter(b=>b.ids.length!==50 && !(b.batch===lastEsBatch && b.ids.length>0 && b.ids.length<50 && pending.length===0)).map(b=>b.batch);
const report = {active:active.size,reviewedActive:[...reviewed].filter(id=>active.has(id)).length,pending:pending.length,duplicateCount,invalidSizes,reviewedInactive,excludedActive,orphanGroupEntries};
if(process.argv.includes('--ids')) report.pendingIds=pending.sort();
console.log(JSON.stringify(report,null,2));
if(duplicateCount||invalidSizes.length||reviewedInactive.length||excludedActive.length||orphanGroupEntries.length) process.exitCode=1;

const enBatches = progress.batches.filter(b=>b.language==='en');
const enIds = enBatches.flatMap(b=>b.ids);
const enActive = new Set();
for (const file of fs.readdirSync(path.join(root, 'assets', 'js')).filter(f=>/^dict\.en\.idx\.\d+\.js$/.test(f))) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', 'js',file),'utf8'), {
    SinonimiaDictionary:{defineIndex:(lang, shard, rows)=>rows.forEach(row=>enActive.add(row[0]))}
  });
}
const enExclusions = new Set(read('scripts/ingest/pipeline/decisions/editorial-exclusions-en.json').map(e=>e.id));
if (enBatches.some(b=>b.ids.length!==50) || new Set(enIds).size!==enIds.length ||
    enIds.some(id=>!enActive.has(id)) || [...enActive].some(id=>enExclusions.has(id))) {
  throw Error('Cobertura inglesa inconsistente');
}
