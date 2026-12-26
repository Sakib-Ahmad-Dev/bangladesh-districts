/* Shared engine for every district: scroll film, menu, map, months, language. No district facts in here. */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C=CONTENT, F=FILM, END=F.END;                       // CONTENT: content.js, FILM: scenes.js
const film=$('#film'), stage=$('#stage');
let L=1;                                                  // 0 English, 1 Bangla (default). Shared by every district
try{L=+(localStorage.getItem('bd-lang')??1)?1:0}catch(e){}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- Artwork drawn in code ---------- */
for(const s in F.art||{})$(s).innerHTML=F.art[s]();
if(F.sky){const{P,E}=F.sky;                                // a constellation; its big stars are C.people
  $('#sky').innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true">${E.map(([a,b])=>`<path pathLength="1" vector-effect="non-scaling-stroke" d="M${P[a]}L${P[b]}"/>`).join('')}${P.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?.7:1}"/>`).join('')}</svg>`+
   C.people.map((s,i)=>`<button class="star" data-i="${i}" style="left:${s.at[0]}%;top:${s.at[1]}%"><i></i><span></span></button>`).join('');
}
const petals=calm||!F.fall?[]:Array.from({length:F.fall.n||34},(_,i)=>{const e=document.createElement('i');e.className='petal';$('#petals').append(e);
  const r=n=>{const x=Math.sin((i+1)*n)*1e4;return x-Math.floor(x)};return{e,x:r(12.9)*110,y:r(78.2),s:.5+r(37.7)*1.7,w:r(4.1)*6,v:.6+r(9.3)}});

const {K,X,BG,HOME}=F,NARROW=F.NARROW||{},DARKBAR=F.DARKBAR||[];
const els=Object.fromEntries($$('#stage [data-k]').map(e=>[e.dataset.k,e]));
const mix=(a,b,t)=>a+(b-a)*t, smooth=t=>t*t*(3-2*t);
const DEF=[0,0,0,1,1,0];
function at(k,t){
  if(t<k[0][0]||t>k.at(-1)[0]){const e=t<k[0][0]?k[0]:k.at(-1);const o=DEF.map((d,i)=>e[i]??d);if(t<k[0][0]&&k[0][0]>0||t>k.at(-1)[0]&&k.at(-1)[0]<END)o[4]=0;return o}
  let i=0;while(i<k.length-2&&t>k[i+1][0])i++;
  const a=k[i],b=k[i+1],u=(t-a[0])/(b[0]-a[0]),g=n=>[a[n]??DEF[n],b[n]??DEF[n]];
  const [s0,s1]=g(3);return[t,mix(...g(1),u),mix(...g(2),u),s0*(s1/s0)**u,mix(...g(4),smooth(u)),mix(...g(5),u)];
}
const lines=(F.drawn||[]).map(([s,from,len])=>({ps:$$(s+' path'),from,len,p:-1}));
const drawn=(ps,p)=>ps.forEach((e,i)=>{const d=i/ps.length*.6;e.style.strokeDashoffset=1-Math.max(0,Math.min(1,(p-d)/.4))});
const rail=$('#rail'),bar=$('#bar');
rail.innerHTML=C.scenes.map((s,i)=>`<button data-i="${i}"><i></i><span></span></button>`).join('');

let T=0,want=0,narrow=false,unit=1,vw=1,vh=1,last=-1,scene=-1,running=false;
function size(){vw=innerWidth/100;vh=stage.clientHeight/100;narrow=innerWidth<=820;if(!vh)return;unit=vh*(narrow?105:135);film.style.height=END*unit+stage.clientHeight+'px';stars();last=-1;wake()}
function stars(){const c=$('#stars');if(!c)return;const d=Math.min(2,devicePixelRatio||1),w=c.width=innerWidth*d,h=c.height=stage.clientHeight*d,g=c.getContext('2d');
  for(let i=0;i<420;i++){const r=n=>{const x=Math.sin((i+3)*n)*1e4;return x-Math.floor(x)};g.globalAlpha=.25+r(3.3)*.75;g.fillStyle=r(5.1)>.85?'#ffd98a':'#fff';g.beginPath();g.arc(r(12.9)*w,r(78.2)*h,(.4+r(37.7)**3*1.9)*d,0,7);g.fill()}}
function draw(){
  for(const k in K){const e=els[k];if(!e)continue;let[,x,y,s,o,r]=at(narrow&&NARROW[k]||K[k],T);
    if(calm&&e.classList.contains('f')){s=1.05;}
    if(o<.004){if(e.style.visibility!=='hidden'&&e._v){e.style.visibility='hidden';e._v=0}continue}
    if(!e._v){e.style.visibility='visible';e._v=1}
    e.style.opacity=o;
    e.style.transform=e.classList.contains('f')?`translate3d(${x*vw}px,${y*vh}px,0) scale(${s})`:`translate3d(calc(-50% + ${x*vw}px),calc(-50% + ${y*vh}px),0) scale(${s}) rotate(${r}deg)`;
  }
  for(const k in X){const e=els[k],[a,b,c,d]=X[k],o=T<b?(T-a)/(b-a):T>c?1-(T-c)/(d-c):1,v=Math.max(0,Math.min(1,o));
    e.style.opacity=v;e.style.visibility=v<.01?'hidden':'visible';e.style.pointerEvents=v>.5?'auto':'none';if(!calm)e.style.transform=`translateY(${(T<b?1-v:v-1)*28}px)`}
  let i=0;while(i<BG.length-2&&T>BG[i+1][0])i++;const u=Math.max(0,Math.min(1,(T-BG[i][0])/(BG[i+1][0]-BG[i][0])));
  stage.style.backgroundColor=`rgb(${BG[i][1].map((c,n)=>Math.round(mix(c,BG[i+1][1][n],u)))})`;
  for(const l of lines){const p=Math.max(0,Math.min(1,(T-l.from)/l.len));if(p!==l.p){l.p=p;drawn(l.ps,p)}}
  const pt=F.fall?(T-F.fall.from)/F.fall.len:-1;for(const p of petals){const on=pt>0&&pt<1;if(!on){if(p.on){p.e.style.visibility='hidden';p.on=0}continue}
    if(!p.on){p.e.style.visibility='visible';p.on=1}
    const y=((p.y+pt*p.v*2.2)%1.15)*112-8,x=p.x-5+Math.sin(pt*9+p.w)*5-pt*14;p.e.style.opacity=Math.min(1,pt*8,(1-pt)*8);
    p.e.style.transform=`translate3d(${x*vw}px,${y*vh}px,0) scale(${p.s}) rotate(${pt*700*p.v+p.w*60}deg)`}
  const n=HOME.reduce((m,h,j)=>Math.abs(h-T)<Math.abs(HOME[m]-T)?j:m,0);
  if(n!==scene){scene=n;[...rail.children].forEach((b,j)=>j===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
  const guide=$('#guide').getBoundingClientRect().top<60,dark=DARKBAR.some(([a,b])=>T>a&&T<b);
  bar.classList.toggle('solid',guide);bar.classList.toggle('dark',!guide&&dark);rail.style.color=dark?'var(--ink)':'#fff';
}
let clock=0;
function frame(now){
  const dt=Math.min(100,now-clock||16);clock=now;
  want=Math.max(0,Math.min(END,scrollY/unit));
  T=calm||Math.abs(want-T)<.0008?want:T+(want-T)*(1-Math.exp(-dt/110));
  if(T!==last){draw();last=T;stage.dataset.t=T.toFixed(3);requestAnimationFrame(frame)}else running=false;
}
function wake(){if(!running){running=true;requestAnimationFrame(frame)}}
addEventListener('scroll',()=>{wake();if(scrollY/unit>END-.1)last=-1},{passive:true});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw||!narrow){rw=innerWidth;const keep=scrollY/unit;size();if(keep<END)scrollTo(0,keep*unit)}});
rail.addEventListener('click',e=>{const b=e.target.closest('button');if(b)scrollTo({top:HOME[b.dataset.i]*unit,behavior:calm?'auto':'smooth'})});

/* ---------- People ---------- */
let who=0;const singer=$('#singer');
function sing(i){if(!singer)return;who=i;const s=C.people[i];singer.children[0].textContent=s.n[L];singer.children[1].textContent=s.y[L]+(L?'। ':'. ')+s.t[L];
  $$('.star').forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.children[1].textContent=C.people[j].n[L]})}
$('#sky')?.addEventListener('click',e=>{const b=e.target.closest('.star');if(b)sing(+b.dataset.i)});

/* ---------- Map ---------- */
// map.js comes from map.py. A place gives ll:[lat,lon] and lands on the map by itself (or p:[x,y] in map units)
if(typeof MAPBOX!=='undefined')$('#map').setAttribute('viewBox',MAPBOX);
for(const p of C.places)if(p.ll)p.p=[Math.round((p.ll[1]-PROJ[0])*PROJ[2]),Math.round((PROJ[1]-p.ll[0])*PROJ[3])];
let place=0;                                              // places[0] opens first
function map(){
  $('#map').innerHTML=(C.mapExtra?C.mapExtra(L):'')+
   MAP.map(u=>`<path class="u" d="${u.d}"/>`).join('')+MAP.map(u=>`<text class="un" x="${u.c[0]}" y="${u.c[1]+(u.dy??6)}">${esc(L?u.b:u.n)}</text>`).join('')+
   C.places.map((p,i)=>[p,i]).sort((a,b)=>(a[1]===place)-(b[1]===place)).map(([p,i])=>{const l=p.p[0]>520;return`<g class="pin${i===place?' on':''}" data-i="${i}"><circle cx="${p.p[0]}" cy="${p.p[1]}" r="${i===place?15:10}"/><text x="${p.p[0]+(l?-24:24)}" y="${p.p[1]+7}"${l?' text-anchor="end"':''}>${esc(p.n[L])}</text></g>`}).join('');
}
// place: {n,p:[x,y],img,cut,draw:'#id',note:[en,bn],t,w,h}
function show(i){place=i;const p=C.places[i];map();
  $('#card').innerHTML=`${p.draw?`<div class="draw ${$(p.draw).className.replace(/^l /,'')}">${$(p.draw).innerHTML}</div>`:`<img class="${p.cut?'cut':''}" src="img/${p.img}.webp" alt="">`}${p.note?`<p class="note">${esc(p.note[L])}</p>`:''}<h3>${esc(p.n[L])}</h3><p>${esc(p.t[L])}</p><dl><dt>${L?'কখন':'When'}</dt><dd>${esc(p.w[L])}</dd><dt>${L?'যেভাবে':'How'}</dt><dd>${esc(p.h[L])}</dd></dl>`;
  $('#pick').innerHTML=C.places.map((q,j)=>`<button data-i="${j}" aria-pressed="${j===i}">${esc(q.n[L])}</button>`).join('')}
$('#map').addEventListener('click',e=>{const g=e.target.closest('.pin');if(g)show(+g.dataset.i)});
$('#pick').addEventListener('click',e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);$(`#pick [data-i="${place}"]`).focus()}});

/* ---------- Year ---------- */
const MON=[['Jan','জানু'],['Feb','ফেব'],['Mar','মার্চ'],['Apr','এপ্রিল'],['May','মে'],['Jun','জুন'],['Jul','জুলাই'],['Aug','আগস্ট'],['Sep','সেপ্টে'],['Oct','অক্টো'],['Nov','নভে'],['Dec','ডিসে']];
let month=new Date().getMonth();
// C.months: twelve of {l,t, img,cap,pos} for #yearpic or {l,t, lv,c} for #pond (water level 0 to 1 over land of colour c).
const mon=m=>C.months[m];
function monPic(m){const y=$('#yearpic'),{img,pos}=mon(m);let e=y.querySelector(`[data-m="${m}"]`);
  if(!e){e=new Image;e.alt='';e.dataset.m=m;e.loading=m===month?'lazy':'eager';e.src=`img/${img}.webp`;if(pos)e.style.objectPosition=pos;y.prepend(e)}return e}
function season(m,tap){month=m;const s=mon(m),y=$('#yearpic');
  $('#now').innerHTML=`<h3>${esc(s.l[L])}</h3><p>${esc(s.t[L])}</p>`;
  $('#pond')?.style.setProperty('--lv',88-s.lv*42+'%');if($('.pond .land'))$('.pond .land').style.background=s.c;
  if(y&&s.img){const e=monPic(m),on=()=>{if(month===m)$$('#yearpic img').forEach(i=>i.classList.toggle('on',i===e))};
    if(tap){e.loading='eager';e.decode().then(on,on);[1,11].forEach(d=>monPic((m+d)%12))}else on(); // the old picture stays until the new one is ready
    let c=y.querySelector('.cap');if(!c)y.append(c=Object.assign(document.createElement('p'),{className:'cap'}));c.textContent=s.cap[L]}
  $$('#months button').forEach((b,j)=>b.setAttribute('aria-pressed',j===m))}
$('#months').innerHTML=MON.map((m,i)=>`<button data-i="${i}"></button>`).join('');
$('#months').addEventListener('click',e=>{const b=e.target.closest('button');if(b)season(+b.dataset.i,1)});

/* ---------- Phone menu ---------- */
const burger=$('#burger');
function menu(on){bar.classList.toggle('open',on);burger.setAttribute('aria-expanded',on);burger.setAttribute('aria-label',on?(L?'মেনু বন্ধ করুন':'Close menu'):(L?'মেনু খুলুন':'Open menu'))}
burger.addEventListener('click',()=>menu(!bar.classList.contains('open')));
$('#menu').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('#bar'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menu(false);burger.focus()}});
matchMedia('(min-width:1101px)').addEventListener('change',()=>menu(false));

// Mark the section being read
const links=$$('#menu a'),secs=links.map(a=>$(a.hash));
const seen=new IntersectionObserver(()=>{const y=innerHeight*.4,n=secs.findIndex(s=>{const r=s.getBoundingClientRect();return r.top<=y&&r.bottom>y});
  links.forEach((a,i)=>i===n?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))},{rootMargin:'-40% 0px -59% 0px'});
secs.forEach(s=>seen.observe(s));

/* ---------- Language ---------- */
$$('[data-bn]').forEach(e=>e.dataset.en=e.textContent);
function speak(){
  document.documentElement.lang=L?'bn':'en';
  $$('[data-bn]').forEach(e=>e.textContent=L?e.dataset.bn:e.dataset.en);
  document.title=C.title[L];menu(bar.classList.contains('open'));
  const b=$('#lang');b.textContent=L?'English':'বাংলা';b.lang=L?'en':'bn';
  [...rail.children].forEach((r,i)=>{r.children[1].textContent=C.scenes[i][L];r.setAttribute('aria-label',C.scenes[i][L])});
  $$('#months button').forEach((r,i)=>r.textContent=MON[i][L]);
  $('#time').innerHTML=C.history.map(([y,t])=>`<li><b>${esc(y[L])}</b>${esc(t[L])}</li>`).join('');
  // Any list in the page: <ol data-list="steps">, <dl data-list="words">, <div data-list="folk">, filled from CONTENT.lists
  $$('[data-list]').forEach(e=>{const g=e.tagName==='DL'?['div','dt','dd']:[e.tagName==='DIV'?'div':'li','h3','p'];
    e.innerHTML=C.lists[e.dataset.list].map(([y,t])=>`<${g[0]}><${g[1]}>${esc(y[L])}</${g[1]}><${g[2]}>${esc(t[L])}</${g[2]}></${g[0]}>`).join('')});
  sing(who);show(place);season(month);
}
$('#lang').addEventListener('click',()=>{L=L?0:1;try{localStorage.setItem('bd-lang',L)}catch(e){}speak()});
$('#credits').innerHTML=C.credits.map(c=>`<li><a href="${esc(c[3])}" target="_blank" rel="noopener">${esc(c[0])}</a>, ${esc(c[1])}, ${esc(c[2])}</li>`).join('');
$('#sources').innerHTML=C.sources.map(c=>`<li><a href="${esc(c[1])}" target="_blank" rel="noopener">${esc(c[0])}</a></li>`).join('');
speak();size();
// a link ending in #place=<picture name> (the home page makes them) opens that place
function asked(open){const k=(location.hash.match(/^#place=([\w-]+)$/)||[])[1];if(!k)return;
  addEventListener('load',()=>{const i=C.places.findIndex(p=>p.img===k);if(i<0)return;open(i);/* counted now: a page may re-order its places */let moved=0;for(const e of['wheel','touchstart','keydown'])addEventListener(e,()=>moved=1,{once:true,passive:true});
    const go=()=>{const c=document.querySelector('#card');if(c&&!moved)scrollTo({top:c.getBoundingClientRect().top+scrollY-90,behavior:'instant'})};go();setTimeout(go,700)})}
asked(show);
}
