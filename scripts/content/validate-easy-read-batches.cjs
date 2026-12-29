// Check batch inputs before the expensive dictionary build.
const fs=require('fs'),vm=require('vm');
const group=Number(process.argv[2]),lang=process.argv[3]||'es';
if(!Number.isInteger(group)||!['es','en'].includes(lang))throw Error('Usage: group language');
const log=JSON.parse(fs.readFileSync('scripts/content/easy-read-progress.json','utf8'));
const seen=new Set(log.batches.filter(b=>b.language===lang).flatMap(b=>b.ids)),index=new Map();
for(const f of fs.readdirSync('assets/js').filter(x=>x.startsWith('dict.'+lang+'.idx.')&&x.endsWith('.js'))) {
  vm.runInNewContext(fs.readFileSync('assets/js/'+f,'utf8'),{SinonimiaDictionary:{defineIndex:(l,s,rows)=>rows.forEach(r=>index.set(r[0],r))}});
}
let errors=[];
const pendingBefore=new Set([...index.keys()].filter(id=>!seen.has(id)));
const batchInputs=[group*2-1,group*2].map(n=>{
  const file='scripts/content/easy-read-batch-'+String(n).padStart(3,'0')+'.txt';
  return {n,file,lines:fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/)};
});
const groupIds=batchInputs.flatMap(b=>b.lines.map(line=>line.split('|')[0]));
const partial=batchInputs[1].lines.length>0&&batchInputs[1].lines.length<50;
if(partial&&(batchInputs[0].lines.length!==50||groupIds.length!==pendingBefore.size||groupIds.some(id=>!pendingBefore.has(id))))errors.push('partial final batch must cover every remaining active entry');
for(const {n,file,lines} of batchInputs) {
  if(lines.length!==50&&!(partial&&n===group*2))errors.push(file+': '+lines.length+' entries');
  for(const line of lines) {
    const [id,definition,synonym,example,other,...extra]=line.split('|');
    const r=index.get(id);
    if(!r||seen.has(id)||!definition||!synonym||!example||!other||extra.length)errors.push(id+': invalid or repeated');
    else {
      for(const text of [definition,example,other]) for(const sentence of text.split(/[.!?]+/)) {
        if((sentence.match(/[\p{L}\p{N}]+/gu)||[]).length>12)errors.push(id+': sentence too long');
      }
    }
    seen.add(id);
  }
}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log('100 batch entries checked');
