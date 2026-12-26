// node find.js   writes what search engines and AI tools read, for every ready district:
// sitemap.xml, llms.txt, <slug>/guide.txt (the whole guide in Bangla and English) and the plain links on the home page
const fs=require('fs'),path=require('path'),vm=require('vm');
const R=fs.realpathSync(path.join(fs.realpathSync(__dirname),'../../..')),N='https://bangladeshdistricts.pages.dev/';
const read=f=>fs.readFileSync(`${R}/${f}`,'utf8'),load=(f,n)=>vm.runInNewContext(`${read(f)}\n;${n}`,{});
const plain=s=>s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
const tidy=s=>plain(s||'').replace(/ ?(Touch another star\.|আরেকটি তারা ছুঁয়ে দেখুন।)/,'');
const ready=load('districts.js','DISTRICTS').filter(d=>d.ready),M=['January,জানুয়ারি','February,ফেব্রুয়ারি','March,মার্চ','April,এপ্রিল','May,মে','June,জুন','July,জুলাই','August,আগস্ট','September,সেপ্টেম্বর','October,অক্টোবর','November,নভেম্বর','December,ডিসেম্বর'].map(m=>m.split(','));
for(const d of ready){
  const C=load(`${d.s}/content.js`,'CONTENT'),html=read(`${d.s}/index.html`).replace(/<header class="bar"[^]*?<\/header>/,'').replace(/<p[^>]*aria-hidden="true"[^]*?<\/p>/g,'').replace(/<(span|b)[^>]*data-bn[^>]*>[^<]*<\/\1>\s*<b id/g,'<b id');   // no menu, no decoration, no labels of live clocks
  const body=[...html.matchAll(/<(h1|h2|h3|p|li|dt|dd|b|span)\b[^>]*?data-bn="([^"]*)"[^>]*>([\s\S]*?)<\/\1>/g)];
  const part=l=>{const t=(a,b)=>[a,b][l],H=s=>`\n## ${s}\n`,o=[`\n# ${tidy(C.title[l])}\n`];
    const say=body.map(([,tag,bn,en])=>[tag,tidy(l?bn:en).replace(/ ?(Choose a (place on the map|month)\.|মানচিত্রে একটি জায়গা বেছে নিন।|একটি মাস বেছে নিন।)/,'')]).filter(x=>x[1]&&!/^(Scroll to set off|যাত্রা শুরু করতে স্ক্রল করুন)$/.test(x[1]));
    for(const [g,s] of say)if(g==='b'||g==='span')o.push(g==='b'?H(s):s);          // closures and warnings come first
    const rest=say.filter(x=>x[0]!=='b'&&x[0]!=='span');
    rest.forEach(([g,s],i)=>{const n=rest[i+1];if(/^h/.test(g)){if(n&&!(/^h/.test(n[0])&&n[0]<=g))o.push(`\n### ${s}\n`)}else if(g==='dt')o.push(`- ${s}: ${n[1]}`);else if(g!=='dd')o.push(g==='li'?`- ${s}`:s)});
    o.push(H(t('Words, traditions and life here','শব্দ, রীতি আর জীবন')));
    for(const k in C.lists)for(const x of C.lists[k])if(Array.isArray(x)&&Array.isArray(x[0])&&Array.isArray(x[1]))o.push(`- ${tidy(x[0][l])}: ${tidy(x[1][l])}`);
    o.push(H(t('Places','দর্শনীয় স্থান')));for(const p of C.places)o.push(`- ${p.n[l]}: ${tidy(p.t[l])}${p.w?` ${t('When','কখন')}: ${tidy(p.w[l])}.`:''}${p.h?` ${t('How','যেভাবে')}: ${tidy(p.h[l])}.`:''}`);
    o.push(H(t('Month by month','বারো মাস')));C.months.forEach((m,i)=>o.push(`- ${M[i][l]}, ${tidy(m.l[l])}: ${tidy(m.t[l])}`));
    o.push(H(t('People','মানুষ')));for(const p of C.people)o.push(`- ${p.n[l]} (${p.y[l]}): ${tidy(p.t[l])}`);
    o.push(H(t('History','ইতিহাস')));for(const h of C.history)o.push(`- ${h[0][l]}: ${tidy(h[1][l])}`);
    return o.join('\n')};
  fs.writeFileSync(`${R}/${d.s}/guide.txt`,`${d.n[0]} (${d.n[1]}), Bangladesh\nPage: ${N}${d.s}/\n${part(0)}\n\n${part(1)}\n\n## Sources\n\n${C.sources.map(s=>`- ${s[0]}: ${s[1]}`).join('\n')}\n`);
}
// what the home page shows about each place, taken from the district pages
const pick=ready.map(d=>{const C=load(`${d.s}/content.js`,'CONTENT'),two=x=>x&&x.map(tidy);
  return{s:d.s,places:C.places.map(p=>({n:two(p.n),t:two(p.t),w:two(p.w),img:p.img}))}});
fs.writeFileSync(`${R}/tour.js`,`// written by find.js from each district's content.js; do not edit\nconst TOUR=${JSON.stringify(pick)};\n`);
const urls=['',...ready.map(d=>d.s+'/'),'contact/'];
fs.writeFileSync(`${R}/sitemap.xml`,`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${N}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(`${R}/llms.txt`,`# Districts of Bangladesh (বাংলাদেশের জেলা)

> An independent guide to the districts of Bangladesh in Bangla and English, made one district at a time. Each has places to visit, what happens in each month, people, history, how to get there, and a list of sources. It is not a government website.

## Districts

${ready.map(d=>`- [${d.n[0]} (${d.n[1]})](${N}${d.s}/guide.txt): ${d.line[0]}. Page for visitors: ${N}${d.s}/`).join('\n')}

## About

- [Contact](${N}contact/): the maker of this site also builds websites for people and organisations
`);
const h=read('index.html'),n=h.replace(/(<section class="open" id="open">)[\s\S]*?(<\/section>)/,(_,a,b)=>a+ready.map(d=>`<a href="${d.s}/" target="_blank" rel="noopener"><div><h2>${d.n[1]} ${d.n[0]}</h2><p>${d.line[1]} ${d.line[0]}</p></div></a>`).join('')+b);
fs.writeFileSync(`${R}/index.html`,n);
console.log('Wrote tour.js, sitemap.xml, llms.txt, the home page links and guide.txt for',ready.map(d=>d.s).join(', '));
