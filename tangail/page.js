/* Tangail: one sari read from the anchal down. The card you punch in the second haat weaves the border of the whole page. */
(()=>{
const{$,$$,esc,num,calm,MONTHS}=BD,C=CONTENT,root=document.documentElement;

/* ---------- dyes ---------- */
const DYES=[
 {n:['Marigold','বাসন্তী'],cloth:'#f6c544',ink:'#2a0d2e',paar:'#a90f49',on:'#fff3cf'},
 {n:['Nilambari','নীলাম্বরী'],cloth:'#17265c',ink:'#fdf0d0',paar:'#f2a71b',on:'#1c1236'},
 {n:['Moyurkonthi','ময়ূরকণ্ঠী'],cloth:'#07535c',ink:'#fff6dc',paar:'#ffb2cc',on:'#3a0a28'},
 {n:['White, red border','লাল পাড় সাদা'],cloth:'#fbf6ea',ink:'#2b1012',paar:'#b1121b',on:'#fff8ea'}];
let dye=0,card=full('d'),paar=full('d');

/* the address wins, then what was woven last time */
const toHex=r=>{let b='';r.forEach(l=>b+=l.slice(0,6).replace(/#/g,1).replace(/\./g,0));return b.match(/.{4}/g).map(x=>parseInt(x,2).toString(16)).join('')};
const fromHex=h=>{if(!/^[0-9a-f]{18}$/.test(h||''))return;const b=[...h].map(c=>parseInt(c,16).toString(2).padStart(4,0)).join('').replace(/1/g,'#').replace(/0/g,'.');return b.match(/.{6}/g).map(x=>x+[...x].reverse().join(''))};
{const q=new URLSearchParams(location.search);let s={};try{s=JSON.parse(localStorage.getItem('tangail-paar'))||{}}catch(e){}
 const r=fromHex(q.get('paar'))||fromHex(s.p);if(r){card=[...r];paar=[...r]}
 const d=q.has('rong')?+q.get('rong'):s.d;if(DYES[d])dye=+d}
const keep=()=>{try{localStorage.setItem('tangail-paar',JSON.stringify({p:toHex(paar),d:dye}))}catch(e){}};

/* ---------- cloth: every cell is a few threads, not a flat square ---------- */
function stitch(g,rows,x0,y0,s,fg){g.fillStyle=fg;rows.forEach((l,y)=>{for(let x=0;x<l.length;x++)if(l[x]==='#'){g.globalAlpha=1;g.fillRect(x0+x*s,y0+y*s,s,s*.86);g.globalAlpha=.55;g.fillRect(x0+x*s,y0+y*s+s*.86,s,s*.14)}});g.globalAlpha=1}
function tile(rows,fg,bg,pad=1,s=8){const c=document.createElement('canvas');c.width=(12+pad*2)*s;c.height=(12+pad*2)*s;const g=c.getContext('2d');if(bg){g.fillStyle=bg;g.fillRect(0,0,c.width,c.height)}stitch(g,rows,pad*s,pad*s,s,fg);return`url(${c.toDataURL()})`}
const D=()=>DYES[dye];
function border(){const d=D();root.style.setProperty('--border',tile(paar,d.on,'',1))}
function redye(){const d=D();for(const k of['cloth','ink','paar','on'])root.style.setProperty('--'+k,d[k]);
  border();$$('[data-tile]').forEach(e=>{const[k,s]=e.dataset.tile.split(',');e.style.backgroundImage=tile(full(k),d.on);e.style.setProperty('--s',s+'px')});
  $$('#length a').forEach((a,i)=>a.style.backgroundImage=tile(full(HAAT[i]),d.on));
  $$('#round i').forEach(e=>e.style.backgroundImage=tile(full(e.dataset.k),d.on,d.paar));
  $$('#dyes button').forEach((b,i)=>b.setAttribute('aria-pressed',i===dye));field();loom()}

/* ---------- the strip: the whole sari laid sideways ---------- */
const HAAT=['d','3','2','9','c','5','11','12','8','4','10','1'],secs=$$('[data-haat]'),strip=$('#length'),burger=$('#burger span');let at=-1;
strip.innerHTML=secs.map(s=>`<a href="#${s.id||'top'}"></a>`).join('')+'<svg class="rider" viewBox="0 0 60 16" aria-hidden="true"><path d="M0 8Q14 0 30 0T60 8Q46 16 30 16T0 8Z"/><path class="hollow" d="M17 8q4-3 13-3t13 3q-4 3-13 3t-13-3Z"/></svg>';
function ride(){const y=innerHeight*.4;let i=0,f=0;secs.forEach((s,j)=>{const r=s.getBoundingClientRect();if(r.top<=y){i=j;f=Math.min(1,(y-r.top)/r.height)}});
  strip.style.setProperty('--go',scrollY<4?0:(i+f)/12);if(i!==at){at=i;$$('#length a').forEach((a,j)=>a.toggleAttribute('aria-current',j===i));haat()}}
function haat(){burger.textContent=BD.L?`সূচি ${num(at+1)}/১২`:`Contents ${at+1}/12`}
let tick=0;addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;ride()})},{passive:true});addEventListener('resize',ride);

/* ---------- the loom ---------- */
const punch=$('#punch'),cv=$('#woven'),g=cv.getContext('2d'),N=36,U=cv.width/N;let line=11,thrown=0,cloth=[];
punch.innerHTML=Array.from({length:144},(_,i)=>`<button data-c="${i}" tabindex="${i?-1:0}"></button>`).join('');const holes=$$('#punch button');
for(let i=0;i<18;i++)cloth.push(paar[11-i%12]);line=11-18%12;
function show(){holes.forEach((b,i)=>b.setAttribute('aria-pressed',card[i/12|0][i%12]==='#'))}
function set(i,on){const r=i/12|0,c=i%12,l=[...card[r]];l[c]=l[11-c]=on?'#':'.';card[r]=l.join('');for(const k of[c,11-c])holes[r*12+k].setAttribute('aria-pressed',on)}
let drag=null;
punch.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!(e.detail&&drag==='done'))set(+b.dataset.c,b.getAttribute('aria-pressed')!=='true');drag=null});
punch.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||e.pointerType!=='mouse')return;drag=b.getAttribute('aria-pressed')!=='true';set(+b.dataset.c,drag)});
punch.addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b&&typeof drag==='boolean'&&e.buttons===1)set(+b.dataset.c,drag)});
addEventListener('pointerup',()=>{if(typeof drag==='boolean'){drag='done';setTimeout(()=>drag=null)}});
punch.addEventListener('keydown',e=>{const i=+e.target.dataset.c,k={ArrowRight:1,ArrowLeft:-1,ArrowDown:12,ArrowUp:-12}[e.key];if(!k||!holes[i+k]||Math.abs(k)===1&&(i/12|0)!==((i+k)/12|0))return;e.preventDefault();e.target.tabIndex=-1;holes[i+k].tabIndex=0;holes[i+k].focus()});

function loom(){const d=D(),W=cv.width;g.fillStyle='#1c0f0a';g.fillRect(0,0,W,W);
  const top=(N-cloth.length)*U;                                    // warp still waiting above the woven part
  for(let i=0;i<N*4;i++){g.fillStyle=i%2?d.paar:d.cloth;g.globalAlpha=i%2?.75:.4;g.fillRect(i*U/4+1,0,2,top)}g.globalAlpha=1;
  g.fillStyle=d.paar;g.fillRect(0,top,W,W-top);
  cloth.forEach((l,i)=>stitch(g,[l+l+l],0,W-(i+1)*U,U,d.on));
  g.fillStyle='rgba(0,0,0,.09)';for(let y=top;y<W;y+=6)g.fillRect(0,y,W,1.5);for(let x=0;x<W;x+=6)g.fillRect(x,top,1.5,W-top);
  g.fillStyle='#8a5a32';g.fillRect(0,Math.max(0,top-30),W,16);g.fillStyle='#c18a55';g.fillRect(0,Math.max(0,top-30),W,5)}
let ac,loud=true;
function khat(){if(!loud)return;try{ac??=new AudioContext;const t=ac.currentTime;for(const[o,f,v]of[[0,900,.22],[.09,420,.3]]){const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*.05,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.exp(-i/a.length*7);n.buffer=b;const q=ac.createBiquadFilter();q.type='bandpass';q.frequency.value=f;q.Q.value=2;const k=ac.createGain();k.gain.value=v;n.connect(q).connect(k).connect(ac.destination);n.start(t+o)}}catch(e){}}
function tell(){const done=paar.every((l,i)=>l===card[i]);$('#count').textContent=!thrown?(BD.L?'বারোবার ছুড়লে একটি নকশা পুরো হয়।':'Twelve throws make one whole pattern.'):done?(BD.L?`${num(thrown)} সারি বোনা হলো। দুই পাশের পাড় দেখুন।`:`${thrown} rows woven. Look at the border on both sides.`):(BD.L?`${num(thrown)} সারি বোনা হলো।`:`${thrown} rows woven.`)}
function toss(quiet){cloth.push(card[line]);if(cloth.length>30)cloth=cloth.slice(12);paar[line]=card[line];line=(line+11)%12;thrown++;loom();border();tell();keep();if(!quiet)khat();
  const s=$('#throw');s.classList.toggle('left')}
$('#throw').addEventListener('click',()=>toss());
let run=0;$('#all').addEventListener('click',()=>{clearInterval(run);let n=0;if(calm){while(n++<12)toss(1);return}run=setInterval(()=>{toss(n%2);if(++n>=12)clearInterval(run)},110)});
$('#clear').addEventListener('click',()=>{card=Array(12).fill('.'.repeat(12));show()});
$('#sound').addEventListener('click',e=>{loud=!loud;e.currentTarget.setAttribute('aria-pressed',loud)});
const PRE=['d',1,2,3,4,5,6,7,8,9,10,11,12];
$('#patterns').innerHTML=PRE.map(k=>`<button data-k="${k}"><i></i></button>`).join('');$$('#patterns button').forEach(b=>b.firstChild.style.backgroundImage=tile(full(b.dataset.k),'#2b1710'));
$('#patterns').addEventListener('click',e=>{const b=e.target.closest('button');if(b){card=full(b.dataset.k);show();tell()}});
$('#dyes').innerHTML=DYES.map((d,i)=>`<button data-i="${i}"><i style="background:linear-gradient(${d.cloth} 62%,${d.paar} 62%)"></i><span></span></button>`).join('');
$('#dyes').addEventListener('click',e=>{const b=e.target.closest('button');if(b){dye=+b.dataset.i;redye();keep()}});
const link=()=>`https://bangladeshdistricts.pages.dev/tangail/?paar=${toHex(paar)}&rong=${dye}`;
$('#share').addEventListener('click',async()=>{const u=link();try{await navigator.clipboard.writeText(u);$('#told').textContent=BD.L?'লিংক কপি হয়েছে। যে খুলবে, সে আপনার পাড় দেখবে।':'Link copied. Whoever opens it sees your border.'}catch(e){$('#told').textContent=u}});
$('#save').addEventListener('click',()=>{const c=document.createElement('canvas'),W=c.width=1080,H=c.height=1350,d=D(),x=c.getContext('2d');
  x.fillStyle=d.cloth;x.fillRect(0,0,W,H);for(let r=0,s=4;r<7;r++)for(let q=0;q<5;q++)stitch(x,paar,232+q*140+(r%2?0:0),90+r*130,s,d.paar);
  x.fillStyle=d.paar;x.fillRect(0,0,168,H);x.fillRect(W-168,0,168,H);x.fillRect(0,1020,W,H);
  for(let y=6;y<1010;y+=168){stitch(x,paar,12,y,12,d.on);stitch(x,paar,W-156,y,12,d.on)}for(let q=0;q<W;q+=90)stitch(x,paar,q+9,1040,6,d.on);
  x.fillStyle=d.on;x.textAlign='center';x.font='800 124px "Anek Bangla"';if('fontStretch'in x)x.fontStretch='expanded';x.fillText(BD.L?'টাঙ্গাইল':'Tangail',W/2,1236);x.font='500 32px "Anek Bangla"';x.fillText('bangladeshdistricts.pages.dev/tangail',W/2,1304);
  x.fillStyle='rgba(0,0,0,.05)';for(let y=0;y<H;y+=5)x.fillRect(0,y,W,1);for(let y=0;y<W;y+=5)x.fillRect(y,0,1,H);
  c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='tangail-paar.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);$('#told').textContent=BD.L?'ছবিটি আপনার ডাউনলোডে গেছে।':'The picture is in your downloads.'})});

/* ---------- small woven things inside the chapters ---------- */
$('#weigh').innerHTML=Array.from({length:30},(_,i)=>`<svg viewBox="0 0 40 44"${i===29?' class="left"':''}><path d="M11 3h18v5q9 6 9 17 0 16-18 16T2 25Q2 14 11 8Z"/></svg>`).join('');
function field(){const box=$('#field'),wide=innerWidth>820,cols=wide?50:25,rows=750/cols,s=wide?2:4,u=14*s,c=box.firstChild||box.appendChild(document.createElement('canvas'));c.width=cols*u;c.height=rows*u;const x=c.getContext('2d'),p=full(5);for(let i=0;i<750;i++)stitch(x,p,(i%cols)*u+s,(i/cols|0)*u+s,s,D().ink)}
let was=innerWidth>820;addEventListener('resize',()=>{if(was!==innerWidth>820){was=!was;field()}});
const ROUND=[['m',['The mother-in-law gives her son-in-law money','শাশুড়ি জামাইয়ের হাতে টাকা দেন']],['b',['He adds some of his own','জামাই তার সঙ্গে নিজের টাকা মেলান']],['11',['At the fair he buys sweets, chira, muri and jilapi','মেলা থেকে কেনেন মিষ্টি, চিড়া, মুড়ি আর জিলাপি']],['c',['He takes it all back, and the whole house eats','সব নিয়ে ফেরেন, শ্বশুরবাড়ির সবাই মিলে খান']]];
$('#round').innerHTML=ROUND.map(r=>`<li><i data-k="${r[0]}"></i><p></p></li>`).join('');
const WAY=[['Murshidabad','মুর্শিদাবাদ'],['Chapainawabganj','চাঁপাইনবাবগঞ্জ'],['Kishoreganj','কিশোরগঞ্জ'],['Tantibazar in Dhaka','ঢাকার তাঁতীবাজার'],['Dhamrai','ধামরাই'],['Pathrail','পাথরাইল']];

/* ---------- twelve months ---------- */
const STRIP=[['#e9b11d','#4a2206'],['#8a4b1c','#ffe3ad'],['#b1121b','#fff1d6'],['#e4572e','#2b0f08'],['#f5d04a','#22562b'],['#3f6f2a','#f4efb0'],['#1f6f8b','#dff6ff'],['#0d5a4a','#f8e08a'],['#17265c','#f2a71b'],['#6d1552','#ffd36b'],['#c5b48a','#3a1c12'],['#fbf6ea','#a90f49']];
const pic=$('#yearpic');let now=new Date().getMonth();
$('#months').innerHTML=MONTHS.map((m,i)=>`<button data-i="${i}"><span></span></button>`).join('');$$('#months button').forEach((b,i)=>{b.style.backgroundColor=STRIP[i][0];b.style.backgroundImage=tile(full(i+1),STRIP[i][1])});
pic.innerHTML='<figcaption></figcaption>';
function month(i){now=i;const m=C.months[i],t=BD.t;$$('#months button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  $('#now').innerHTML=`<h3>${esc(MONTHS[i][BD.L])}: ${esc(t(m.l))}</h3><p>${esc(t(m.t))}</p>`;
  let e=pic.querySelector(`[data-m="${i}"]`);if(!e){e=new Image;e.dataset.m=i;e.alt='';e.src=`img/${m.img}.webp`;pic.prepend(e)}
  pic.querySelectorAll('img').forEach(x=>x.classList.toggle('on',x===e));pic.querySelector('figcaption').textContent=t(m.cap)}
$('#months').addEventListener('click',e=>{const b=e.target.closest('button');if(b)month(+b.dataset.i)});
$('#toloom').addEventListener('click',()=>{card=full(now+1);show();tell();$('#signature').scrollIntoView({behavior:calm?'auto':'smooth'});$('#throw').focus({preventScroll:true})});

/* ---------- places: strips of cloth, the chosen one parts them ---------- */
const map=$('#map'),pick=$('#pick');let open=0;
map.setAttribute('viewBox',MAPBOX);
map.innerHTML=MAP.map(m=>`<path d="${m.d}"/>`).join('')+MAP.map((m,i)=>`<text class="lbl" x="${m.c[0]}" y="${m.c[1]+(m.dy||0)}" data-m="${i}"></text>`).join('')+C.places.map((p,i)=>`<g class="pin" data-i="${i}"><circle cx="${p.p[0]}" cy="${p.p[1]}" r="9"/></g>`).join('');
pick.innerHTML=C.places.map((p,i)=>`<li><button data-i="${i}"><img src="img/${p.img}.webp" alt="" loading="lazy"><span></span></button></li>`).join('')+'<li id="card" aria-live="polite"></li>';const box=$('#card');
function place(i){open=i;const p=C.places[i],t=BD.t,b=$$('#pick button');b.forEach((x,j)=>x.setAttribute('aria-pressed',j===i));$$('.pin').forEach(x=>x.classList.toggle('on',+x.dataset.i===i));
  b[i].parentNode.after(box);
  box.innerHTML=`<img src="img/${p.img}.webp" alt=""><h3>${esc(t(p.n))}</h3><p>${esc(t(p.t))}</p>${p.note?`<p class="aside">${esc(t(p.note))}</p>`:''}<dl><dt>${BD.L?'কখন':'When'}</dt><dd>${esc(t(p.w))}</dd><dt>${BD.L?'কীভাবে':'How'}</dt><dd>${esc(t(p.h))}</dd></dl>`}
pick.addEventListener('click',e=>{const b=e.target.closest('button');if(b)place(+b.dataset.i)});
map.addEventListener('click',e=>{const x=e.target.closest('.pin');if(x){place(+x.dataset.i);if(box.getBoundingClientRect().top<0)box.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})}});

/* ---------- the road, the lives, the years ---------- */
const ROAD=[[['Dhaka','ঢাকা'],['Mahakhali for the bus, Kamalapur for the train','বাস মহাখালী থেকে, ট্রেন কমলাপুর থেকে']],[['Mirzapur','মির্জাপুর'],['Kumudini Hospital; Durga Puja in October','কুমুদিনী হাসপাতাল, শরতে দুর্গাপূজা']],[['Natiapara','নাটিয়াপাড়া'],['Turn here for Mohera','এখান থেকে মহেরা']],[['Karatia','করটিয়া'],["Saadat College",'সা\'দত কলেজ']],[['Tangail','টাঙ্গাইল'],['Atia, Pathrail and Porabari are close to town','আতিয়া, পাথরাইল, পোড়াবাড়ি শহরের কাছেই']],[['Rasulpur','রসুলপুর'],['Jamai Mela in April','এপ্রিলে জামাই মেলা']],[['Elenga','এলেঙ্গা'],['The road forks north for Madhupur','এখান থেকে উত্তরে মধুপুরের রাস্তা']],[['Jamuna Bridge','যমুনা সেতু'],['The river, and the end of the district','নদী, আর জেলার শেষ']]];
const A=1855,Z=1985,pc=y=>(y-A)/(Z-A)*100;
$('#scale').innerHTML=[1860,1880,1900,1920,1940,1960,1980].map(y=>`<b data-y="${y}" style="left:${pc(y)}%"></b>`).join('');

BD.say(L=>{
  $$('#pick button').forEach((b,i)=>{b.lastChild.textContent=C.places[i].n[L]});$$('.lbl').forEach(e=>e.textContent=L?MAP[e.dataset.m].b:MAP[e.dataset.m].n);
  map.setAttribute('aria-label',L?'টাঙ্গাইলের বারোটি উপজেলা আর দশটি জায়গার মানচিত্র':'Map of the twelve upazilas of Tangail and ten places');
  $$('#months button').forEach((b,i)=>b.firstChild.textContent=MONTHS[i][L]);
  $$('#menu a').forEach((a,i)=>$$('#length a')[i].setAttribute('aria-label',a.textContent));
  holes.forEach((b,i)=>b.setAttribute('aria-label',L?`সারি ${num((i/12|0)+1)}, ঘর ${num(i%12+1)}`:`Row ${(i/12|0)+1}, square ${i%12+1}`));
  punch.setAttribute('aria-label',L?'ফুটো করার কার্ড':'Punch card');$('#patterns').setAttribute('aria-label',L?'তৈরি নকশা':'Ready patterns');$('#dyes').setAttribute('aria-label',L?'কাপড়ের রং':'Colour of the cloth');cv.setAttribute('aria-label',L?'তাঁতে বোনা কাপড়':'The cloth on the loom');
  $$('#patterns button').forEach((b,i)=>b.setAttribute('aria-label',i?`${MONTHS[i-1][L]}`:L?'প্রথম পাড়':'First border'));
  $$('#dyes span').forEach((e,i)=>e.textContent=DYES[i].n[L]);
  $('#weigh').setAttribute('aria-label',L?'ত্রিশটি দুধের হাঁড়ি, একটি ভরা':'Thirty milk pots, one of them full');$('#field').setAttribute('aria-label',L?'৭৫০টি বোনা আনারস':'750 woven pineapples');
  $('#way').innerHTML=WAY.map(w=>`<span>${esc(w[L])}</span>`).join(' ');
  $$('#round p').forEach((e,i)=>e.textContent=ROUND[i][1][L]);
  $('#thread').innerHTML=ROAD.map(r=>`<li><h3>${esc(r[0][L])}</h3><p>${esc(r[1][L])}</p></li>`).join('');
  $$('#scale b').forEach(e=>e.textContent=num(e.dataset.y));
  $('#names').innerHTML=C.people.map(p=>`<li style="--a:${pc(p.a)}%;--w:${pc(p.z)-pc(p.a)}%"><i></i><h3>${esc(p.n[L])}</h3><p class="span">${esc(p.y[L])}</p><p>${esc(p.t[L])}</p></li>`).join('');
  $('#ledger').innerHTML=C.history.map(h=>`<li><h3>${esc(h[0][L])}</h3> <p>${esc(h[1][L])}</p></li>`).join(' ');
  $('#told').textContent='';tell();haat();place(open);month(now)});
show();redye();BD.start();ride();
document.fonts.ready.then(ride);
})();
