const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'../..');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const log=read('scripts/content/easy-read-progress.json');
const index=new Map(),details=new Map();
for(const f of fs.readdirSync(path.join(root, 'assets', 'js')).filter(f=>/^dict\.es\.(idx|det)\.\d+\.js$/.test(f))){
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets', 'js',f),'utf8'),{SinonimiaDictionary:{
    defineIndex:(l,s,rows)=>rows.forEach(r=>index.set(r[0],r)),
    defineDetail:(l,s,rows)=>Object.entries(rows).forEach(([id,r])=>details.set(id,r))
  }});
}
const failures=[];let checked=0;
for(const b of log.batches.filter(b=>b.language==='es')){
  const group=Math.ceil(b.batch/2);
  const expected=read('scripts/content/easy-read-group-'+String(group).padStart(3,'0')+'.json');
  for(const id of b.ids){
    const e=expected[id],r=index.get(id),d=details.get(id);
    if(!e||!r||!d){failures.push({id,group,reason:'missing'});continue}
    const actual=[r[2],r[3],d[1],d[2],d[3],d[4]];
    const wanted=[e.definition,e.synonyms,e.example.word,e.example.text,e.exampleSynonym.word,e.exampleSynonym.text];
    if(JSON.stringify(actual)!==JSON.stringify(wanted))failures.push({id,group,reason:'runtime mismatch'});
    checked++;
  }
}
console.log(JSON.stringify({checked,failures},null,2));
if(failures.length)process.exitCode=1;
