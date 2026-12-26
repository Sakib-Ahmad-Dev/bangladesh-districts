// Natore: everything goes round. BD comes from kit/page.js, KARAI (the pan) from karai.js, MOAT (the palace plan) from moat.js
(()=>{
const{$,$$,esc,num,calm,MONTHS}=BD,C=CONTENT,TAU=Math.PI*2,tr=p=>p[BD.L];

/* the opening pan: one slow stroke when the page opens, then it turns a little with the scroll */
const big=KARAI($('#bigpan'),{t:43,a:-2.75,reach:.7});
if(!calm){let n=0;const go=()=>{big.stir(.011*Math.sin(n/70*Math.PI));big.draw();if(++n<70)requestAnimationFrame(go)};setTimeout(go,500)}

/* the pan you stir. One turn is five minutes; right between 40 and 45 */
const cv=$('#pan'),K=KARAI(cv,{t:0,a:.6}),PER=5/TAU;let on=0,done=0,last=null,run=0;
const arc=(r,a,b)=>{const p=m=>{const g=m/60*TAU-TAU/4;return`${500+Math.cos(g)*r} ${500+Math.sin(g)*r}`};return`M${p(a)}A${r} ${r} 0 ${b-a>30?1:0} 1 ${p(b)}`};
$('#clock').innerHTML=`<path d="${arc(484,0,59.99)}" class="track"/><path d="${arc(484,40,45)}" class="right"/><path id="gone" class="gone"/>`+[0,10,20,30,40,45,50].map(m=>{const g=m/60*TAU-TAU/4;return`<circle cx="${500+Math.cos(g)*484}" cy="${500+Math.sin(g)*484}" r="6"/>`}).join('');
const WORD={
 off:["The fire is out. The chhana is white and wet.","চুলা নেভানো। ছানা এখনো সাদা আর ভেজা।"],
 wet:["Keep going round. It must be stirred without a break.","ঘোরাতে থাকুন। একটানা নাড়তে হয়।"],
 mid:["The water is going. It comes together, then breaks into grains.","পানি টানছে। ছানা জমাট বেঁধে আবার দানা দানা হচ্ছে।"],
 now:["Now! Take it off.","এখনই! নামিয়ে ফেলুন।"],
 late:["Too long. It is turning brown.","দেরি হয়ে গেল। রং ধরে যাচ্ছে।"],
 raw:["Taken off too early. This one really is raw.","আগেই নামিয়ে ফেলেছেন। এটা সত্যিই কাঁচা রয়ে গেল।"],
 good:["That is kanchagolla. Not raw, not a ball.","এই তো কাঁচাগোল্লা। কাঁচাও নয়, গোল্লাও নয়।"],
 burnt:["Overdone. The next pan will be better.","পাক চড়ে গেছে। পরের কড়াই ভালো হবে।"]};
const stage=()=>done?(K.t<39.5?'raw':K.t<=45.5?'good':'burnt'):!on?'off':K.t<18?'wet':K.t<39.5?'mid':K.t<=45.5?'now':'late';
function show(){const s=stage();$('#mins').textContent=num(Math.round(K.t));$('#gone').setAttribute('d',K.t>.1?arc(484,0,Math.min(59.9,K.t)):'');if($('#word').dataset.s!==s+BD.L){$('#word').dataset.s=s+BD.L;$('#word').textContent=tr(WORD[s])}
  $('#signature').classList.toggle('lit',!!on);
  $('#fire').textContent=done?tr(['Another pan','আরেক কড়াই']):on?tr(['Take it off','নামিয়ে ফেলুন']):tr(['Light the fire','আগুন দিন']);
  $('#stir').textContent=tr(['Stir half a turn','আধা পাক নাড়ুন']);$('#keep').textContent=tr(['Keep the picture','ছবিটা রাখুন']);$('#stir').hidden=!on;$('#keep').hidden=!done;
  cv.setAttribute('aria-label',tr(['A drawn iron pan of chhana. Drag round it to stir.','আঁকা লোহার কড়াইয়ে ছানা। আঙুল ঘুরিয়ে নাড়ুন।']))}
function turn(d){if(!on)return;K.stir(d);K.t=Math.min(59.9,K.t+Math.abs(d)*PER);K.draw();show()}
const ang=e=>{const b=cv.getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)};
cv.addEventListener('pointerdown',e=>{if(!on)return;last=ang(e);cv.setPointerCapture(e.pointerId);const d=((last-K.a)%TAU+TAU*1.5)%TAU-Math.PI;K.a+=d;K.draw()});
cv.addEventListener('pointermove',e=>{if(last===null)return;const a=ang(e),d=((a-last)%TAU+TAU*1.5)%TAU-Math.PI;last=a;turn(Math.max(-.6,Math.min(.6,d)))});
for(const n of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,()=>last=null);
$('#stir').addEventListener('click',()=>{if(calm){turn(Math.PI);return}run+=30;if(run>30)return;const f=()=>{turn(Math.PI/30);if(--run>0&&on)requestAnimationFrame(f);else run=0};requestAnimationFrame(f)});
$('#fire').addEventListener('click',()=>{if(on){on=0;done=1;run=0}else{on=1;done=0;K.t=0;K.draw()}show()});
$('#keep').addEventListener('click',()=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=1080;c.height=1350;x.fillStyle='#dfe59b';x.fillRect(0,0,1080,1350);x.drawImage(cv,20,30,1040,1040);x.fillStyle='#231a14';x.textAlign='center';
  x.font='800 84px "Baloo Da 2"';x.fillText(tr(['A pan of kanchagolla','এক কড়াই কাঁচাগোল্লা']),540,1160);x.font='600 40px "Baloo Da 2"';x.fillText(tr([`${Math.round(K.t)} minutes on the fire, Natore`,`${num(Math.round(K.t))} মিনিটের পাক, নাটোর`]),540,1230);x.font='400 28px "Noto Sans Bengali"';x.fillText('bangladeshdistricts.pages.dev/natore',540,1296);
  const a=document.createElement('a');a.download='natore-kanchagolla.png';a.href=c.toDataURL('image/png');a.click()});

/* the palace plan, and the years on the bank between its moats */
const BANK='M618 462L578 676L548 690L330 632L112 556L132 470L196 158L236 56L276 38L480 90L690 148L706 196L664 330Z';
$('#moat').innerHTML=`<path class="land" d="${MOAT.land}"/>${MOAT.water.map(d=>`<path class="wet" d="${d}"/>`).join('')}${MOAT.build.map(d=>`<path class="roof" d="${d}"/>`).join('')}<path id="bank" d="${BANK}"/><text id="elder" x="452" y="318"></text><text id="younger" x="222" y="404"></text><g id="stops"></g><circle id="me" r="15"/>`;
const bank=$('#bank'),LEN=bank.getTotalLength(),spot=i=>bank.getPointAtLength((i+.35)/C.history.length*LEN);let yr=0,at=spot(0),aim=.1/C.history.length,pos=aim;
$('#stops').innerHTML=C.history.map((_,i)=>{const p=spot(i);return`<g data-i="${i}" transform="translate(${p.x} ${p.y})"><rect x="-41" y="-21" width="82" height="42" rx="21"/><text y="11"></text></g>`}).join('');
const me=()=>{const p=bank.getPointAtLength(pos*LEN);$('#me').setAttribute('cx',p.x);$('#me').setAttribute('cy',p.y)};me();
function walk(i){yr=i;aim=(i+.1)/C.history.length;$$('#stops g,#ledger li').forEach(e=>e.classList.toggle('on',+e.dataset.i===i));if(calm){pos=aim;me();return}const f=()=>{pos+=(aim-pos)*.12;if(Math.abs(aim-pos)<.0008)pos=aim;me();if(pos!==aim&&yr===i)requestAnimationFrame(f)};f()}
$('#stops').addEventListener('click',e=>{const g=e.target.closest('g[data-i]');if(g)$(`#ledger li[data-i="${g.dataset.i}"]`).scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})});

/* places: the map in the pan, with rings of true kilometres round the town */
const TOWN=[24.4142,88.988],KM=PROJ[3]/110.77,tx=(TOWN[1]-PROJ[0])*PROJ[2],ty=(PROJ[1]-TOWN[0])*PROJ[3],map=$('#map'),card=$('#card');let open=0;
const km=p=>Math.max(1,Math.round(Math.hypot((p.ll[0]-TOWN[0])*110.77,(p.ll[1]-TOWN[1])*101.37)));
C.places.sort((a,b)=>km(a)-km(b));
map.setAttribute('viewBox',`${tx-440} ${ty-440} 880 880`);
map.innerHTML=`<g class="upa">${MAP.map(m=>`<path d="${m.d}"/>`).join('')}</g>`+[10,20,30].map(k=>`<circle class="dist" cx="${tx}" cy="${ty}" r="${k*KM}"/><text class="kmt" x="${tx-k*KM*.966}" y="${ty+k*KM*.259+6}" data-k="${k}"></text>`).join('')+MAP.map((m,i)=>`<text class="lbl" x="${m.c[0]}" y="${m.c[1]+(m.dy||0)}" data-m="${i}"></text>`).join('')+`<path id="spoke"/><circle class="town" cx="${tx}" cy="${ty}" r="7"/>`+C.places.map((p,i)=>`<g class="pin" data-i="${i}"><circle cx="${p.p[0]}" cy="${p.p[1]}" r="15"/></g>`).join('');
$('#pick').innerHTML=C.places.map((p,i)=>`<li><button data-i="${i}"><b></b><span></span></button></li>`).join('');
function place(i){open=i;const p=C.places[i];
  $$('#pick button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$$('.pin').forEach(g=>g.classList.toggle('on',+g.dataset.i===i));$('#spoke').setAttribute('d',`M${tx} ${ty}L${p.p[0]} ${p.p[1]}`);
  card.innerHTML=`<img src="img/${p.img}.webp" alt="" style="object-position:${p.pos}"><div><h3>${esc(tr(p.n))}</h3><p>${esc(tr(p.t))}</p><dl><dt>${tr(['When','কখন'])}</dt><dd>${esc(tr(p.w))}</dd><dt>${tr(['How','যেভাবে'])}</dt><dd>${esc(tr(p.h))}</dd></dl>${p.note?`<p class="small">${esc(tr(p.note))}</p>`:''}</div>`}
$('#pick').addEventListener('click',e=>{const b=e.target.closest('button');if(b)place(+b.dataset.i)});
map.addEventListener('click',e=>{const g=e.target.closest('.pin');if(g)place(+g.dataset.i)});

/* the wheel of the year. Bands run from month a to month b, counted from the start of January */
const BANDS=[['wa',6,9.7,312,["Water in Chalan Beel","চলনবিলে পানি"]],['ca',10.33,13.8,312,["Sugar mill at work","চিনিকলে মাড়াই"]],['bo',3.65,4.9,312,["Boro harvest","বোরো কাটা"]],['fr',4.28,7.6,344,["Lychee, then mango","লিচু, তারপর আম"]],['sh',9,14,344,["Fish drying","শুঁটকির মাচা"]]];
const sweep=(r,a,b)=>{const p=m=>{const g=(m-.5)/12*TAU;return`${500+Math.cos(g)*r} ${500+Math.sin(g)*r}`};return`M${p(a)}A${r} ${r} 0 ${b-a>6?1:0} 1 ${p(b)}`};
$('#bands').innerHTML='<circle cx="500" cy="500" r="498" class="tyre"/>'+Array.from({length:12},(_,i)=>{const g=(i+.5)/12*TAU;return`<path class="cut" d="M${500+Math.cos(g)*296} ${500+Math.sin(g)*296}L${500+Math.cos(g)*498} ${500+Math.sin(g)*498}"/>`}).join('')+BANDS.map(b=>`<path class="${b[0]}" d="${sweep(b[3],b[1],b[2])}"/>`).join('');
const pic=$('#yearpic'),wheel=$('#ring');let now=new Date().getMonth(),rot=null;
$('#months').innerHTML=MONTHS.map((m,i)=>{const g=i/12*TAU;return`<button data-i="${i}" style="left:${50+Math.cos(g)*42.6}%;top:${50+Math.sin(g)*42.6}%"></button>`}).join('');
function month(i){const narrow=innerWidth<=900,want=(narrow?90:0)-i*30;rot=rot===null?want:want+Math.round((rot-want)/360)*360;now=i;const m=C.months[i];wheel.style.setProperty('--r',rot+'deg');
  $$('#months button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  $('#now').innerHTML=`<h3><small>${esc(tr(MONTHS[i]))}</small> ${esc(tr(m.l))}</h3><p>${esc(tr(m.t))}</p><p class="small">${tr(['Picture','ছবি'])}: ${esc(tr(m.cap))}</p>`;
  let g=pic.querySelector(`[data-m="${i}"]`);if(!g){g=new Image;g.dataset.m=i;g.alt='';g.style.objectPosition=m.pos;g.src=`img/${m.img}.webp`;pic.append(g)}
  pic.querySelectorAll('img').forEach(x=>x.classList.toggle('on',x===g))}
$('#months').addEventListener('click',e=>{const b=e.target.closest('button');if(b)month(+b.dataset.i)});
let wide=innerWidth>900;addEventListener('resize',()=>{if(wide!==innerWidth>900){wide=!wide;month(now)}});

BD.say(L=>{
  $$('.lbl').forEach(e=>e.textContent=tr([MAP[e.dataset.m].n,MAP[e.dataset.m].b]));$$('.kmt').forEach(e=>e.textContent=num(e.dataset.k)+tr([' km',' কিমি']));map.setAttribute('aria-label',tr(['Map of Natore district','নাটোর জেলার মানচিত্র']));
  $$('#pick button').forEach((b,i)=>{b.children[0].textContent=num(km(C.places[i]))+tr([' km',' কিমি']);b.children[1].textContent=tr(C.places[i].n)});
  $$('#months button').forEach((b,i)=>{b.textContent=L?MONTHS[i][1]:MONTHS[i][0].slice(0,3);b.setAttribute('aria-label',tr(MONTHS[i]))});
  $('#keys').innerHTML=BANDS.map(b=>`<li class="${b[0]}">${esc(tr(b[4]))}</li>`).join('');
  $('#names').innerHTML=C.people.map(p=>`<li${p.never?' class="never"':''}><h3>${esc(tr(p.n))}</h3><p class="yrs">${esc(tr(p.y))}</p><p>${esc(tr(p.t))}</p></li>`).join('');
  $('#ledger').innerHTML=C.history.map((h,i)=>`<li data-i="${i}"><h3>${esc(tr(h[0]))}</h3><p>${esc(tr(h[1]))}</p></li>`).join('');
  $$('#stops text').forEach((e,i)=>e.textContent=tr(C.history[i][0]));$('#elder').textContent=tr(['Elder branch','বড় তরফ']);$('#younger').textContent=tr(['Younger','ছোট তরফ']);$('#moat').setAttribute('aria-label',tr(['Plan of the Rajbari with its two moats','দুই পরিখাসহ রাজবাড়ির নকশা']));
  show();place(open);month(now);walk(yr)});
BD.start();

/* scrolling: the paddle in the corner points to the chapter, the walker moves along the bank, the opening pan turns */
const stops=$$('[data-stop]'),hand=$('#hand');let tick=0;
function scroll(){tick=0;const h=innerHeight;let k=0;stops.forEach((s,i)=>{if(s.getBoundingClientRect().top<h*.5)k=i});hand.style.transform=`rotate(${k*40-90}deg)`;$$('#menu a').forEach((a,i)=>a.toggleAttribute('aria-current',i===k-1));
  if(!calm&&scrollY<h*1.3)$('#bigpan').style.setProperty('--turn',scrollY*.03+'deg');
  const li=$$('#ledger li');let y=0;li.forEach((e,i)=>{if(e.getBoundingClientRect().top<h*(innerWidth>900?.62:.8))y=i});if(y!==yr)walk(y)}
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(scroll)},{passive:true});scroll();
})();
