// The timeline engine. reel.html calls REEL({shots,tags,extra}); render.js calls load(a,b) once and seek(t) for every frame.
// Everything on screen must depend on t alone: several browsers each draw their own stretch of the video.
const $=s=>document.querySelector(s),cl=x=>Math.max(0,Math.min(1,x)),ease=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,out=x=>1-(1-x)**4,soft=x=>x*x*(3-2*x);
let CFG,LINES;const F={};
const LOOK={full:{w:360,h:640,s:1,x:0,y:0,r:0},phone:{w:360,h:640,s:.66,x:61,y:170,r:34},desktop:{w:1280,h:800,s:.2547,x:17,y:175,r:30}};
function REEL(c){CFG=c;c.shots.forEach((s,i)=>{s.id??='shot'+i;s.f??=.45;s.look??='full';s.z=i+1})}
const spot=(e,v)=>typeof v==='number'?v:typeof v==='function'?v(e.w,e.D):(([q,off=90])=>{const n=e.D.querySelector(q);if(!n)throw Error('no '+q+' on '+e.s.page);return n.getBoundingClientRect().top+e.w.__scrollY()-off})([].concat(v));
// keyframes [time,place]; places are looked up live so a page that changes height does not make the picture jump
const along=(k,t,g=v=>v)=>{if(t<=k[0][0])return g(k[0][1]);for(let i=1;i<k.length;i++)if(t<=k[i][0]){const a=g(k[i-1][1]),b=g(k[i][1]);return a+(b-a)*soft((t-k[i-1][0])/(k[i][0]-k[i-1][0]))}return g(k.at(-1)[1])};
async function load(a,b){
  LINES=await(await fetch('lines.json')).json();
  $('#cap').innerHTML=LINES.map(l=>`<div class="c ${l.look||''}">${l.text}</div>`).join('');$('#tags').innerHTML=(CFG.tags||[]).map(t=>`<div class="tag">${t[2]}</div>`).join('');
  await Promise.all(CFG.shots.map(s=>{if(s.el){F[s.id]={s,d:$(s.el)};return}
    if(s.from>b||s.to<a)return;
    return new Promise(res=>{const L={...LOOK[s.look],...s},d=document.createElement('div'),f=document.createElement('iframe');d.className='l '+(s.look==='full'?'':'dev');f.width=L.w;f.height=L.h;f.src='/'+s.page.replace(/^\//,'');d.append(f);document.body.insertBefore(d,$('#topshade'));
      f.onload=async()=>{const D=f.contentDocument,w=f.contentWindow,st=D.createElement('style');st.textContent='*{transition:none!important;scroll-behavior:auto!important}::-webkit-scrollbar{display:none}'+(s.hide?s.hide+'{display:none!important}':'')+(s.css||'');D.head.append(st);
        D.querySelectorAll('[loading=lazy]').forEach(i=>i.loading='eager');await new Promise(r=>setTimeout(r,s.wait??700));await D.fonts.ready;await Promise.all([...D.images].map(i=>Promise.race([i.decode().catch(()=>{}),new Promise(r=>setTimeout(r,6000))])));
        F[s.id]={s,L,d,f,w,D,done:0};res()}})}));
  await document.fonts.ready;
}
function seek(t){
  let shade=0,back=document.querySelectorAll('.l');
  for(const g of Object.values(F)){const s=g.s,i=cl((t-s.from)/s.f+(s.from<=0?1:0));
    const covered=CFG.shots.some(o=>o.z>s.z&&o.look==='full'&&!o.el&&o.from>s.from&&o.from+o.f<=s.to+.001);
    const o=(t<s.from||t>s.to)?0:soft(i)*(covered?1:soft(cl((s.to-t)/s.f+(s.last?1:0))));
    g.d.style.opacity=o;g.d.style.visibility=o>.003?'visible':'hidden';g.d.style.zIndex=s.z;
    if(!s.el){const L=g.L,rise=s.look==='full'?0:(1-out(cl((t-s.from)/.9)))*400,m=s.move?s.move(t):{};g.d.style.transform=`translate(${(m.x??L.x)}px,${(m.y??L.y)+rise}px) scale(${m.s??L.s})`;g.d.style.borderRadius=(m.r??L.r)+'px';
      if(t>=s.from-.1&&t<=s.to+.1){g.w.__tick?.(t);const acts=s.act||[];while(g.done<acts.length&&acts[g.done][0]<=t)acts[g.done++][1](g.w,g.D);
        if(s.scroll){g.w.scrollTo(0,along(s.scroll,t,v=>spot(g,v)));g.w.dispatchEvent(new g.w.Event('scroll'))}
        g.w.__step(s.live?t*1000+10000:null);g.D.getAnimations().forEach(a=>{a.pause();a.currentTime=t*1000+3000});g.D.querySelectorAll('video').forEach(v=>{v.pause();v.currentTime=t%(v.duration||1)})}}
    if(s.look==='full'&&!s.el)shade=Math.max(shade,o)}
  $('#topshade').style.cssText=`opacity:${shade};visibility:visible;z-index:90`;
  document.querySelectorAll('.c').forEach((e,i)=>{const[a,b]=when(LINES[i]),o=soft(cl((t-a)/.3))*soft(cl((b-t)/.3));e.style.opacity=o;e.style.transform=`translateY(${(1-out(cl((t-a)/.5)))*16}px)`});
  document.querySelectorAll('.tag').forEach((e,i)=>{const[a,b]=CFG.tags[i];e.style.opacity=soft(cl((t-a)/.3))*soft(cl((b-t)/.3))});
  CFG.extra?.(t);
  document.documentElement.scrollTop=document.body.scrollTop=0;back.forEach(e=>e.scrollTop=e.scrollLeft=0); // a click inside a page can scroll the stage
}
// when a caption shows: "show" if given, else around the spoken words
const when=l=>l.show||[l.at-.1,l.at+(l.say?l.say[1]-l.say[0]:2)+.35];
