/* Engine for a district page that is not a film. It does the jobs every page shares and draws nothing:
   language, contents menu, stacked sheets, map positions, credits. The district's own page.js does the rest with BD. */
const BD=(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],C=CONTENT,says=[];
let L=1;try{L=+(localStorage.getItem('bd-lang')??1)?1:0}catch(e){}       // 0 English, 1 Bangla. Shared by every district
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=n=>L?String(n).replace(/\d/g,c=>'০১২৩৪৫৬৭৮৯'[c]):String(n);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MONTHS=['January,জানুয়ারি','February,ফেব্রুয়ারি','March,মার্চ','April,এপ্রিল','May,মে','June,জুন','July,জুলাই','August,আগস্ট','September,সেপ্টেম্বর','October,অক্টোবর','November,নভেম্বর','December,ডিসেম্বর'].map(m=>m.split(','));

// places give ll:[lat,lon]; p is where that falls on the map drawn by map.js
if(typeof PROJ!=='undefined')for(const p of C.places)if(p.ll)p.p=[Math.round((p.ll[1]-PROJ[0])*PROJ[2]),Math.round((PROJ[1]-p.ll[0])*PROJ[3])];

// contents menu: #bar holds #burger and #menu
const bar=$('#bar'),burger=$('#burger');
function menu(on){bar.classList.toggle('open',on);burger.setAttribute('aria-expanded',on);burger.setAttribute('aria-label',on?(L?'সূচি বন্ধ করুন':'Close contents'):(L?'সূচি খুলুন':'Open contents'));document.documentElement.style.overflow=on?'hidden':''}
burger.addEventListener('click',()=>menu(!bar.classList.contains('open')));
$('#menu').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menu(false);burger.focus()}});

// .leaf sheets stick, so the next one slides over them. A sheet taller than the screen sticks by its foot
const leaves=$$('.leaf');
function stack(){for(const l of leaves)l.style.top=Math.min(0,innerHeight-l.offsetHeight)+'px'}
if(leaves.length&&!calm){const o=new ResizeObserver(stack);leaves.forEach(l=>o.observe(l));addEventListener('resize',stack)}

$$('[data-bn]').forEach(e=>e.dataset.en=e.textContent);
function speak(){
  document.documentElement.lang=L?'bn':'en';document.title=C.title[L];
  $$('[data-bn]').forEach(e=>e.textContent=L?e.dataset.bn:e.dataset.en);
  $$('[data-list]').forEach(e=>e.innerHTML=C.lists[e.dataset.list].map(([a,b])=>`<li><h3>${esc(a[L])}</h3><p>${esc(b[L])}</p></li>`).join(''));
  const b=$('#lang');b.textContent=L?'English':'বাংলা';b.lang=L?'en':'bn';menu(bar.classList.contains('open'));
  says.forEach(f=>f(L))}
$('#lang').addEventListener('click',()=>{L=L?0:1;try{localStorage.setItem('bd-lang',L)}catch(e){}speak()});
$('#credits').innerHTML=C.credits.map(c=>`<li><a href="${esc(c[3])}" target="_blank" rel="noopener">${esc(c[0])}</a>, ${esc(c[1])}, ${esc(c[2])}</li>`).join('');
$('#sources').innerHTML=C.sources.map(c=>`<li><a href="${esc(c[1])}" target="_blank" rel="noopener">${esc(c[0])}</a></li>`).join('');
// a link ending in #place=<picture name> (the home page makes them) opens that place
function asked(open){const k=(location.hash.match(/^#place=([\w-]+)$/)||[])[1];if(!k)return;
  addEventListener('load',()=>{const i=C.places.findIndex(p=>p.img===k);if(i<0)return;open(i);/* counted now: a page may re-order its places */let moved=0;for(const e of['wheel','touchstart','keydown'])addEventListener(e,()=>moved=1,{once:true,passive:true});
    const go=()=>{const c=document.querySelector('#card');if(c&&!moved)scrollTo({top:c.getBoundingClientRect().top+scrollY-90,behavior:'instant'})};go();setTimeout(go,700)})}
asked(i=>{const b=document.querySelector(`#pick button[data-i="${i}"]`);if(b&&b.getAttribute('aria-pressed')!=='true'&&b.getAttribute('aria-expanded')!=='true')b.click()});
// BD.say(f): f(L) runs now and again whenever the language changes. BD.start() goes last in page.js
return{$,$$,esc,num,calm,MONTHS,get L(){return L},t:p=>p[L],say:f=>says.push(f),start:speak};
})();
