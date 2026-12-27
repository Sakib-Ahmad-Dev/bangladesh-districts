// Places north to south, the year as twelve squares of one field, people, tide lines, and the channel that fills. BD comes from kit/page.js.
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

/* the year: each square is the same ground, with that month's rain standing in it */
$('#months').innerHTML=C.months.map((m,i)=>`<button data-i="${i}" style="--rain:${(m.r/987).toFixed(3)}"${m.s?' class="salty"':''}><i aria-hidden="true"></i><b></b><small></small></button>`).join('');
pic.innerHTML='<figcaption></figcaption>';
function month(i){now=i;const m=C.months[i],t=BD.t;
  $$('#months button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  $('#now').innerHTML=`<h3>${esc(MONTHS[i][BD.L])}: ${esc(t(m.l))}</h3><p>${esc(t(m.t))}</p><p class="mm">${BD.L?`বৃষ্টি ${num(m.r)} মিমি`:`${m.r} mm of rain`}</p>`;
  let g=pic.querySelector(`[data-m="${i}"]`);if(!g){g=new Image;g.dataset.m=i;g.src=`img/${m.img}.webp`;pic.prepend(g)}
  g.alt=t(m.cap);
  pic.querySelectorAll('img').forEach(x=>x.classList.toggle('on',x===g));pic.querySelector('figcaption').textContent=t(m.cap)}
$('#months').addEventListener('click',e=>{const b=e.target.closest('button');if(b)month(+b.dataset.i)});

/* the channel fills as the sea water travels down the page */
const flow=$('.flow');let waiting=0;
function fill(){waiting=0;const end=document.documentElement.scrollHeight-innerHeight;flow.style.setProperty('--f',end>0?(scrollY/end).toFixed(3):0);
  const at=[...$$('#menu a')].filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.5).pop();
  $$('#menu a').forEach(a=>a===at?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))}
addEventListener('scroll',()=>{if(!waiting)waiting=requestAnimationFrame(fill)},{passive:true});addEventListener('resize',fill);

BD.say(L=>{
  $$('#pick span').forEach((b,i)=>b.textContent=C.places[i].n[L]);$$('.lbl').forEach(e=>e.textContent=L?MAP[e.dataset.m].b:MAP[e.dataset.m].n);
  $$('#months button').forEach((b,i)=>{b.querySelector('b').textContent=MONTHS[i][L];b.querySelector('small').textContent=L?`${num(C.months[i].r)} মিমি`:`${C.months[i].r} mm`});
  $('#names').innerHTML=C.people.map(p=>`<li><h3>${esc(p.n[L])}</h3><p class="yr">${esc(p.y[L])}</p><p>${esc(p.t[L])}</p></li>`).join('');
  $('#ledger').innerHTML=C.history.map(h=>`<li><h3>${esc(h[0][L])}</h3><p>${esc(h[1][L])}</p></li>`).join('');
  place(open);month(now);fill()});
BD.start();
})();
