// node forms.js          what every finished page is made of, so the next one can be something else
// node forms.js <slug>   is this page different enough from all the others? Reads its row in references/forms.json and the page itself
const fs=require('fs'),path=require('path');
const S=path.join(fs.realpathSync(__dirname),'..'),R=path.resolve(S,'../..'),F=JSON.parse(fs.readFileSync(S+'/references/forms.json','utf8'));delete F._;
const slug=process.argv[2],K=['form','opening','ground','type','nav','signature','places','months','people','history','trip','motion'],key=v=>String(v||'').split(/[:+]/)[0].trim().toLowerCase();
const page=s=>{const h=fs.readFileSync(`${R}/${s}/index.html`,'utf8');return{
  fonts:[...(h.match(/family=[^"]+/)?.[0]||'').matchAll(/family=([^:&"]+)/g)].map(m=>m[1].replace(/\+/g,' ')).filter(f=>f!=='Hind Siliguri'&&f!=='Anek Bangla'),   // reading faces may repeat
  order:[...h.matchAll(/id="(kusti|signature|places|year|people|history|culture|trip)"/g)].map(m=>m[1]==='kusti'?'signature':m[1]).join(' > '),
  names:new Set([...h.matchAll(/class="([^"]+)"/g)].flatMap(m=>m[1].split(/\s+/)).filter(c=>!/^(bar|name|menu|lang|burger|skip|at|leaf)$/.test(c)))}};
if(!slug){for(const k of K){const by={};for(const s in F)(by[key(F[s][k])]??=[]).push(s);console.log(`${k}\n`+Object.entries(by).map(([v,l])=>`  ${v}  (${l.join(', ')})${l.length===1?'  '+F[l[0]][k].slice(v.length+1).trim():''}`).join('\n'))}process.exit()}
const bad=[],me=F[slug];if(!me){console.log(`FIX    no row for ${slug} in references/forms.json: choose its form first`);process.exit(1)}
for(const k of K)if(!me[k]||/TODO/.test(me[k]))bad.push(`forms.json: "${k}" is not filled in`);
const built=fs.existsSync(`${R}/${slug}/index.html`),P=built&&page(slug),all=Object.keys(F),last=all.filter(s=>s!==slug).slice(-3);
for(const s of all){if(s===slug)continue;
  const same=K.filter(k=>key(me[k])&&key(me[k])===key(F[s][k]));
  if(same.includes('form'))bad.push(`same form as ${s} (${key(me.form)}). Each form is used once`);
  if(same.includes('opening'))bad.push(`opens like ${s} (${key(me.opening)})`);
  const rest=same.filter(k=>k!=='form'&&k!=='opening');if(rest.length>2)bad.push(`${rest.length} parts are built like ${s}: ${rest.join(', ')}. Two at most`);
  if(!built||!fs.existsSync(`${R}/${s}/index.html`))continue;const q=page(s);
  if(last.includes(s)&&P.fonts.some(f=>q.fonts.includes(f)))bad.push(`display face ${P.fonts.find(f=>q.fonts.includes(f))} was just used on ${s}`);
  if(P.order&&P.order===q.order)bad.push(`sections come in the same order as ${s}: ${P.order}`);
  const both=[...P.names].filter(c=>q.names.has(c)).length,j=both/(P.names.size+q.names.size-both||1);if(j>.4)bad.push(`${j*100|0}% of the building blocks (class names) are those of ${s}: it was copied, not designed`)}
[...new Set(bad)].forEach(x=>console.log('FIX   ',x));console.log(bad.length?`${new Set(bad).size} to fix`:`${slug} is unlike the other ${all.length-1}${built?'':' on paper'}.`);process.exit(bad.length?1:0);
