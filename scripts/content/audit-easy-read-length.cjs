const fs=require('fs');
const log=JSON.parse(fs.readFileSync('scripts/content/easy-read-progress.json'));
const groups=new Set(log.batches.filter(b=>b.language==='es').map(b=>Math.ceil(b.batch/2)));
let count=0;const failures=[];
for(const n of groups){
 const p='scripts/content/easy-read-group-'+String(n).padStart(3,'0')+'.json';
 const g=JSON.parse(fs.readFileSync(p));
 for(const b of log.batches.filter(b=>b.language==='es'&&Math.ceil(b.batch/2)===n)){
  for(const id of b.ids){
   const e=g[id];if(!e)continue;
   const bad=[e.definition,e.example.text,e.exampleSynonym.text].some(t=>t.split(/[.!?]+/).filter(s=>s.trim()).some(s=>(s.match(/[\p{L}\p{N}]+/gu)||[]).length>12));
   if(bad)failures.push({id,group:n});
   if(e.definition.split(/[.!?]+/).filter(s=>s.trim()).length>2)failures.push({id,group:n,reason:'definition sentences'});
   count++;
  }
 }
}
console.log(JSON.stringify({checked:count,failures},null,2));
if(failures.length)process.exitCode=1;
