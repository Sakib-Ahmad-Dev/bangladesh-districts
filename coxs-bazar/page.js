// The shore to swipe, the tide, places north to south, the year as twelve swells, people, dates and the footprints. BD comes from kit/page.js.
(()=>{
const{$,$$,esc,num,MONTHS}=BD,C=CONTENT,map=$('#map'),card=$('#card'),pic=$('#yearpic');let open=4,now=new Date().getMonth();

/* places */
map.setAttribute('viewBox',MAPBOX);
map.innerHTML=MAP.map(m=>`<path d="${m.d}"/>`).join('')+MAP.map((m,i)=>`<text class="lbl" x="${m.c[0]+(m.dx||0)}" y="${m.c[1]+(m.dy||0)}" data-m="${i}"></text>`).join('')+C.places.map((p,i)=>`<g class="pin" data-i="${i}"><circle cx="${p.p[0]}" cy="${p.p[1]}" r="9"/></g>`).join('');
$('#pick').innerHTML=C.places.map((p,i)=>`<li><button data-i="${i}"><img src="img/${p.img}.webp" alt="" loading="lazy"><span></span></button></li>`).join('');
function place(i){open=i;const p=C.places[i],t=BD.t;
  $$('#pick button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$$('.pin').forEach(g=>g.classList.toggle('on',+g.dataset.i===i));
  const on=$(`.pin[data-i="${i}"]`);map.append(on);
  card.innerHTML=`<img src="img/${p.img}.webp" alt="${esc(t(p.n))}"><h3>${esc(t(p.n))}</h3><p>${esc(t(p.t))}</p><dl><dt>${BD.L?'কখন':'When'}</dt><dd>${esc(t(p.w))}</dd><dt>${BD.L?'যেভাবে':'How'}</dt><dd>${esc(t(p.h))}</dd></dl>`}
$('#pick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;place(+b.dataset.i);
  if(innerWidth<900&&card.getBoundingClientRect().top>innerHeight*.6)card.scrollIntoView({block:'nearest',behavior:BD.calm?'auto':'smooth'})});
map.addEventListener('click',e=>{const g=e.target.closest('.pin');if(g)place(+g.dataset.i)});

/* the shore: a strip to swipe, with how far from town where a source says */
const walk=$('#walk'),life=$('#life');let at=0,low=0;
walk.innerHTML=WALK.map(w=>`<li><img src="img/${w.img}.webp" alt="" loading="lazy"><div><h3></h3><p></p></div></li>`).join('');
life.innerHTML=LIFE.map(w=>`<li><img src="img/${w.img}.webp" alt="" loading="lazy"><h4></h4><p></p></li>`).join('');
function where(){const w=WALK[at],L=BD.L;$('#km').textContent=w.km===null?w.n[L]:w.km===0?(L?`${w.n[L]}: শহরেই`:`${w.n[L]}: in town`):(L?`${w.n[L]}: শহর থেকে প্রায় ${num(w.km)} কিমি`:`${w.n[L]}: about ${w.km} km from town`);$('#back').disabled=!at;$('#on').disabled=at===WALK.length-1}
const left=i=>walk.children[i].offsetLeft-walk.children[0].offsetLeft;
const go=i=>{at=Math.max(0,Math.min(WALK.length-1,i));walk.scrollTo({left:left(at),behavior:BD.calm?'auto':'smooth'});where()};
$('#back').addEventListener('click',()=>go(at-1));$('#on').addEventListener('click',()=>go(at+1));
let settle;walk.addEventListener('scroll',()=>{clearTimeout(settle);settle=setTimeout(()=>{const x=walk.scrollLeft,end=walk.scrollWidth-walk.clientWidth;
  at=x>=end-4?WALK.length-1:WALK.map((_,i)=>Math.abs(left(i)-x)).reduce((b,d,i,a)=>d<a[b]?i:b,0);where()},90)},{passive:true});

/* the tide: 200 m of sand at high water, 400 m at low */
function tide(){const L=BD.L;$('#beach').classList.toggle('low',!!low);$$('[data-tide]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tide===low));
  $('#width').textContent=L?`বালু প্রায় ${num(low?400:200)} মিটার`:`About ${low?400:200} m of sand`;
  $('#tidetext').textContent=low?(L?'ভাটায় সাগর সরে যায়, বালু চওড়া হয়। তবে তখনই চোরাবালি দেখা দেয়, তাই সাবধানে হাঁটুন।':'At low tide the sea draws back and the sand widens. That is also when quicksand appears, so walk with care.'):(L?'জোয়ারে পানি উঠে আসে, লাবণীতে বালু থাকে ভাটার অর্ধেক।':'At high tide the water comes up, leaving half as much sand at Laboni.')}
$$('[data-tide]').forEach(b=>b.addEventListener('click',()=>{low=+b.dataset.tide;tide()}));

/* the year: twelve swells, as high as that month's rain */
$('#months').innerHTML=C.months.map((m,i)=>`<button data-i="${i}" style="--rain:${(m.r/987).toFixed(3)}"><i aria-hidden="true"></i><b></b><small></small></button>`).join('');
pic.innerHTML='<figcaption></figcaption>';
function month(i){now=i;const m=C.months[i],t=BD.t;
  $$('#months button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  $('#now').innerHTML=`<h3>${esc(MONTHS[i][BD.L])}: ${esc(t(m.l))}</h3><p>${esc(t(m.t))}</p><p class="mm">${BD.L?`বৃষ্টি ${num(m.r)} মিমি`:`${m.r} mm of rain`}</p>`;
  let g=pic.querySelector(`[data-m="${i}"]`);if(!g){g=new Image;g.dataset.m=i;g.src=`img/${m.img}.webp`;pic.prepend(g)}
  g.alt=t(m.cap);
  pic.querySelectorAll('img').forEach(x=>x.classList.toggle('on',x===g));pic.querySelector('figcaption').textContent=t(m.cap)}
$('#months').addEventListener('click',e=>{const b=e.target.closest('button');if(b)month(+b.dataset.i)});

/* footprints: the part being read is marked, and those behind it stay walked */
let waiting=0;
function prints(){waiting=0;const links=$$('#menu a'),at=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.5).length-1;
  links.forEach((a,i)=>{i===at?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current');a.classList.toggle('walked',i<at)})}
addEventListener('scroll',()=>{if(!waiting)waiting=requestAnimationFrame(prints)},{passive:true});

BD.say(L=>{
  [...walk.children].forEach((li,i)=>{li.querySelector('h3').textContent=WALK[i].n[L];li.querySelector('p').textContent=WALK[i].t[L]});
  [...life.children].forEach((li,i)=>{li.querySelector('h4').textContent=LIFE[i].n[L];li.querySelector('p').textContent=LIFE[i].t[L]});where();tide();
  $$('#pick span').forEach((b,i)=>b.textContent=C.places[i].n[L]);$$('.lbl').forEach(e=>e.textContent=L?MAP[e.dataset.m].b:MAP[e.dataset.m].n);
  $$('#months button').forEach((b,i)=>{b.querySelector('b').textContent=MONTHS[i][L];b.querySelector('small').textContent=L?`${num(C.months[i].r)} মিমি`:`${C.months[i].r} mm`});
  $('#names').innerHTML=C.people.map(p=>`<li><h3>${esc(p.n[L])}</h3><p class="yr">${esc(p.y[L])}</p><p>${esc(p.t[L])}</p></li>`).join('');
  $('#ledger').innerHTML=C.history.map(h=>`<li><h3>${esc(h[0][L])}</h3><p>${esc(h[1][L])}</p></li>`).join('');
  place(open);month(now);prints()});
BD.start();
})();
