// node check.js <slug|home> [--quick]   opens the page in Chrome at five sizes in both languages, reports problems and
// saves contact sheets to work/<slug>/check/. Look at the sheets: a pass here says nothing about whether it looks good.
const pp=require('puppeteer-core'),sharp=require('sharp'),http=require('http'),fs=require('fs'),path=require('path');
const R=fs.realpathSync(path.join(fs.realpathSync(__dirname),'../../..')),slug=process.argv[2],home=slug==='home',O=`${R}/work/${slug}/check`;fs.mkdirSync(O,{recursive:true});
const bad=[],warn=[],w=ms=>new Promise(r=>setTimeout(r,ms));
const ty={html:'text/html',css:'text/css',js:'text/javascript',webp:'image/webp',svg:'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(R,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':ty[f.split('.').pop()]||'text/plain'});r.end(b)})});
if(!home){ // files
  const D=`${R}/${slug}/`,all=fs.readdirSync(D).filter(f=>/\.(html|js|css)$/.test(f)).map(f=>[f,fs.readFileSync(D+f,'utf8')]),txt=all.map(a=>a[1]).join('\n');
  for(const[f,s]of all){const n=(s.match(/TODO/g)||[]).length;if(n)bad.push(`${f}: ${n} TODO left`)}
  const D64=[...fs.readFileSync(R+'/districts.js','utf8').matchAll(/\{s:"([^"]+)",n:\["([^"]+)"/g)];
  if(slug!=='sunamganj'&&/sunamganj|haor boat|হাছন|সুনামগঞ্জ/i.test(txt.replace(/sunamganj\/\w+\.\w+|<!--[^]*?-->/g,'')))warn.push('mentions Sunamganj or its people: make sure that is meant');
  if(!D64.some(d=>d[1]===slug))bad.push('folder name is not in districts.js');
  let kb=0;for(const f of fs.readdirSync(D+'img')){const s=fs.statSync(D+'img/'+f).size/1024;kb+=s;const n=f.replace(/\.\w+$/,'');if(!txt.includes(`img/${f}`)&&!new RegExp(`img"?: ?"${n}"`).test(txt))warn.push('unused picture img/'+f);if(s>700)warn.push(`img/${f} is ${s|0} KB`)}
  if(kb>6000)warn.push(`pictures total ${kb/1024|0} MB`);
}
if(!home&&!fs.existsSync(`${R}/${slug}/scenes.js`)){const r=require('child_process').spawnSync('node',[__dirname+'/forms.js',slug],{encoding:'utf8'});(r.stdout+r.stderr).split('\n').filter(l=>/^FIX/.test(l)).forEach(l=>bad.push('form: '+l.slice(7)));if(r.status&&!/FIX/.test(r.stdout))bad.push('forms.js did not run: '+r.stderr.slice(0,200))}
if(home){const h=fs.readFileSync(R+'/home.js','utf8'),part=(a,z)=>h.slice(h.indexOf(a),h.indexOf(z,h.indexOf(a)));
  for(const m of fs.readFileSync(R+'/districts.js','utf8').matchAll(/\{s:"([^"]+)"[^\n]*ready:1/g))for(const[n,s]of[['KINDS',part('const KINDS=','];')],['SEASONS',part('const SEASONS=',']];')]])if(!s.includes(m[1]+'/'))bad.push(`home.js ${n} has no place from ${m[1]}`)}
srv.listen(0,'127.0.0.1',async()=>{const U=`http://127.0.0.1:${srv.address().port}/${home?'':slug+'/'}`;
const b=await pp.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new'});
const grid=async(im,h,W,out)=>{const t=await Promise.all(im.map(x=>sharp(x).resize({height:h}).toBuffer({resolveWithObject:true})));let x=0,y=0;const c=[];for(const o of t){if(x+o.info.width>W){x=0;y+=h+6}c.push({input:o.data,left:x,top:y});x+=o.info.width+6}
  await sharp({create:{width:W,height:y+h,channels:3,background:'#777'}}).composite(c).jpeg({quality:80}).toFile(out);console.log('sheet',out)};
const lum=(r,g,b)=>[r,g,b].map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
// a page with no film: walk down it half a screen at a time as a visitor does, photograph it, and measure the text against what is really behind it
const plain=async(p,W,H,lang,t)=>{const shots=[],seen=new Set,deep=lang==='bn'&&(W===390||W===1280);if(W!==390&&W!==1280)return;
  const end=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
  for(let y=0;;y=Math.min(end,y+H*.5)){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await w(120);shots.push(await p.screenshot({type:'jpeg',quality:75}));
    if(deep){const box=await p.evaluate(()=>[...document.querySelectorAll('main h1,main h2,main h3,main p,main li,main label,main figcaption,main button,main a,body>footer p')].filter(e=>e.textContent.trim()&&!e.closest('[aria-hidden]')&&[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())).map(e=>{const g=document.createRange();g.selectNodeContents(e);const r=g.getBoundingClientRect(),s=getComputedStyle(e),z=parseFloat(s.fontSize);if(r.width<4||r.height<4||r.top<50||r.bottom>innerHeight||r.left<0||r.right>innerWidth+1||s.visibility==='hidden')return 0;if([.03,.5,.97].some(k=>{const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height*k);return!h||!(e.contains(h)||h.contains(e))||h.matches('main')}))return 0;return{x:r.left,y:r.top,width:r.width,height:r.height,c:s.color.match(/[\d.]+/g).slice(0,3).map(Number),t:e.textContent.trim().slice(0,28),need:z>=24||z>=18.6&&+s.fontWeight>=700?3:4.5}}).filter(Boolean));
      const todo=box.filter(b=>!seen.has(b.t));if(todo.length){const h=await p.addStyleTag({content:'main *,body>footer *{color:transparent!important;-webkit-text-fill-color:transparent!important;transition:none!important}'}),back=await p.screenshot();await h.evaluate(e=>e.remove());
        for(const{c,t:tx,need,...g}of todo){seen.add(tx);const x0=g.x|0,y0=g.y|0,{data:d}=await sharp(back).extract({left:x0,top:y0,width:Math.max(1,Math.min(W-x0,Math.round(g.width))),height:Math.max(1,Math.min(H-y0,Math.round(g.height)))}).resize(24,24,{fit:'fill'}).removeAlpha().raw().toBuffer({resolveWithObject:true}),a=lum(...c),q=[];for(let i=0;i<d.length;i+=3){const b=lum(d[i],d[i+1],d[i+2]);q.push((Math.max(a,b)+.05)/(Math.min(a,b)+.05))}q.sort((x,y)=>x-y);const k=q[q.length*.1|0];if(k<need)(k<1.7?bad:warn).push(`${t}: "${tx}" is hard to read, contrast ${k.toFixed(1)}, wants ${need}`)}}}
    if(y>=end)break}
  if(!process.argv.includes('--quick')||lang==='bn')await grid(shots,W<H?420:300,1900,`${O}/scroll-${t}-${lang}.jpg`);await p.evaluate(()=>scrollTo(0,0))};
const run=async([W,H])=>{const c=await b.createBrowserContext(),p=await c.newPage(),t=`${W}x${H}`;
  p.on('pageerror',e=>bad.push(`${t}: ${e.message}`));p.on('response',r=>{if(r.status()>=400)bad.push(`${t}: ${r.status()} ${r.url().replace(U,'')}`)});
  await p.setViewport({width:W,height:H,isMobile:W<900,hasTouch:W<900});await p.goto(U,{waitUntil:'networkidle0',timeout:60000});await p.evaluate(()=>document.fonts.ready);
  if(await p.evaluate(()=>document.documentElement.lang)!=='bn')bad.push(t+': does not open in Bangla');
  for(const lang of['bn','en']){if(lang==='en'){await p.evaluate(()=>{scrollTo(0,0);document.querySelector('#lang').click()});await w(150)}
    const r=await p.evaluate(()=>{const o=[],bn=/[\u0980-\u09ff]/,v=e=>{const r=e.getBoundingClientRect();return r.width&&getComputedStyle(e).visibility!=='hidden'};
      const over=document.documentElement.scrollWidth-innerWidth;if(over>0)o.push('page is '+over+'px too wide');
      const L=document.documentElement.lang;document.querySelectorAll('h1,h2,h3,p,dt,dd,li,a,button,figcaption,summary,span,text').forEach(e=>{if(e.children.length||e.closest('#credits,#sources,[lang]:not(html)')||e.matches('.huge'))return;const s=e.textContent.trim();if(!s||/^[\d\s,.–-]+$/.test(s))return;if(L==='en'&&bn.test(s))o.push('Bangla in English mode: '+s.slice(0,40));if(L==='bn'&&!bn.test(s))o.push('English in Bangla mode: '+s.slice(0,40))});
      const bar=[...document.querySelectorAll('#bar .name,#bar .go,#bar .lang,#bar .burger')].filter(v).map(e=>e.getBoundingClientRect()).sort((a,b)=>a.left-b.left);if(!document.querySelector('.open'))bar.forEach((r,i)=>{if(r.right>innerWidth+1||i&&r.left<bar[i-1].right-1)o.push('top bar items collide')});
      document.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href');if(h[0]!=='#'&&a.getAttribute('target')!=='_blank')o.push('link does not open in a new tab: '+h)});
      document.querySelectorAll('.menu a').forEach(a=>{if(a.hash&&!document.querySelector(a.hash))o.push('menu link goes nowhere: '+a.hash)});return[...new Set(o)]});
    r.forEach(x=>bad.push(`${t} ${lang}: ${x}`));
    if(home){await p.screenshot({path:`${O}/${t}-${lang}.jpg`,type:'jpeg',quality:80,fullPage:true});console.log('sheet',`${O}/${t}-${lang}.jpg`);continue}
    const film=await p.$('#film');if(film){ // film: at each rail stop its text must be fully shown and inside the stage
    const go=async T=>{await p.evaluate(T=>{const f=document.querySelector('#film'),s=document.querySelector('#stage');scrollTo({top:T*(f.offsetHeight-s.clientHeight)/FILM.END,behavior:'instant'})},T);await p.waitForFunction(T=>Math.abs(document.querySelector('#stage').dataset.t-T)<.004,{timeout:5000},T).catch(()=>{});await w(40)};
    const F=await p.evaluate(()=>({h:FILM.HOME,e:FILM.END,n:CONTENT.scenes.length}));if(F.h.length!==F.n)bad.push('HOME and CONTENT.scenes have different lengths');
    const stops=[];for(const T of F.h){await go(T);const m=await p.evaluate(()=>{const s=[...document.querySelectorAll('.say')].filter(e=>+getComputedStyle(e).opacity>.05);if(!s.length)return'no text';if(s.length>1)return'two texts at once';const r=s[0].getBoundingClientRect(),b=document.querySelector('#bar').getBoundingClientRect().bottom;if(+getComputedStyle(s[0]).opacity<.95)return'text not fully in';if(r.bottom>innerHeight+1||r.top<b-14||r.right>innerWidth+1||r.left<0)return`text off screen (${r.top|0} to ${r.bottom|0} of ${innerHeight})`});if(m)bad.push(`${t} ${lang} T=${T}: ${m}`);stops.push(await p.screenshot({type:'jpeg',quality:85}));
      if(lang==='bn'&&(W===390||W===1280)){ // contrast: photograph what is behind the text, compare with the text colour
        const box=await p.evaluate(()=>{const e=[...document.querySelectorAll('.say')].find(e=>+getComputedStyle(e).opacity>.9);if(!e)return;const o=[...e.querySelectorAll('h1,h2,p')].map(x=>{const g=document.createRange();g.selectNodeContents(x);const r=g.getBoundingClientRect();return{x:Math.max(0,r.left),y:Math.max(0,r.top),width:Math.min(innerWidth-Math.max(0,r.left),r.width),height:Math.min(innerHeight-Math.max(0,r.top),r.height),c:getComputedStyle(x).color.match(/\d+/g).slice(0,3).map(Number),t:x.textContent.slice(0,24),need:x.tagName==='P'&&!x.matches('.huge')?4.5:3}}).filter(r=>r.width>4&&r.height>4);if(!document.querySelector('#nt'))document.head.insertAdjacentHTML('beforeend','<style id=nt>.nt .say{visibility:hidden!important}</style>');document.documentElement.classList.add('nt');return o});
        const li=lum;
        const back=box?.length&&await p.screenshot();for(const{c,t:tx,need,...g}of box||[]){const x0=Math.floor(g.x),y0=Math.floor(g.y),{data:d}=await sharp(back).extract({left:x0,top:y0,width:Math.max(1,Math.min(W-x0,Math.round(g.width))),height:Math.max(1,Math.min(H-y0,Math.round(g.height)))}).resize(24,24,{fit:'fill'}).removeAlpha().raw().toBuffer({resolveWithObject:true});const q=[];const a=li(...c);for(let i=0;i<d.length;i+=3){const b=li(d[i],d[i+1],d[i+2]);q.push((Math.max(a,b)+.05)/(Math.min(a,b)+.05))}q.sort((x,y)=>x-y);const k=q[q.length*.1|0];if(k<need)(k<1.7?bad:warn).push(`${t} T=${T}: "${tx}" is hard to read, contrast ${k.toFixed(1)}, wants ${need} (the soft shadow is not counted). If it looks weak, strengthen the shade behind it`)}
        await p.evaluate(()=>document.documentElement.classList.remove('nt'))}}
    if(!process.argv.includes('--quick')||lang==='bn')await grid(stops,W<H?560:300,1700,`${O}/film-${t}-${lang}.jpg`);
    if(lang==='bn'&&!process.argv.includes('--quick')&&(W===390||W===1280)){const a=[];for(let T=0;T<=F.e;T+=.25){await go(T);a.push(await p.screenshot({type:'jpeg',quality:75}))}await grid(a,W<H?330:190,1700,`${O}/motion-${t}.jpg`)}
    if(W===390||W===1280)await go(F.e)}
    else await plain(p,W,H,lang,t);
    if(W===390||W===1280){await p.addStyleTag({content:'.bar,.skip{visibility:hidden!important}'+(film?'':'main section,main .leaf{position:relative!important;top:0!important}')}).then(h=>p.hideBar=h);const secs=await p.$$(film?'.guide .band,.foot':'main section,body>footer'),a=[];for(const s of secs){await s.scrollIntoView();await w(250);a.push(await sharp(await s.screenshot()).resize({width:W<900?390:850}).png().toBuffer())}
      const mt=await Promise.all(a.map(x=>sharp(x).metadata())),cw=W<900?390:850,cols=W<900?4:2,hs=Array(cols).fill(0),cp=a.map((x,i)=>{const k=hs.indexOf(Math.min(...hs)),q={input:x,left:k*(cw+8),top:hs[k]};hs[k]+=mt[i].height+8;return q});
      await sharp({create:{width:cols*(cw+8),height:Math.max(...hs),channels:3,background:'#777'}}).composite(cp).jpeg({quality:80}).toFile(`${O}/guide-${t}-${lang}.jpg`);console.log('sheet',`${O}/guide-${t}-${lang}.jpg`)}
    // months: each of the twelve must change both the words and the picture
    const mo=[],ms=[],same=(k,what,to)=>mo.forEach((x,i)=>{const j=mo.findIndex(y=>y[k]===x[k]);if(j<i)to.push(`${lang}: month ${i+1} repeats the ${what} of month ${j+1}`)});
    for(let i=0;i<12;i++){await p.evaluate(i=>document.querySelector(`#months [data-i="${i}"]`).click(),i);
      await p.waitForFunction(i=>{const y=document.querySelector('#yearpic');return!y||y.querySelector(`.on[data-m="${i}"]`)?.complete},{timeout:4000},i).catch(()=>bad.push(`${t} ${lang}: month ${i+1} does not bring its own picture`));
      const m=await p.evaluate(()=>{const e=document.querySelector('#yearpic .on');return{t:document.querySelector('#now').textContent.trim(),p:document.querySelector('#yearpic')?e?.src:document.querySelector('#pond')?.style.getPropertyValue('--lv'),ok:!e||e.naturalWidth>0}});
      mo.push(m);if(!m.t||!m.p||!m.ok)bad.push(`${t} ${lang}: month ${i+1} has no ${m.t?'picture':'text'}`);
      if(lang==='bn'&&(W===390||W===1280)){await w(650);ms.push(await(await p.$('#year')).screenshot({type:'jpeg',quality:80}))}}
    if(p.hideBar){await p.hideBar.evaluate(e=>e.remove());p.hideBar=0}
    same('t','words',bad);same('p','picture',bad);
    if(ms.length){await grid(ms,W<H?560:330,1900,`${O}/months-${t}.jpg`)}
    // every place opens and has a loaded picture
    const pl=await p.evaluate(async()=>{const o=[];for(const b of[...document.querySelectorAll('#pick button')]){if(b.getAttribute('aria-expanded')!=='true')document.querySelector(`#pick [data-i="${b.dataset.i}"]`).click();const i=document.querySelector('#card img');if(i){await i.decode().catch(()=>o.push('picture missing for '+document.querySelector('#card h3').textContent))}const c=document.querySelector('.pin.on circle').getBoundingClientRect(),m=document.querySelector('#map').getBoundingClientRect();if(c.left<m.left||c.right>m.right||c.top<m.top||c.bottom>m.bottom)o.push('pin off the map: '+document.querySelector('#card h3').textContent)}return o});pl.forEach(x=>bad.push(`${t} ${lang}: ${x}`))}
  if(W<=1100){await p.evaluate(()=>scrollTo(0,0));const bg=await p.$('#burger');if(bg){await bg.click();await w(350);const n=await p.evaluate(()=>[...document.querySelectorAll('.menu a')].filter(e=>getComputedStyle(e).visibility==='visible').length);if(!n)bad.push(t+': menu does not open');await p.keyboard.press('Escape');await w(250);if(await p.$('.bar.open'))bad.push(t+': Esc does not close the menu')}}
  await c.close()};
await Promise.all([[360,740],[390,844],[768,1024],[1280,800],[1920,1080]].map(run));
await Promise.race([b.close(),w(3000)]);
[...new Set(warn)].forEach(x=>console.log('LOOK  ',x));[...new Set(bad)].forEach(x=>console.log('FIX   ',x));console.log(bad.length?`${new Set(bad).size} to fix`:'No faults found by the script. Now look at the sheets.');process.exit(bad.length?1:0)});
