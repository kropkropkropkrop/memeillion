const fs=require('fs');const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/^the\s+/,"").replace(/[^a-z0-9]/g,"");
let bad=0,all=[],ids=new Set(),qs=new Set(),tot=0;
for(const f of fs.readdirSync('pool').filter(f=>f.endsWith('.json')).sort()){const arr=JSON.parse(fs.readFileSync('pool/'+f,'utf8'));
 for(const p of arr){if(ids.has(p.id)){console.log('DUP ID',p.id);bad=1}ids.add(p.id);if(qs.has(p.q.toLowerCase())){console.log('DUP Q',p.q);bad=1}qs.add(p.q.toLowerCase());
  const seen={},names=new Set();let mem=0,n=0;for(const x of p.a.split(';')){const[nm,pc,al]=x.split('|');n++;if(names.has(norm(nm))){console.log('REPEAT',p.id,nm);bad=1}names.add(norm(nm));if(!nm||!isFinite(+pc)||+pc<=0||x.split('|').length!==3){console.log('BAD',p.id,x);bad=1}if(+pc===0.1)mem++;
   for(const k of [nm,...(al?al.split('/'):[])].map(norm)){if(!k){console.log('EMPTY',p.id,x);bad=1}if(seen[k]&&seen[k]!==nm){console.log('DUP',p.id,k,'|',seen[k],'|',nm);bad=1}seen[k]=nm}}
  if(mem!==1){console.log('MEM count',p.id,mem);bad=1}if(/<\/|\*\/|\\/.test(JSON.stringify(p).replace(/\\"/g,''))){console.log('CHARS',p.id);bad=1}
  tot+=n;all.push([p.id,n])}}
console.log(all.length,'prompts,',tot,'answers');console.log(bad?'FAILED':'PASSED')
