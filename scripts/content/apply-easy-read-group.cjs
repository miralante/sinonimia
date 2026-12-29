const fs=require('fs'),vm=require('vm');
const lang=process.argv[3]||'es';if(!['es','en'].includes(lang))throw Error('Language');
const group=Number(process.argv[2]),pad=n=>String(n).padStart(3,'0'),p='scripts/content/',files=[group*2-1,group*2].map(n=>p+'easy-read-batch-'+pad(n)+'.txt');
let rows=[];
for (const f of fs.readdirSync('assets/js').filter(x=>x.startsWith('dict.'+lang+'.idx.') && x.endsWith('.js'))) {
  vm.runInNewContext(fs.readFileSync('assets/js/'+f,'utf8'), {SinonimiaDictionary:{defineIndex:(l,s,r)=>rows.push(...r)}});
}
const index=new Map(rows.map(r=>[r[0],r])),norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
function token(text,base){base=base.split(",")[0].trim();let at=text.toLowerCase().indexOf(base.toLowerCase());if(at>=0)return text.slice(at,at+base.length);let b=norm(base).replace(/s$/,'').replace(/(?:arse|erse|irse|ar|er|ir|o|a)$/,'');let hit=(text.match(/[\p{L}]+/gu)||[]).find(w=>norm(w).startsWith(b)&&b.length>=3);if(hit)return hit;throw Error('Missing word '+base+' in '+text)}
let entries={};for(let file of files){let lines=fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/);if(lines.length!==50&&!(file===files[1]&&lines.length>0&&lines.length<50))throw Error('Batch size '+file);for(let line of lines){let [id,definition,syn,text,st]=line.split('|');let r=index.get(id);if(!r||entries[id]||!st)throw Error('Invalid '+id);let example={word:token(text,r[1]),text},exampleSynonym={word:token(st,syn),text:st};syn=exampleSynonym.word;entries[id]={definition,synonyms:[syn],example,exampleSynonym};}}
let progress=JSON.parse(fs.readFileSync(p+'easy-read-progress.json','utf8'));let seen=new Set(progress.batches.filter(b=>b.language===lang).flatMap(b=>b.ids));for(let id of Object.keys(entries))if(seen.has(id))throw Error('Already reviewed '+id);
if(fs.readFileSync(files[1],'utf8').trim().split(/\r?\n/).length<50){const remaining=[...index.keys()].filter(id=>!seen.has(id));if(remaining.length!==Object.keys(entries).length||remaining.some(id=>!entries[id]))throw Error('Partial final batch must cover every remaining active entry');}
let out=p+'easy-read-group-'+pad(group)+'.json';if(fs.existsSync(out))throw Error('Group exists');fs.writeFileSync(out,JSON.stringify(entries,null,2)+'\n');
fs.appendFileSync('assets/js/data.'+lang+'.manual-examples.js','\n/* Revisión de lectura fácil, grupo '+pad(group)+'. */\n;(()=>{const byId=new Map((globalThis.DICCIONARIOS?.'+lang+'||[]).map(e=>[e.id,e]));for(const [id,fields] of Object.entries('+JSON.stringify(entries)+')){const e=byId.get(id);if(e)Object.assign(e,fields);}})();\n');
files.forEach((file,i)=>progress.batches.push({batch:group*2-1+i,file,language:lang,ids:fs.readFileSync(file,'utf8').trim().split(/\r?\n/).map(x=>x.split('|')[0])}));progress.group=group;progress.status='awaiting-build';fs.writeFileSync(p+'easy-read-progress.json',JSON.stringify(progress,null,2)+'\n');console.log('Prepared',Object.keys(entries).length);
