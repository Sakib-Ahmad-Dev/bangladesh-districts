// The home page. districts.js says which districts are finished, bangladesh.js has the outlines (map.py --country).
// The visitor writes a district, or picks a division and then the district; the camera flies over one canvas with the whole country.
// Nobody has to scroll to find a district: scrolling only shows the finished pages together and the list of all 64.
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let L=1;try{L=+(localStorage.getItem('bd-lang')??1)?1:0}catch(e){}          // same choice as the district pages
const by=Object.fromEntries(DISTRICTS.map(d=>[d.s,d])),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const num=n=>L?String(n).replace(/\d/g,c=>'০১২৩৪৫৬৭৮৯'[c]):String(n),t=(b,e)=>L?b:e;
const S=COUNTRY.shapes.map(s=>({...by[s.s],...s,p:new Path2D(s.d)})),at=Object.fromEntries(S.map(s=>[s.s,s]));
const stops=S.filter(s=>s.ready).sort((a,b)=>(a.b[3]-a.b[1])-(b.b[3]-b.b[1]));   // short outlines first, so that each row of pieces is about one height
const cv=$('#land'),x=cv.getContext('2d'),PETAL='#ffd3e0',LAND='#f59abb',FAR='#fbbdd0',LEAF='#0b3a2c',RED='#c4002b';
let W=0,H=0,D=1,cam=null,pick=null,div=null,found=[],over=null,fly=0,due=0;
$$('[data-bn]').forEach(e=>e.dataset.en=e.textContent);

/* the camera: k pixels per map unit, and the map point that sits in the middle of the free part of the screen */
const phone=()=>W<=820;
function area(kind){if(!phone())return kind==='ask'?[.5,.05,.98,.96]:[.52,.12,.96,.9];
  return kind==='pick'?[.08,.09,.92,Math.max(.24,$('#a').offsetTop/H-.02)]:[.03,($('#q').offsetTop+$('#q').offsetHeight+12)/H,.97,.985]}
function frame(b,kind){const[l,u,r,d]=area(kind),w=(r-l)*W,h=(d-u)*H;return{x:(b[0]+b[2])/2,y:(b[1]+b[3])/2,k:Math.min(w/(b[2]-b[0]),h/(b[3]-b[1])),sx:(l+r)/2*W,sy:(u+d)/2*H}}
const whole=()=>frame([0,0,COUNTRY.w,COUNTRY.h],'ask'),part=v=>frame(S.filter(s=>s.v===v).reduce((b,s)=>[Math.min(b[0],s.b[0]),Math.min(b[1],s.b[1]),Math.max(b[2],s.b[2]),Math.max(b[3],s.b[3])],[1e9,1e9,0,0]),phone()?'ask':'div');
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
  const list=[over,...V.filter(s=>s!==over&&s!==pick&&(pick||!div||s.v===div)).sort((a,b)=>(shown(b)-shown(a))||!!DIVISIONS[b.s]-!!DIVISIONS[a.s]||b.a-a.a)].filter(Boolean);
  for(const s of list){const w=(s.b[2]-s.b[0])*k,h=(s.b[3]-s.b[1])*k,X=X0(s.c[0]),Y=Y0(s.c[1]),pict=shown(s)||s===over;if(!ok(X,Y))continue;
    font(100);const u=x.measureText(s.n0[L]).width/100,top=s===over?Math.max(20,Math.min(26,w/5)):Math.min(k<1.6?(pict?18:17):24,Math.max(least+(pict?2:0),Math.min(w*.8/u,h*.5)));
    if(!pict&&!DIVISIONS[s.s]&&phone()&&least*u>w*1.12)continue;   // the eight division towns get the first try
    out:for(let z=top;z>=least-.01;z=z>least?Math.max(least,z*.86):0)for(const[dx,dy]of pict?[[0,h*.28],[0,h*.5],[0,-h*.4],[0,0]]:[[0,0],[0,z*.7],[0,-z*.7],[w*.12,0],[-w*.12,0],[0,z*1.2],[0,-z*1.2],[w*.15,z*.8],[-w*.15,-z*.8],[w*.15,-z*.8],[-w*.15,z*.8],[w*.3,0],[-w*.3,0],[w*.3,z],[-w*.3,z],[w*.3,-z],[-w*.3,-z],[0,z*1.8],[0,-z*1.8],[0,h*.2],[0,h*.3],[-w*.5,0],[-w*.7,0]]){
      if(free(X+dx,Y+dy,u*z,z*1.05,pict)||s===over){took.push([X+dx,Y+dy,u*z,z*1.05,s.s]);x.setTransform(D,0,0,D,0,0);put(s,X+dx,Y+dy,z,LEAF,pict?(s===over?'#fff':PETAL):0);x.setTransform(1,0,0,1,0,0);break out}}}
  cv.dataset.names=took.map(b=>b[4]).join(' ')}
const shown=s=>s.ready&&!pick&&(!div||s.v===div)?1:0;       // when a district is chosen the other pictures step back, so that words stay readable
S.forEach(s=>s.n0=by[s.s].n);
function draw(){due=0;if(!cam)return;const{k}=cam,ox=cam.sx-cam.x*k,oy=cam.sy-cam.y*k,see=s=>s.b[2]*k+ox>0&&s.b[0]*k+ox<W&&s.b[3]*k+oy>0&&s.b[1]*k+oy<H,V=S.filter(see);
  x.setTransform(D,0,0,D,0,0);x.fillStyle=PETAL;x.fillRect(0,0,W,H);
  const world=()=>x.setTransform(D*k,0,0,D*k,D*ox,D*oy),tenth=()=>x.setTransform(D*k/10,0,0,D*k/10,D*ox,D*oy);
  tenth();x.lineJoin='round';x.lineWidth=(k>2.5?2.5:1.2)*10/k;x.strokeStyle=PETAL;
  for(const s of V){x.fillStyle=s===pick?RED:s===over||found.includes(s)?'#fff':!pick&&div&&s.v!==div?FAR:LAND;x.fill(s.p);x.stroke(s.p)}
  world();for(const s of V)if(s.ready){if(!(shown(s)||s===pick||s===over))continue;const i=pic(s);if(i.ok)photo(x,s,i)}
  tenth();for(const s of V)if(s.ready&&(shown(s)||s===pick||s===over)){x.lineWidth=(s===pick||s===over?6:k>2.5?4:2)*10/k;x.strokeStyle=s===pick?RED:s===over?'#fff':LEAF;x.stroke(s.p)}
  x.setTransform(D,0,0,D,0,0);names(V,(X,Y)=>!pick?1:phone()?Y>60&&Y<H*area('pick')[3]:X>W*.52)}

const goal=()=>pick?frame(pick.b,'pick'):div?part(div):whole();
function settle(){if(fly){cancelAnimationFrame(fly);fly=0}cam=goal();ask()}
function travel(){const a=cam,b=goal();if(calm||!a){cam=b;ask();return}cancelAnimationFrame(fly);const t0=performance.now(),T=1300;(function go(n){const q=Math.max(0,Math.min(1,(n-t0)/T));cam=between(a,b,ease(q));draw();fly=q<1?requestAnimationFrame(go):0})(t0)}

/* the answer */
const link=(s,c,w)=>`<a class="btn${c}" href="${s.s}/" target="_blank" rel="noopener">${w}</a>`;
function fit(e,room,most){e.style.fontSize='100px';e.style.fontSize=Math.min(most,100*room/e.offsetWidth)+'px'}
function sizes(){const p=phone(),h=$('#a h2');if(h&&!$('#a').hidden)fit(h,p?W-2*parseFloat(getComputedStyle($('#ask')).paddingLeft):W*.41,p?H*.13:Math.min(H*.3,W*.15))}
function answer(){const s=pick,a=$('#a');$('#q').hidden=!!s;a.hidden=!s;if(!s)return;const n=by[s.s].n;let w='',b='';
  if(s.ready){w=`<p>${s.line[L]}${t('।','.')}</p>`;b=link(s,'',t(`${n[1]} ঘুরে দেখুন`,`Explore ${n[0]}`))}
  else{const r=stops.map(o=>[Math.hypot(o.c[0]-s.c[0],o.c[1]-s.c[1])*COUNTRY.km,o]).sort((p,q)=>p[0]-q[0])[0],m=by[r[1].s].n;
    w=`<p>${t(`এই জেলার পাতা এখনো তৈরি হয়নি। আপাতত ${m[1]} ঘুরে দেখতে পারেন, দূরত্ব প্রায় ${num(Math.round(r[0]/5)*5)} কিলোমিটার।`,`This district's page isn't ready yet. For now you can explore ${m[0]}, about ${Math.round(r[0]/5)*5} km away.`)}</p>`;b=link(r[1],'',t(`${m[1]} ঘুরে দেখুন`,`Explore ${m[0]}`))}
  a.innerHTML=`<small>${t(`${DIVISIONS[s.v][1]} বিভাগ`,`${DIVISIONS[s.v][0]} division`)}</small><h2>${n[L]}</h2>${w}<div class="acts">${b}<button class="btn dark" id="keep">${t('ছবি ডাউনলোড করুন','Download picture')}</button><button class="btn dark" id="again">${t('অন্য জেলা খুঁজুন','Choose another district')}</button></div><div class="near"><b>${t('আশপাশের জেলা','Neighbouring districts')}</b><div>${s.n.slice(0,7).map(o=>`<button data-to="${o}">${by[o].n[L]}</button>`).join('')}</div></div>`;sizes()}
const top0=()=>{if(scrollY>H*.3)scrollTo({top:0,behavior:'instant'})};
function choose(s,focus){pick=s;over=null;if(s)div=null;$('#say').value='';look();$('#say').blur();$('#ask').classList.remove('typing');answer();divs();top0();travel();if(focus)(s?$('#a'):$('#say')).focus({preventScroll:true})}

/* the short way every form in the country uses: division, then district */
function divs(){$('#ask').classList.toggle('picking',!!div);$('#divs').innerHTML=Object.entries(DIVISIONS).map(([k,n])=>`<button type="button" data-div="${k}" aria-pressed="${k===div}">${n[L]}</button>`).join('');
  $('#hint').innerHTML=div?`${t(`ম্যাপ থেকে জেলা বেছে নিন।`,`Pick a district on the map.`)} <button type="button" id="all0">${t('পুরো দেশ দেখুন','Whole country')}</button>`:t('অথবা বিভাগ বেছে নিন','Or choose a division')}
$('#q').addEventListener('click',e=>{const b=e.target.closest('[data-div],#all0');if(!b)return;const v=b.dataset.div;div=v&&v!==div?v:null;over=null;divs();travel();(v?$(`#divs [data-div="${v}"]`):$('#divs button')).focus({preventScroll:true})});
$('#find').addEventListener('click',()=>{choose(null);$('#say').focus({preventScroll:true})});
$('#a').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.to)choose(at[b.dataset.to],1);else if(b.id==='again')choose(null,1);else keep()});

/* writing the name: Bangla or English, old spellings and small spelling mistakes too */
const key=s=>s.toLowerCase().normalize('NFC').replace(/[^a-z\u0980-\u09ff]/g,'').replace(/[\u0981\u09cd]/g,'').replace(/ণ/g,'ন').replace(/ী/g,'ি').replace(/ূ/g,'ু').replace(/[শষ]/g,'স').replace(/য(?!\u09bc)/g,'জ').replace(/ঙ/g,'ং').replace(/ee/g,'i').replace(/oo/g,'u').replace(/(.)\1/g,'$1'),OLD={kushtia:'kustia',jashore:'jessore',barishal:'barisal',cumilla:'comilla',bogura:'bogra',chattogram:'chittagong ctg',chapainawabganj:'nawabganj chapai',moulvibazar:'maulvibazar',brahmanbaria:'bbaria',netrokona:'netrakona',jhalokathi:'jhalokati',sunamganj:'shunamganj',lakshmipur:'laxmipur',rangamati:'rangamati'};
S.forEach(s=>s.words=[...by[s.s].n,...(OLD[s.s]||'').split(' ')].map(key).filter(Boolean));
function far(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return Math.min(...p.slice(-3))}   // letters that differ, also when the word is not finished
function hits(v){v=key(v);if(!v)return{list:[]};const by1=(f,most)=>S.map(s=>[Math.min(...s.words.map(f)),s]).filter(h=>h[0]<=most).sort((a,b)=>a[0]-b[0]).map(h=>h[1]);
  const list=by1(w=>w.startsWith(v)?0:v.length>2&&w.includes(v)?1:9,1);if(list.length||v.length<4)return{list};
  return{list:by1(w=>far(v,w.slice(0,v.length+1)),v.length<6?1:2),near:1}}
// the district's own outline, with its photograph if its page is ready
let clip=0;const box=s=>{const[l,u,r,b]=s.b;return`${l*10-30} ${u*10-30} ${(r-l)*10+60} ${(b-u)*10+60}`};
const shape=s=>{const[l,u,r,b]=s.b,i='k'+clip++;return`<svg viewBox="${box(s)}" aria-hidden="true"><path d="${s.d}"/>${s.ready?`<clipPath id="${i}"><path d="${s.d}"/></clipPath><g clip-path="url(#${i})"><image href="${s.pic}" x="${l*10}" y="${u*10}" width="${(r-l)*10}" height="${(b-u)*10}" preserveAspectRatio="xMidYMid slice"/></g>`:''}</svg>`};
const LANDS=`<svg viewBox="0 0 ${COUNTRY.w*10} ${COUNTRY.h*10}" aria-hidden="true"><path d="${S.map(s=>s.d).join('')}"/></svg>`;
let row=0,list=[],mark;
function sign(s){const k=s?s.s:'';if(k===mark)return;mark=k;$('#sign').innerHTML=s?shape(s):LANDS;$('#sign').className=s?'one':''}
function point(n){row=n;$$('#hits [role=option]').forEach((e,i)=>e.setAttribute('aria-selected',i===n));list[n]?$('#say').setAttribute('aria-activedescendant','hit-'+n):$('#say').removeAttribute('aria-activedescendant');sign(list[n])}
function look(){const v=$('#say').value,h=hits(v);list=h.list.slice(0,phone()?4:Math.max(3,Math.min(6,Math.floor((innerHeight-$('#blank').getBoundingClientRect().bottom-6)/54))));found=h.near?list:h.list;over=null;
  $('#hits').innerHTML=(h.near&&key(v)?`<li class="note" role="presentation">${list.length?t('আপনি কি এর কোনোটি খুঁজছেন?','Did you mean one of these?'):t('এই নামে কোনো জেলা পাওয়া যায়নি।','No district found with that name.')}</li>`:!list.length&&key(v)?`<li class="note" role="presentation">${t('এই নামে কোনো জেলা পাওয়া যায়নি।','No district found with that name.')}</li>`:'')
    +list.map((s,i)=>`<li role="option" id="hit-${i}" data-to="${s.s}">${shape(s)}<b>${by[s.s].n[L]}</b><span>${t(`${DIVISIONS[s.v][1]} বিভাগ`,phone()?DIVISIONS[s.v][0]:`${DIVISIONS[s.v][0]} division`)}</span></li>`).join('');
  $('#say').setAttribute('aria-expanded',!!list.length);point(0);if(div&&key(v)){div=null;divs();travel()}else ask()}
const wide=v=>{if($('#ask').classList.toggle('typing',v)!==undefined&&phone())travel()};   // on a phone the heading gives way, so that the keyboard does not cover the answers
$('#say').addEventListener('input',look);
$('#say').addEventListener('focus',()=>{if(!$('#ask').classList.contains('typing'))wide(true)});
$('#say').addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==$('#say')&&!$('#say').value)wide(false)},250));
$('#say').addEventListener('keydown',e=>{if(e.isComposing)return;if((e.key==='ArrowDown'||e.key==='ArrowUp')&&list.length){e.preventDefault();point((row+(e.key==='ArrowDown'?1:list.length-1))%list.length)}else if(e.key==='Escape'){e.target.value='';look()}});
$('#hits').addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')e.preventDefault()});
$('#hits').addEventListener('pointermove',e=>{const o=e.target.closest('[role=option]'),n=o?+o.id.slice(4):row;if(n!==row)point(n)});
$('#hits').addEventListener('click',e=>{const o=e.target.closest('[role=option]');if(o)choose(at[o.dataset.to],1)});
$('#form').addEventListener('submit',e=>{e.preventDefault();if(list[row])choose(list[row],1);else $('#say').focus()});
$('#divisions').addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(at[b.dataset.to],1)});

/* touching the map */
const under=e=>{if(!cam)return null;const r=cv.getBoundingClientRect(),X=((e.clientX-r.left-cam.sx)/cam.k+cam.x)*10,Y=((e.clientY-r.top-cam.sy)/cam.k+cam.y)*10;x.setTransform(1,0,0,1,0,0);return S.find(s=>x.isPointInPath(s.p,X,Y))||null};
$('#travel').addEventListener('click',e=>{if(e.target.closest('a,button,input,label,p,h1,h2,form,#divs'))return;const s=under(e);if(s)choose(s)});
$('#travel').addEventListener('pointermove',e=>{if(e.pointerType==='touch'||fly)return;const s=e.target.closest('a,button,input,form')?null:under(e);if(s!==over){over=s;cv.parentNode.style.cursor=s?'pointer':'';ask()}});

/* a picture to keep: the country with one district on it */
async function keep(){const s=pick,c=document.createElement('canvas'),g=c.getContext('2d'),n=by[s.s].n[L];c.width=1080;c.height=1350;g.fillStyle=PETAL;g.fillRect(0,0,1080,1350);
  const k=1.36,ox=1080-COUNTRY.w*k-30,oy=70;g.setTransform(k/10,0,0,k/10,ox,oy);g.lineWidth=8;g.strokeStyle=PETAL;for(const q of S){g.fillStyle=q===s?RED:LAND;g.fill(q.p);g.stroke(q.p)}
  g.setTransform(1,0,0,1,0,0);g.fillStyle=LEAF;g.fontStretch='extra-condensed';g.font='800 62px "Noto Sans Bengali"';g.fillText(t('এবার ঘুরতে যাব','My next trip'),60,985);
  g.font='900 300px "Noto Sans Bengali"';const z=Math.min(200,300*960/g.measureText(n).width);g.font=`900 ${z}px "Noto Sans Bengali"`;g.lineWidth=26;g.lineJoin='round';g.strokeStyle=PETAL;g.strokeText(n,60,985+z*1.05);g.fillStyle=RED;g.fillText(n,60,985+z*1.05);
  g.fillStyle=LEAF;g.font='600 30px "Noto Sans Bengali"';g.fillText('bangladeshdistricts.pages.dev',60,1318);const a=document.createElement('a');a.download=`trip-${s.s}.png`;a.href=c.toDataURL('image/png');a.click()}

/* travel: what happens in each month, and places by what you like to see; the words come from the district pages (tour.js) */
const MONTHS=[['January','জানুয়ারি'],['February','ফেব্রুয়ারি'],['March','মার্চ'],['April','এপ্রিল'],['May','মে'],['June','জুন'],['July','জুলাই'],['August','আগস্ট'],['September','সেপ্টেম্বর'],['October','অক্টোবর'],['November','নভেম্বর'],['December','ডিসেম্বর']];
const KINDS=[['সাগর, সৈকত ও দ্বীপ','Sea, beaches and islands','coxs-bazar/laboni coxs-bazar/stmartin coxs-bazar/inani coxs-bazar/kutubdia','k4'],
  ['হাওর, বিল ও নদী','Haors, beels and rivers','sunamganj/houseboat sylhet/aerial natore/halti sunamganj/niladri sylhet/lalagreen tangail/basulia kurigram/chilmari','k0'],
  ['পাহাড় আর বন','Hills and forests','bandarban/nilachal satkhira/kalagachia sylhet/jaflong tangail/road sunamganj/jadukata sylhet/sada coxs-bazar/himchari coxs-bazar/dulahazra','k1'],
  ['ঐতিহাসিক জায়গা','Old buildings','chapainawabganj/sonamasjid natore/raj tangail/atia chapainawabganj/darasbari natore/uttara tangail/mohera satkhira/sonabaria kurigram/munshibari coxs-bazar/ramu coxs-bazar/adinath','k2'],
  ['গ্রাম ও হাটবাজার','Markets and villages','chapainawabganj/tikoil chapainawabganj/m06 kurigram/boats natore/aloe tangail/path coxs-bazar/nazirartek','k3']];
// the months each place is worth the trip, read from the "when to go" line on its district page
const SEASONS=[['coxs-bazar/laboni',[11,12,1,2]],['coxs-bazar/stmartin',[11,12,1,2,3]],['coxs-bazar/inani',[11,12,1,2]],['coxs-bazar/kutubdia',[11,12,1,2,3]],['coxs-bazar/nazirartek',[11,12,1,2,3,4]],['coxs-bazar/adinath',[2,3]],['coxs-bazar/ramu',[10]],
  ['sunamganj/houseboat',[6,7,8,9,10,12,1,2]],['sylhet/aerial',[7,8,9,10]],['sylhet/sada',[6,7,8,9,10]],['sylhet/bichna',[7,8,9,10]],['natore/halti',[7,8,9]],['natore/jal',[7,8,9,10]],['tangail/basulia',[7,8,9,12]],['sunamganj/niladri',[6,7,8,9]],['sylhet/jaflong',[6,7,8,9,11,12,1,2]],
  ['sylhet/dibir',[11,12,1]],['sylhet/lalagreen',[11,12,1,2,3]],['sunamganj/jadukata',[10,11,12,1,2,3]],['sunamganj/shimul-red',[2,3]],['tangail/road',[11,12,1,2,3]],['satkhira/kalagachia',[11,12,1,2]],['bandarban/sangu',[11,12,1,2]],['kurigram/chilmari',[12,1,2]],['natore/uttara',[12,1,2]],['tangail/mohera',[12,1,2]],['tangail/hemnagar',[12,1,2]],
  ['bandarban/punyah',[4]],['chapainawabganj/tikoil',[4,10]],['chapainawabganj/m06',[5,6,7]]];
const spot=k=>{const[s,img]=k.split('/'),p=TOUR.find(d=>d.s===s)?.places.find(p=>p.img===img);
  return p&&{s,p,href:`${s}/#place=${img}`,pic:`${s}/img/${img==='houseboat'?'haor':img}.webp`}};   // the houseboat picture is a cut-out, not a photograph
const placeCard=k=>{const o=spot(k);return o?card(o.s,o.href,o.pic,by[o.s].n[L],o.p.n[L],o.p.w?o.p.w[L]:''):''};
/* places by what you like: for each kind, three places shown large and said plainly, then the others by name */
const first=s=>s.split(/(?<=[।.]) /)[0];
const spotBig=k=>{const o=spot(k);return o?`<li><a href="${o.href}" target="_blank" rel="noopener"><img src="${o.pic}" alt="" loading="lazy"><h4>${o.p.n[L]}</h4><small>${t(`${by[o.s].n[L]} জেলা`,`${by[o.s].n[L]} district`)}</small><p>${first(o.p.t[L])}</p></a></li>`:''};
const spotName=k=>{const o=spot(k);return o?`<a href="${o.href}" target="_blank" rel="noopener">${o.p.n[L]} <small>${by[o.s].n[L]}</small></a>`:''};
const ABOUT=[['লম্বা সমুদ্রসৈকত, প্রবাল দ্বীপ আর বাতিঘর।','A long sea beach, a coral island and a lighthouse.'],['নৌকায় ঘোরা আর খোলা পানি দেখার জায়গা।','Open water, and places to go by boat.'],['পাহাড়, ঝরনা আর সবুজ বনের জায়গা।','Hills, waterfalls and green forest.'],['পুরোনো মসজিদ, রাজবাড়ি আর জমিদারবাড়ি।','Old mosques, palaces and zamindar houses.'],['আলপনার গ্রাম, আমের বাজার আর গ্রামের হাট।','Painted villages, mango markets and village haats.']];
let month=new Date().getMonth();
const card=(d,href,img,where,head,text)=>`<li><a href="${href}" target="_blank" rel="noopener"><img src="${img}" alt="" loading="lazy"><svg viewBox="${box(at[d])}" aria-hidden="true"><path d="${at[d].d}"/></svg><div><small>${where}</small><h3>${head}</h3><p>${text}</p></div></a></li>`;
const chips=(e,names,on)=>e.innerHTML=names.map((n,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===on}">${n}</button>`).join('');
function tour(){
  chips($('#mpick'),MONTHS.map(m=>m[L]),month);
  $('#mlist').innerHTML=SEASONS.filter(([,m])=>m.includes(month+1)).map(([k])=>placeCard(k)).join('');
  $$('.cards').forEach(e=>e.scrollLeft=0);
  $('#kinds').innerHTML=KINDS.map((k,i)=>{const all=k[2].split(' ');return`<div class="kind ${k[3]}"><h3>${k[1-L]}</h3><p class="what">${ABOUT[i][1-L]}</p><ul>${all.slice(0,3).map(spotBig).join('')}</ul><div class="more-places"><b>${t('আরও দেখতে পারেন','You can also see')}</b>${all.slice(3).map(spotName).join('')}</div></div>`}).join('')}
$('#mpick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;month=+b.dataset.i;tour();$(`#mpick [data-i="${month}"]`).focus({preventScroll:true})});

function speak(){
  document.documentElement.lang=L?'bn':'en';document.title=t('ঘুরতে কোথায় যাবেন? জেলায় জেলায় বাংলাদেশ','Bangladesh, district by district: where to go and what to know');
  $$('[data-bn]').forEach(e=>e.textContent=L?e.dataset.bn:e.dataset.en);
  $('#lang').textContent=L?'English':'বাংলা';$('#lang').lang=L?'en':'bn';look();$('#go').textContent=t('খুঁজুন','Find');
  $('#say').placeholder=t('যেমন কুমিল্লা','e.g. Cumilla');
  cv.setAttribute('aria-label',t('বাংলাদেশের মানচিত্র, চৌষট্টি জেলা','Map of Bangladesh with its 64 districts'));
  $('#open').innerHTML=`<h2>${t(`${num(stops.length)}টি জেলা ঘুরে দেখুন`,`Explore ${stops.length} districts`)}</h2><div class="pieces">${stops.map((d,i)=>{const[l,u,r,b]=d.b,w=r-l,h=b-u;return`<a href="${d.s}/" target="_blank" rel="noopener"${i>11?' hidden':''}><span class="piece" style="--w:${w};--h:${h}"><svg viewBox="${l*10} ${u*10} ${w*10} ${h*10}" aria-hidden="true"><clipPath id="c-${d.s}" clipPathUnits="objectBoundingBox"><path transform="scale(${1/w/10} ${1/h/10}) translate(${-l*10} ${-u*10})" d="${d.d}"/></clipPath><path d="${d.d}"/></svg><img src="${d.pic}" alt="" loading="lazy" style="clip-path:url(#c-${d.s})${d.pos?`;object-position:${d.pos}`:''}"></span><div><h3${by[d.s].n[L].length>11&&document.documentElement.lang==='en'?' class="long"':''}>${by[d.s].n[L]}</h3><p>${d.line[L]}</p></div></a>`}).join('')}</div>${stops.length>12?`<button class="btn dark" id="rest">${t('আরও জেলা দেখুন','Show more districts')}</button>`:''}`;
  $('#rest')?.addEventListener('click',e=>{$$('.pieces a').forEach(a=>a.hidden=false);e.target.remove()});
  $('#count').textContent=t(`গোলাপি বক্সের ${num(stops.length)}টি জেলা এখনই ঘুরে দেখতে পারেন। বাকি জেলার পাতা এখনো তৈরি হয়নি, তবে নামে ক্লিক করলে ম্যাপে দেখতে পাবেন।`,`You can explore the ${stops.length} districts in pink boxes now. The others don't have a page yet, but click a name to see it on the map.`);
  $('#divisions').innerHTML=Object.entries(DIVISIONS).map(([k,n])=>`<div class="div"><h3>${n[L]}</h3><ul>${S.filter(d=>d.v===k).sort((a,b)=>b.a-a.a).map(d=>`<li style="--z:${Math.round(Math.sqrt(d.a)*.92*(innerWidth<=820?.72:1))}">${d.ready?`<a href="${d.s}/" target="_blank" rel="noopener">${by[d.s].n[L]}</a>`:`<button data-to="${d.s}">${by[d.s].n[L]}</button>`}</li>`).join('')}</ul></div>`).join('');
  $('#find').textContent=t('জেলা খুঁজুন','Find a district');tour();answer();divs();sizes();settle();
}
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(w===W&&h===H)return;W=w;H=h;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;sizes();if(fly)travel();else settle();if(cam)draw()}
new ResizeObserver(size).observe(cv);   // the map's own size, not only the window's: text beside it makes it taller or shorter, and a map drawn for another size answers the mouse in the wrong place
addEventListener('resize',size);
const bar=()=>$('#find').hidden=scrollY<H*.6;addEventListener('scroll',bar,{passive:true});
$('#lang').addEventListener('click',()=>{L=L?0:1;try{localStorage.setItem('bd-lang',L)}catch(e){}speak()});
size();bar();speak();document.fonts.ready.then(()=>{sizes();settle()});
}
