// The working parts, without a look. Rewrite the markup of each to suit the form. BD comes from kit/page.js.
// check.js relies on: #pick button[data-i], #card h3 and img, .pin.on circle, #months [data-i], #now, #yearpic img.on[data-m].
(()=>{
const{$,$$,esc,num,MONTHS}=BD,C=CONTENT,map=$('#map'),card=$('#card'),pic=$('#yearpic');let open=0,now=new Date().getMonth();

/* TODO the signature part: something to do, not only to read */

/* places */
map.setAttribute('viewBox',MAPBOX);
map.innerHTML=MAP.map(m=>`<path d="${m.d}"/>`).join('')+MAP.map((m,i)=>`<text class="lbl" x="${m.c[0]}" y="${m.c[1]+(m.dy||0)}" data-m="${i}"></text>`).join('')+C.places.map((p,i)=>`<g class="pin" data-i="${i}"><circle cx="${p.p[0]}" cy="${p.p[1]}" r="9"/></g>`).join('');
$('#pick').innerHTML=C.places.map((p,i)=>`<li><button data-i="${i}"></button></li>`).join('');
function place(i){open=i;const p=C.places[i],t=BD.t;
  $$('#pick button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$$('.pin').forEach(g=>g.classList.toggle('on',+g.dataset.i===i));
  card.innerHTML=`<h3>${esc(t(p.n))}</h3><img src="img/${p.img}.webp" alt=""><p>${esc(t(p.t))}</p>${p.note?`<p>${esc(t(p.note))}</p>`:''}<dl><dt>${BD.L?'কখন':'When'}</dt><dd>${esc(t(p.w))}</dd><dt>${BD.L?'যেভাবে':'How'}</dt><dd>${esc(t(p.h))}</dd></dl>`}
$('#pick').addEventListener('click',e=>{const b=e.target.closest('button');if(b)place(+b.dataset.i)});
map.addEventListener('click',e=>{const g=e.target.closest('.pin');if(g)place(+g.dataset.i)});

/* the year */
$('#months').innerHTML=MONTHS.map((m,i)=>`<button data-i="${i}"></button>`).join('');pic.innerHTML='<figcaption></figcaption>';
function month(i){now=i;const m=C.months[i],t=BD.t;
  $$('#months button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  $('#now').innerHTML=`<h3>${esc(MONTHS[i][BD.L])}: ${esc(t(m.l))}</h3><p>${esc(t(m.t))}</p>`;
  let g=pic.querySelector(`[data-m="${i}"]`);if(!g){g=new Image;g.dataset.m=i;g.alt='';g.src=`img/${m.img}.webp`;pic.prepend(g)}
  pic.querySelectorAll('img').forEach(x=>x.classList.toggle('on',x===g));pic.querySelector('figcaption').textContent=t(m.cap)}
$('#months').addEventListener('click',e=>{const b=e.target.closest('button');if(b)month(+b.dataset.i)});

BD.say(L=>{   // runs at the start and whenever the language changes
  $$('#pick button').forEach((b,i)=>b.textContent=C.places[i].n[L]);$$('.lbl').forEach(e=>e.textContent=L?MAP[e.dataset.m].b:MAP[e.dataset.m].n);
  $$('#months button').forEach((b,i)=>b.textContent=MONTHS[i][L]);
  $('#names').innerHTML=C.people.map(p=>`<li><h3>${esc(p.n[L])}</h3><p>${esc(p.y[L])}</p><p>${esc(p.t[L])}</p></li>`).join('');
  $('#ledger').innerHTML=C.history.map(h=>`<li><h3>${esc(h[0][L])}</h3><p>${esc(h[1][L])}</p></li>`).join('');
  place(open);month(now)});
BD.start();
})();
