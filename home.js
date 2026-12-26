// The home page. districts.js says which districts are finished, bangladesh.js has the outlines (map.py --country).
// One canvas holds the whole country; the visitor's answer or the scroll moves the camera over it.
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let L=1;try{L=+(localStorage.getItem('bd-lang')??1)?1:0}catch(e){}          // same choice as the district pages
const by=Object.fromEntries(DISTRICTS.map(d=>[d.s,d])),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const num=n=>L?String(n).replace(/\d/g,c=>'০১২৩৪৫৬৭৮৯'[c]):String(n),t=(b,e)=>L?b:e;
const S=COUNTRY.shapes.map(s=>({...by[s.s],...s,p:new Path2D(s.d)})),at=Object.fromEntries(S.map(s=>[s.s,s]));
const stops=S.filter(s=>s.ready).sort((a,b)=>a.c[1]-b.c[1]);                // the trip runs from north to south
const cv=$('#land'),x=cv.getContext('2d'),PETAL='#ffd3e0',LAND='#f59abb',LEAF='#0b3a2c',RED='#c4002b';
let W=0,H=0,D=1,lit={},rest=1,cam=null,pick=null,over=null,fly=0,due=0;
$$('[data-bn]').forEach(e=>e.dataset.en=e.textContent);

/* the camera: k pixels per map unit, and the map point that sits in the middle of the free part of the screen */
const phone=()=>W<=820;
function area(kind){return phone()?(kind==='pick'&&!$('#a').hidden)?[.08,.09,.92,Math.max(.24,$('#a').offsetTop/H-.02)]:(kind==='ask'?[.03,$('#q').hidden?.6:Math.min(.7,($('#q').offsetTop+$('#q').offsetHeight)/H+.01),.97,.99]:kind==='pick'?[.08,.1,.92,.47]:[.05,.1,.95,.58]):kind==='ask'?[.5,.05,.98,.96]:[.5,.12,.95,.9]}
function frame(b,kind){const[l,u,r,d]=area(kind),w=(r-l)*W,h=(d-u)*H;return{x:(b[0]+b[2])/2,y:(b[1]+b[3])/2,k:Math.min(w/(b[2]-b[0]),h/(b[3]-b[1])),sx:(l+r)/2*W,sy:(u+d)/2*H}}
const whole=()=>frame([0,0,COUNTRY.w,COUNTRY.h],'ask');
function between(a,b,f){const o={};for(const q of['x','y','sx','sy'])o[q]=a[q]+(b[q]-a[q])*f;const mid=Math.min(a.k,b.k,.75*Math.min(W/(Math.abs(a.x-b.x)+1),H/(Math.abs(a.y-b.y)+1))),la=Math.log(a.k),lb=Math.log(b.k);   // on a long way it rises high enough to see both ends
  o.k=Math.exp(la+(lb-la)*f-Math.max(0,(la+lb)/2-Math.log(mid))*Math.sin(Math.PI*f)**2);return o}
const ease=f=>f<=0?0:f>=1?1:f*f*(3-2*f);

/* pictures of the finished districts, asked for when the camera comes near */
const pics={};function pic(s){let i=pics[s.s];if(!i){i=pics[s.s]=new Image;i.onload=()=>{i.ok=1;ask()};i.src=s.pic}return i}
function photo(c,s,i){const[x0,y0,x1,y1]=s.b,w=x1-x0,h=y1-y0,z=Math.max(w/i.naturalWidth,h/i.naturalHeight),iw=i.naturalWidth*z,ih=i.naturalHeight*z,p=(s.pos||'50% 50%').split(' ').map(v=>parseFloat(v)/100);
  c.save();c.scale(.1,.1);c.clip(s.p);c.scale(10,10);c.drawImage(i,x0+(w-iw)*p[0],y0+(h-ih)*p[1],iw,ih);c.restore()}
function ask(){if(!due)due=requestAnimationFrame(draw)}
// names: each takes a size that suits its district, moves a little if another name is in the way, and stays off the map if it would be too small to read
const font=z=>{x.font=`800 ${z}px "Noto Sans Bengali"`;x.fontStretch='extra-condensed';x.textAlign='center';x.textBaseline='middle'};
function put(s,X,Y,z,fill,edge){font(z);if(edge){x.lineJoin='round';x.lineWidth=z*.32;x.strokeStyle=edge;x.strokeText(s.n0[L],X,Y)}x.fillStyle=fill;x.fillText(s.n0[L],X,Y)}
function names(V,ok){const k=cam.k,took=[],least=phone()?10:11,X0=v=>(v-cam.x)*k+cam.sx,Y0=v=>(v-cam.y)*k+cam.sy;
  const photos=V.filter(shown),on=(X,Y)=>photos.some(p=>x.isPointInPath(p.p,((X-cam.sx)/k+cam.x)*10,((Y-cam.sy)/k+cam.y)*10));
  const free=(X,Y,w,h,own)=>!took.some(b=>Math.abs(b[0]-X)<(b[2]+w)/2+2&&Math.abs(b[1]-Y)<(b[3]+h)/2)&&(own||![-.5,-.25,0,.25,.5].some(q=>on(X+w*q,Y-h*.3)||on(X+w*q,Y+h*.3)));x.setTransform(1,0,0,1,0,0);
  const list=[over,...V.filter(s=>s!==over&&s!==pick&&!(lit[s.s]>.3)).sort((a,b)=>(shown(b)-shown(a))||!!DIVISIONS[b.s]-!!DIVISIONS[a.s]||b.a-a.a)].filter(Boolean);
  for(const s of list){const w=(s.b[2]-s.b[0])*k,h=(s.b[3]-s.b[1])*k,X=X0(s.c[0]),Y=Y0(s.c[1]),pict=shown(s)||s===over;if(!ok(X,Y))continue;
    font(100);const u=x.measureText(s.n0[L]).width/100,top=s===over?Math.max(20,Math.min(26,w/5)):Math.min(k<1.6?(pict?18:17):24,Math.max(least+(pict?2:0),Math.min(w*.8/u,h*.5)));
    if(!pict&&!DIVISIONS[s.s]&&phone()&&least*u>w*1.12)continue;   // the eight division towns get the first try
    out:for(let z=top;z>=least-.01;z=z>least?Math.max(least,z*.86):0)for(const[dx,dy]of pict?[[0,h*.28],[0,h*.5],[0,-h*.4],[0,0]]:[[0,0],[0,z*.7],[0,-z*.7],[w*.12,0],[-w*.12,0],[0,z*1.2],[0,-z*1.2],[w*.15,z*.8],[-w*.15,-z*.8],[w*.15,-z*.8],[-w*.15,z*.8],[w*.3,0],[-w*.3,0],[w*.3,z],[-w*.3,z],[w*.3,-z],[-w*.3,-z],[0,z*1.8],[0,-z*1.8],[0,h*.2],[0,h*.3],[-w*.5,0],[-w*.7,0]]){
      if(free(X+dx,Y+dy,u*z,z*1.05,pict)||s===over){took.push([X+dx,Y+dy,u*z,z*1.05,s.s]);x.setTransform(D,0,0,D,0,0);put(s,X+dx,Y+dy,z,LEAF,pict?(s===over?'#fff':PETAL):0);x.setTransform(1,0,0,1,0,0);break out}}}
  cv.dataset.names=took.map(b=>b[4]).join(' ')}
const shown=s=>s.ready&&rest>.5?1:0;
S.forEach(s=>s.n0=by[s.s].n);
function draw(){due=0;if(!cam)return;const{k}=cam,ox=cam.sx-cam.x*k,oy=cam.sy-cam.y*k,see=s=>s.b[2]*k+ox>0&&s.b[0]*k+ox<W&&s.b[3]*k+oy>0&&s.b[1]*k+oy<H,V=S.filter(see);
  x.setTransform(D,0,0,D,0,0);x.fillStyle=PETAL;x.fillRect(0,0,W,H);
  const world=()=>x.setTransform(D*k,0,0,D*k,D*ox,D*oy),tenth=()=>x.setTransform(D*k/10,0,0,D*k/10,D*ox,D*oy);
  tenth();x.lineJoin='round';x.lineWidth=(k>2.5?2.5:1.2)*10/k;x.strokeStyle=PETAL;
  for(const s of V){x.fillStyle=s===pick?RED:s===over?'#fff':LAND;x.fill(s.p);x.stroke(s.p)}
  world();for(const s of V)if(s.ready){const v=Math.max(rest,lit[s.s]||0,s===pick||s===over?1:0);if(v<.02)continue;const i=pic(s);if(i.ok){x.globalAlpha=v;photo(x,s,i);x.globalAlpha=1}}
  tenth();for(const s of V)if(s.ready&&(rest>.3||lit[s.s]>.3||s===pick||s===over)){x.lineWidth=(s===pick||s===over?6:k>2.5?4:2)*10/k;x.strokeStyle=s===pick?RED:s===over?'#fff':LEAF;x.stroke(s.p)}
  x.setTransform(D,0,0,D,0,0);names(V,(X,Y)=>scrollY<H*.35&&!pick?1:phone()?Y>60&&Y<H*(pick?area('pick')[3]:.56):X>W*.52)}

/* where the camera should be: at the visitor's answer, or along the trip */
// lit: the district you are at keeps its picture, the others go back to pink so that words stay readable; rest: how much of the others shows
function goal(){const y=scrollY,secs=$$('#open a');const lamp=(n,v)=>{if(n<0)rest=pick?0:v;else lit[stops[n].s]=v};lit={};rest=0;if(y<H*.35){lamp(-1,1);return pick?frame(pick.b,'pick'):whole()}
  let i=-1;secs.forEach((e,n)=>{if(e.getBoundingClientRect().top<H*.75)i=n});
  const f=n=>n<0?(pick?frame(pick.b,'pick'):whole()):frame(stops[n].b,'stop');
  if(i<0){lamp(-1,1);return f(-1)}const top=secs[i].getBoundingClientRect().top,q=ease((H*.75-top)/(H*.7));lamp(i-1,1-q);lamp(i,q);return q>=1?f(i):between(f(i-1),f(i),q)}
function scroll(){if(fly){cancelAnimationFrame(fly);fly=0}cam=goal();
  $$('#open a>div').forEach(e=>{const r=e.getBoundingClientRect(),m=phone()?.76:.5,o=phone()?1.9-Math.abs(r.top+r.height/2-H*m)/H*7:1.55-Math.abs(r.top+r.height/2-H*m)/H*3.1;e.style.setProperty('--o',Math.max(0,Math.min(1,o)).toFixed(2));e.style.pointerEvents=o<.3?'none':''});ask()}
function travel(){const a=cam,b=goal();if(calm||!a){cam=b;ask();return}cancelAnimationFrame(fly);const t0=performance.now(),T=1500;(function go(n){const q=Math.max(0,Math.min(1,(n-t0)/T));cam=between(a,b,ease(q));draw();fly=q<1?requestAnimationFrame(go):0})(t0)}

/* the answer */
const link=(s,c,w)=>`<a class="btn${c}" href="${s.s}/" target="_blank" rel="noopener">${w}</a>`;
function fit(e,room,most){e.style.fontSize='100px';e.style.fontSize=Math.min(most,100*room/e.offsetWidth)+'px'}
function sizes(){const p=phone(),room=p?W-2*parseFloat(getComputedStyle($('#ask')).paddingLeft):W*.41;$$('#open h2').forEach(e=>fit(e,room,p?H*.15:Math.min(H*.34,W*.17)));const h=$('#a h2');if(h&&!$('#a').hidden)fit(h,room,p?H*.13:Math.min(H*.3,W*.15))}
function answer(){const s=pick,a=$('#a');$('#q').hidden=!!s;a.hidden=!s;if(!s)return;const n=by[s.s].n;let w='',b='';
  if(s.ready){w=`<p>${s.line[L]}${t('।','.')}</p>`;b=link(s,'',t(`${n[1]} ঘুরে দেখুন`,`Explore ${n[0]}`))}
  else{const r=stops.map(o=>[Math.hypot(o.c[0]-s.c[0],o.c[1]-s.c[1])*COUNTRY.km,o]).sort((p,q)=>p[0]-q[0])[0],m=by[r[1].s].n;
    w=`<p>${t(`এই জেলার পাতা এখনো তৈরি হয়নি। আপাতত ${m[1]} ঘুরে দেখতে পারেন, দূরত্ব প্রায় ${num(Math.round(r[0]/5)*5)} কিলোমিটার।`,`This district's page isn't ready yet. For now you can explore ${m[0]}, about ${Math.round(r[0]/5)*5} km away.`)}</p>`;b=link(r[1],'',t(`${m[1]} ঘুরে দেখুন`,`Explore ${m[0]}`))}
  a.innerHTML=`<small>${t('দেশের বাড়ি','Desher bari')}</small><h2>${n[L]}</h2>${w}<div class="acts">${b}<button class="btn dark" id="keep">${t('ছবি ডাউনলোড করুন','Download picture')}</button><button class="btn dark" id="again">${t('অন্য জেলা খুঁজুন','Choose another district')}</button></div><div class="near"><b>${t('আশপাশের জেলা','Neighbouring districts')}</b><div>${s.n.slice(0,7).map(o=>`<button data-to="${o}">${by[o].n[L]}</button>`).join('')}</div></div>`;sizes()}
function choose(s,focus){pick=s;over=null;$('#hits').innerHTML='';$('#say').value='';$('#say').blur();answer();if(scrollY>H*.3){scrollTo({top:0,behavior:'instant'});cam=whole()}travel();if(focus)(s?$('#a'):$('#say')).focus({preventScroll:true})}
$('#a').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.to)choose(at[b.dataset.to],1);else if(b.id==='again')choose(null,1);else keep()});

/* writing the name: Bangla or English, old spellings too */
const key=s=>s.toLowerCase().normalize('NFC').replace(/[^a-z\u0980-\u09ff]/g,''),OLD={kushtia:'kustia',jashore:'jessore',barishal:'barisal',cumilla:'comilla',bogura:'bogra',chattogram:'chittagong ctg',chapainawabganj:'nawabganj chapai',moulvibazar:'maulvibazar',brahmanbaria:'bbaria',netrokona:'netrakona',jhalokathi:'jhalokati',sunamganj:'shunamganj',lakshmipur:'laxmipur',rangamati:'rangamati'};
const words=s=>[...by[s.s].n,...(OLD[s.s]||'').split(' ')].filter(Boolean).map(key);
function hits(v){v=key(v);if(!v)return[];return S.map(s=>[Math.min(...words(s).map(w=>w.startsWith(v)?0:w.includes(v)?1:9)),s]).filter(h=>h[0]<9).sort((a,b)=>a[0]-b[0]).map(h=>h[1])}
$('#say').addEventListener('input',e=>{const h=hits(e.target.value).slice(0,5);$('#hits').innerHTML=h.map(s=>`<li><button type="button" data-to="${s.s}">${by[s.s].n[L]}</button></li>`).join('')||(key(e.target.value)?`<li><p>${t('এই নামে কোনো জেলা পাওয়া যায়নি।','No district found with that name.')}</p></li>`:'');over=h.length===1?h[0]:null;ask()});
$('#hits').addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(at[b.dataset.to],1)});
$('#form').addEventListener('submit',e=>{e.preventDefault();const h=hits($('#say').value)[0];if(h)choose(h,1)});
$('#divisions').addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(at[b.dataset.to],1)});

/* touching the map */
const under=e=>{if(!cam)return null;const r=cv.getBoundingClientRect(),X=((e.clientX-r.left-cam.sx)/cam.k+cam.x)*10,Y=((e.clientY-r.top-cam.sy)/cam.k+cam.y)*10;x.setTransform(1,0,0,1,0,0);const s=S.find(s=>x.isPointInPath(s.p,X,Y))||null;return scrollY<H*.35||s&&lit[s.s]>.9?s:null}   // on the trip only the district you are at answers;
$('#travel').addEventListener('click',e=>{if(e.target.closest('a,button,input,label,p,h1,h2'))return;const s=under(e);if(!s)return;if(scrollY<H*.35)choose(s);else open(s.s+'/','_blank','noopener')});
$('#travel').addEventListener('pointermove',e=>{if(e.pointerType==='touch'||fly)return;const s=e.target.closest('a,button,input')?null:under(e);if(s!==over){over=s;cv.parentNode.style.cursor=s?'pointer':'';ask()}});

/* a picture to keep: the country with one district on it */
async function keep(){const s=pick,c=document.createElement('canvas'),g=c.getContext('2d'),n=by[s.s].n[L];c.width=1080;c.height=1350;g.fillStyle=PETAL;g.fillRect(0,0,1080,1350);
  const k=1.36,ox=1080-COUNTRY.w*k-30,oy=70;g.setTransform(k/10,0,0,k/10,ox,oy);g.lineWidth=8;g.strokeStyle=PETAL;for(const q of S){g.fillStyle=q===s?RED:LAND;g.fill(q.p);g.stroke(q.p)}
  g.setTransform(1,0,0,1,0,0);g.fillStyle=LEAF;g.fontStretch='extra-condensed';g.font='800 62px "Noto Sans Bengali"';g.fillText(t('আমার দেশের বাড়ি','My desher bari'),60,985);
  g.font='900 300px "Noto Sans Bengali"';const z=Math.min(200,300*960/g.measureText(n).width);g.font=`900 ${z}px "Noto Sans Bengali"`;g.lineWidth=26;g.lineJoin='round';g.strokeStyle=PETAL;g.strokeText(n,60,985+z*1.05);g.fillStyle=RED;g.fillText(n,60,985+z*1.05);
  g.fillStyle=LEAF;g.font='600 30px "Noto Sans Bengali"';g.fillText('bangladeshdistricts.pages.dev',60,1318);const a=document.createElement('a');a.download=`desher-bari-${s.s}.png`;a.href=c.toDataURL('image/png');a.click()}

function speak(){
  document.documentElement.lang=L?'bn':'en';document.title=t('দেশের বাড়ি কোথায়? বাংলাদেশের চৌষট্টি জেলা','Where is your desher bari? The 64 districts of Bangladesh');
  $$('[data-bn]').forEach(e=>e.textContent=L?e.dataset.bn:e.dataset.en);
  $('#lang').textContent=L?'English':'বাংলা';$('#lang').lang=L?'en':'bn';$('#hits').innerHTML='';
  $('#say').placeholder=t('যেমন কুমিল্লা','For example, Cumilla');
  cv.setAttribute('aria-label',t('বাংলাদেশের মানচিত্র, চৌষট্টি জেলা','Map of Bangladesh with its 64 districts'));
  $('#open').innerHTML=stops.map(d=>`<a href="${d.s}/" target="_blank" rel="noopener"><div><h2>${by[d.s].n[L]}</h2><p>${d.line[L]}</p><b class="btn dark">${t('ঘুরে দেখুন','Explore')}</b></div></a>`).join('');
  $('#count').textContent=t(`আয়তনে যে জেলা যত বড়, তার নামও তত বড়। এখন পর্যন্ত ${num(stops.length)}টি জেলার পাতা তৈরি হয়েছে, গোলাপি রঙে দেখানো। বাকি জেলার নামে ক্লিক করলে ম্যাপে দেখা যাবে।`,`The bigger the district, the bigger its name. ${stops.length} pages are ready so far, shown in pink. Click any other name to see it on the map.`);
  $('#divisions').innerHTML=Object.entries(DIVISIONS).map(([k,n])=>`<div class="div"><h3>${n[L]}</h3><ul>${S.filter(d=>d.v===k).sort((a,b)=>b.a-a.a).map(d=>`<li style="--z:${Math.round(Math.sqrt(d.a)*.92*(innerWidth<=820?.72:1))}">${d.ready?`<a href="${d.s}/" target="_blank" rel="noopener">${by[d.s].n[L]}</a>`:`<button data-to="${d.s}">${by[d.s].n[L]}</button>`}</li>`).join('')}</ul></div>`).join('');
  answer();sizes();scroll();
}
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(w===W&&h===H)return;W=w;H=h;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;sizes();scroll()}
addEventListener('resize',size);addEventListener('scroll',scroll,{passive:true});
$('#lang').addEventListener('click',()=>{L=L?0:1;try{localStorage.setItem('bd-lang',L)}catch(e){}speak()});
size();speak();document.fonts.ready.then(()=>{sizes();scroll()});
}
