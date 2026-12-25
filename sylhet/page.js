// What only this page does: the name writer, the flood, the clocks, the index of places and the rain.
(()=>{
const{$,$$,esc,num,calm,MONTHS}=BD,C=CONTENT,name=$('#name'),out=$('#nagri');

/* the name writer */
let mine=false;                                           // stays on the sample name until the visitor types
const fit=()=>{const s=NAGRI(name.value.trim());out.textContent=s.replace(/\s+/g,'\n')||'\u00a0';out.style.setProperty('--k',1);const r=out.scrollWidth/out.clientWidth;if(r>1)out.style.setProperty('--k',(.98/r).toFixed(3))};
name.addEventListener('input',()=>{mine=true;fit()});
addEventListener('resize',fit);document.fonts.ready.then(fit);
const put=c=>{const a=mine?name.value:'';mine=true;name.value=(c==='<'?[...a].slice(0,-1).join(''):a+c).slice(0,24);fit()};
const V='আইউএও',K='কখগঘচছজঝটঠডঢতথদধনপফবভমরলড়সহ'.match(/[\u0980-\u09ff]\u09bc?/g),S=['া','ি','ু','ে','ো'];
$('#board').innerHTML=[...V].map(c=>[c,'v']).concat(K.map(c=>[c,'']),S.map(c=>[c,'s'])).map(([c,k])=>`<button class="${k}" data-c="${c}"><span class="ng" lang="syl">${k==='s'?'\u25cc':''}${NAGRI(c)}</span><span lang="bn">${k==='s'?'\u25cc':''}${c}</span></button>`).join('')+'<button class="s" data-c="&lt;"><span class="ng" lang="zxx" aria-hidden="true">⌫</span><span id="back"></span></button>';
$('#board').addEventListener('click',e=>{const b=e.target.closest('button');if(b)put(b.dataset.c)});
$('#wipe').addEventListener('click',()=>{mine=true;name.value='';fit();name.focus()});
$('#save').addEventListener('click',async()=>{
  const s=NAGRI(name.value.trim());if(!s)return name.focus();
  const c=document.createElement('canvas');c.width=c.height=1080;const x=c.getContext('2d'),mid=(t,f,z,y,w)=>{x.font=f.replace('Z',z);const m=x.measureText(t).width;if(m>w)x.font=f.replace('Z',z*w/m);x.fillText(t,540,y)};
  await Promise.all([document.fonts.load("200px 'Noto Sans Syloti Nagri'",s),document.fonts.load("800 60px 'Noto Serif Bengali'",name.value)]);
  x.fillStyle='#ee7038';x.fillRect(0,0,1080,1080);x.fillStyle='#12261a';x.fillRect(0,940,1080,140);x.textAlign='center';
  const W=s.split(/\s+/),F="Zpx 'Noto Sans Syloti Nagri'";x.font=F.replace('Z',100);const z=Math.min(380,W.length>1?640/W.length/1.25:380,94000/Math.max(...W.map(w=>x.measureText(w).width)));   // one word to a line, all the same size
  W.forEach((w,i)=>mid(w,F,z,420+z*.3+(i-(W.length-1)/2)*z*1.25,2000));mid(name.value.trim(),"800 Zpx 'Noto Serif Bengali',serif",60,870,900);
  x.fillStyle='#fff';mid(BD.L?'সিলেটি নাগরী হরফে  ·  bangladeshdistricts.pages.dev/sylhet':'In Sylheti Nagri  ·  bangladeshdistricts.pages.dev/sylhet',"500 Zpx 'Hind Siliguri',sans-serif",32,1022,980);
  c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='nagri-name.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)})});

/* the flood */
$('#level').addEventListener('input',e=>$('#flood').style.setProperty('--lv',e.target.value+'%'));

/* hatkora: ten segments of the cut half */
$('#wedges').innerHTML=Array.from({length:10},(_,i)=>{const p=(r,a)=>`${(392+r*Math.cos(a)).toFixed(1)} ${(290+r*Math.sin(a)).toFixed(1)}`,a=i*Math.PI/5;return`<path d="M${p(10,a+.31)}L${p(70,a+.05)}A72 72 0 0 1 ${p(70,a+.58)}Z"/>`}).join('');

/* the clocks */
const at=z=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:z,hour:'numeric',minute:'numeric',second:'numeric',hour12:false}).formatToParts(new Date()),g=k=>+p.find(x=>x.type===k).value;return[g('hour')%24,g('minute'),g('second')]};
const hm=([h,m])=>num(`${h%12||12}:${String(m).padStart(2,'0')}`);
const part=h=>BD.L?(h<4?'রাত':h<6?'ভোর':h<12?'সকাল':h<15?'দুপুর':h<18?'বিকেল':h<20?'সন্ধ্যা':'রাত'):(h<4||h>=21?'night':h<7?'early morning':h<12?'morning':h<17?'afternoon':'evening');
const said=t=>BD.L?`${part(t[0])} ${hm(t)}`:`${hm(t)} ${t[0]<12?'am':'pm'}`;
function tick(){
  const a=at('Asia/Dhaka'),b=at('Europe/London'),[h,m,s]=a,day=z=>new Intl.DateTimeFormat(BD.L?'bn-BD':'en-GB',{timeZone:z,weekday:'long'}).format(new Date());
  $('#hh').setAttribute('transform',`rotate(${h*30+m/2})`);$('#mh').setAttribute('transform',`rotate(${m*6})`);$('#sh').setAttribute('transform',`rotate(${s*6})`);
  $('#syltime').textContent=said(a);
  [[a,'#t1','#d1','.here','Asia/Dhaka'],[b,'#t2','#d2','.there','Europe/London']].forEach(([t,x,d,k,z])=>{$(x).textContent=hm(t);$(d).textContent=`${day(z)}, ${part(t[0])}`;$(k).classList.toggle('night',t[0]<6||t[0]>=18)})}
setInterval(tick,1000);

/* places: one card that moves under the open name */
const map=$('#map'),card=document.createElement('div');card.id='card';let open=0;
map.setAttribute('viewBox',MAPBOX);
map.innerHTML=MAP.map(m=>`<path d="${m.d}"/>`).join('')+MAP.map((m,i)=>`<text class="lbl" x="${m.c[0]}" y="${m.c[1]+(m.dy||0)}" data-m="${i}"></text>`).join('')+C.places.map((p,i)=>`<g class="pin" data-i="${i}"><circle cx="${p.p[0]}" cy="${p.p[1]}" r="9"/><circle class="hit" cx="${p.p[0]}" cy="${p.p[1]}" r="30"/><text></text></g>`).join('');
function show(i,again){
  open=!again&&open===i&&card.isConnected?-1:i;
  $$('#pick button').forEach((b,j)=>b.setAttribute('aria-expanded',j===open));$$('.pin').forEach(g=>{const j=+g.dataset.i;g.classList.toggle('on',j===open);g.querySelector('text').textContent=''});
  if(open<0)return card.remove();
  const p=C.places[open],t=BD.t,g=$(`.pin[data-i="${open}"]`),x=g.querySelector('text'),right=p.p[0]<460;
  x.textContent=t(p.n);x.setAttribute('x',p.p[0]+(right?24:-24));x.setAttribute('y',p.p[1]+9);x.setAttribute('text-anchor',right?'start':'end');g.parentNode.append(g);
  card.innerHTML=`<h3>${esc(t(p.n))}</h3><img src="img/${p.img}.webp" alt=""><p>${esc(t(p.t))}</p>${p.note?`<p class="fine">${esc(t(p.note))}</p>`:''}<dl><dt>${BD.L?'কখন':'When'}</dt><dd>${esc(t(p.w))}</dd><dt>${BD.L?'যেভাবে':'How'}</dt><dd>${esc(t(p.h))}</dd></dl>`;
  $$('#pick li')[open].append(card)}
$('#pick').innerHTML=C.places.map((p,i)=>`<li><button data-i="${i}" aria-expanded="false"><span></span><b></b></button></li>`).join('');
$('#pick').addEventListener('click',e=>{const b=e.target.closest('button');if(b){const y=b.getBoundingClientRect().top;show(+b.dataset.i);scrollBy({top:b.getBoundingClientRect().top-y,behavior:'instant'})}});   // the name stays under the finger when a card above it closes
map.addEventListener('click',e=>{const g=e.target.closest('.pin');if(g){show(+g.dataset.i,true);$$('#pick button')[open].scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})}});

/* the rain */
const months=$('#months'),pic=$('#yearpic');let now=new Date().getMonth();
months.innerHTML=C.months.map((m,i)=>`<button data-i="${i}" style="--mm:${(m.mm/795).toFixed(3)}"><i></i><span></span><small></small></button>`).join('');
pic.innerHTML='<figcaption></figcaption>';
function month(i){now=i;const m=C.months[i],t=BD.t;
  $$('#months button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  $('#now').innerHTML=`<h3>${esc(MONTHS[i][BD.L])}: ${esc(t(m.l))}</h3><p class="mm">${BD.L?`${num(m.mm)} মিলিমিটার, ${num(m.d)} দিন বৃষ্টি`:`${m.mm} mm of rain on ${m.d} day${m.d>1?'s':''}`}</p><p>${esc(t(m.t))}</p>`;
  let g=pic.querySelector(`[data-m="${i}"]`);if(!g){g=new Image;g.dataset.m=i;g.alt='';g.src=`img/${m.img}.webp`;pic.prepend(g)}
  pic.querySelectorAll('img').forEach(x=>x.classList.toggle('on',x===g));pic.querySelector('figcaption').textContent=t(m.cap)}
months.addEventListener('click',e=>{const b=e.target.closest('button');if(b)month(+b.dataset.i)});

/* the letter on the contents tab follows the page */
const tabs=$$('[data-tab]');let due=0;
const mark=()=>{due=0;let l=tabs[0];for(const t of tabs)if(t.getBoundingClientRect().top<innerHeight*.45)l=t;$('#tab').textContent=l.dataset.tab};
addEventListener('scroll',()=>{if(!due)due=requestAnimationFrame(mark)},{passive:true});mark();

BD.say(L=>{
  if(!mine)name.value=L?'সুরমা':'Surma';fit();$('#back').textContent=L?'মুছুন':'Delete';
  $('#ticks').innerHTML=Array.from({length:12},(_,i)=>{const a=(i+1)*Math.PI/6;return`<text x="${(Math.sin(a)*82).toFixed(1)}" y="${(-Math.cos(a)*82+7).toFixed(1)}">${num(i+1)}</text><line x1="0" x2="0" y1="-100" y2="-95" transform="rotate(${i*30})"/>`}).join('');
  $('#dial').setAttribute('aria-label',L?'সিলেটের এখনকার সময় দেখানো ঘড়ি':'A clock showing the time in Sylhet now');$('.hatkora svg').setAttribute('aria-label',L?'হাতকরা, আস্ত আর কাটা':'Hatkora, whole and cut');map.setAttribute('aria-label',L?'সিলেট জেলার মানচিত্র':'Map of Sylhet district');
  tick();
  $$('#pick button').forEach((b,i)=>{b.children[0].textContent=num(i+1);b.children[1].textContent=C.places[i].n[L]});
  $$('.lbl').forEach(e=>e.textContent=L?MAP[e.dataset.m].b:MAP[e.dataset.m].n);
  if(open>=0)show(open,true);
  $$('#months button').forEach((b,i)=>{b.children[1].textContent=L?['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'][i]:MONTHS[i][0].slice(0,3);b.children[2].textContent=num(C.months[i].mm)+(L?' মিমি':' mm');b.setAttribute('aria-label',MONTHS[i][L])});
  month(now);
  $('#names').innerHTML=C.people.map(p=>`<li><p class="ng" lang="syl" aria-hidden="true">${p.s}</p><div><h3>${esc(p.n[L])}</h3><p class="yr">${esc(p.y[L])}</p><p>${esc(p.t[L])}</p></div></li>`).join('');
  $('#ledger').innerHTML=C.history.map(h=>`<li><h3>${esc(h[0][L])}</h3><p>${esc(h[1][L])}</p></li>`).join('')});
BD.start();
})();
