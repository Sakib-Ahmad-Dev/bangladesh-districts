{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let L=1;try{L=+(localStorage.getItem('bd-lang')??1)?1:0}catch(e){}          // same choice as the district pages
const by=Object.fromEntries(DISTRICTS.map(d=>[d.s,d])),ready=DISTRICTS.filter(d=>d.ready);
const num=n=>L?String(n).replace(/\d/g,c=>'০১২৩৪৫৬৭৮৯'[c]):n;
$$('[data-bn]').forEach(e=>e.dataset.en=e.textContent);
$('#country').setAttribute('viewBox',COUNTRY.box);
function speak(){
  document.documentElement.lang=L?'bn':'en';document.title=L?'বাংলাদেশের জেলা':'Districts of Bangladesh';
  $$('[data-bn]').forEach(e=>e.textContent=L?e.dataset.bn:e.dataset.en);
  $('#lang').textContent=L?'English':'বাংলা';$('#lang').lang=L?'en':'bn';
  // finished districts are drawn last so their outline stays on top
  const S=COUNTRY.shapes.map(s=>({...s,...by[s.s],c:s.c})).sort((a,b)=>(a.ready||0)-(b.ready||0));
  $('#country').innerHTML=S.map(d=>d.ready?`<a href="${d.s}/" target="_blank" rel="noopener" aria-label="${d.n[L]}"><path d="${d.d}"/></a>`:`<g class="off" data-s="${d.s}"><path d="${d.d}"/></g>`).join('')+
    S.filter(d=>d.ready).map(d=>`<text ${d.c[0]<90?'x="0" style="text-anchor:start"':`x="${d.c[0]}"`} y="${d.c[1]-34}">${d.n[L]}</text>`).join('');
  $('#open').innerHTML=ready.map(d=>`<a href="${d.s}/" target="_blank" rel="noopener"><img src="${d.pic}" alt="" loading="lazy"${d.pos?` style="object-position:${d.pos}"`:''}><div><h2${!L&&d.n[0].length>12?' class="long"':''}>${d.n[L]}</h2><p>${d.line[L]}</p><b>${L?'যাত্রা শুরু করুন':'Start the journey'}</b></div></a>`).join('');
  $('#count').textContent=L?`৬৪টির মধ্যে ${num(ready.length)}টি জেলার পাতা তৈরি হয়েছে।`:`${ready.length} of 64 ${ready.length>1?'pages are':'page is'} ready.`;
  $('#divisions').innerHTML=Object.entries(DIVISIONS).map(([k,n])=>`<div><h3>${n[L]}</h3><ul>${DISTRICTS.filter(d=>d.v===k).map(d=>`<li>${d.ready?`<a href="${d.s}/" target="_blank" rel="noopener">${d.n[L]}</a>`:d.n[L]}</li>`).join('')}</ul></div>`).join('');
  $('#which').textContent='';
}
const tell=e=>{const g=e.target.closest('.off');$$('.at').forEach(x=>x.classList.remove('at'));if(!g)return $('#which').textContent='';g.classList.add('at');
  $('#which').textContent=by[g.dataset.s].n[L]+(L?', পাতা এখনো হয়নি':', no page yet')};
$('#country').addEventListener('pointerover',tell);$('#country').addEventListener('click',tell);$('#country').addEventListener('pointerleave',()=>tell({target:document.body}));
$('#lang').addEventListener('click',()=>{L=L?0:1;try{localStorage.setItem('bd-lang',L)}catch(e){}speak()});
speak();
}
