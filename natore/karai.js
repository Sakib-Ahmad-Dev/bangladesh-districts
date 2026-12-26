// The sweetmaker's pan, seen from above and drawn on a canvas: iron, a wooden paddle, and a few thousand crumbs of chhana that move when stirred.
// KARAI(canvas,{t}) → {t, stir(angle), draw(), size(), blade}. t is minutes on the fire: 0 is wet white chhana, 40 to 45 is right, 60 is brown.
const KARAI=(cv,o={})=>{
const x=cv.getContext('2d'),S={t:o.t||0,a:o.a??-2.3,reach:o.reach??.62,paddle:o.paddle!==false},B=.79,TAU=Math.PI*2;   // B: how far the chhana reaches, the outer iron edge being 1
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const N=o.n||2600,C=Array.from({length:N},()=>({r:Math.sqrt(rnd())*B*.985,a:rnd()*TAU,s:.55+rnd()*rnd()*1.5,k:rnd()*8|0,w:rnd()*TAU})).sort((p,q)=>p.s-q.s);
const mix=(p,q,k)=>p.map((v,i)=>Math.round(v+(q[i]-v)*k)),css=c=>`rgb(${c})`,at=(st,t)=>{for(let i=1;i<st.length;i++)if(t<=st[i][0])return mix(st[i-1][1],st[i][1],(t-st[i-1][0])/(st[i][0]-st[i-1][0]));return st[st.length-1][1]};
const LIGHT=[[0,[255,255,253]],[40,[255,250,234]],[46,[255,246,220]],[60,[226,170,96]]],MID=[[0,[250,250,244]],[40,[250,240,212]],[46,[247,232,194]],[60,[190,124,58]]],DARK=[[0,[232,234,224]],[40,[226,205,160]],[46,[216,188,138]],[60,[110,62,26]]];
let W=0,R=0,sp=[],made=-1;
function sprites(){const m=Math.round(S.t);if(m===made&&sp.length)return;made=m;const L=css(at(LIGHT,S.t)),M=css(at(MID,S.t)),D=css(at(DARK,S.t)),q=Math.max(16,Math.round(R*.07));seed=99;
  sp=Array.from({length:8},()=>{const c=document.createElement('canvas');c.width=c.height=q;const g=c.getContext('2d'),n=7,p=Array.from({length:n},(_,i)=>{const a=i/n*TAU,r=q*(.27+rnd()*.13);return[q/2+Math.cos(a)*r,q/2+Math.sin(a)*r]});
    const blob=(dx,dy,f)=>{g.beginPath();for(let i=0;i<=n;i++){const u=p[i%n],v=p[(i+1)%n],mx=(u[0]+v[0])/2+dx,my=(u[1]+v[1])/2+dy;i?g.quadraticCurveTo(u[0]+dx,u[1]+dy,mx,my):g.moveTo(mx,my)}g.fillStyle=f;g.fill()};
    blob(q*.05,q*.07,D);blob(0,0,M);g.save();g.clip();g.translate(-q*.07,-q*.08);blob(0,0,L);g.restore();return c})}
function size(){const b=cv.clientWidth,d=Math.min(devicePixelRatio||1,2),w=Math.min(2200,Math.round(b*d));if(!w)return;if(w!==W){W=w;cv.width=cv.height=w;R=w*.42;made=-1}draw()}
function draw(){if(!W)return;sprites();const c=W/2;x.clearRect(0,0,W,W);x.save();x.translate(c,c);
  const disc=(r,f)=>{x.beginPath();x.arc(0,0,r*R,0,TAU);x.fillStyle=f;x.fill()};
  // two ring handles, then the iron
  for(const s of[-1,1]){x.beginPath();x.ellipse(s*R*1.045,0,R*.095,R*.15,0,0,TAU);x.lineWidth=R*.036;x.strokeStyle='#1b1816';x.stroke();x.lineWidth=R*.009;x.strokeStyle='#57504a';x.stroke()}
  let g=x.createLinearGradient(-R,-R,R,R);g.addColorStop(0,'#5a524b');g.addColorStop(.35,'#2a2623');g.addColorStop(1,'#0f0d0c');disc(1,g);
  g=x.createRadialGradient(0,0,R*.72,0,0,R*.965);g.addColorStop(0,'#0c0a09');g.addColorStop(.7,'#26211e');g.addColorStop(1,'#3b342f');disc(.965,g);
  x.beginPath();x.arc(0,0,R*.9,.35,1.35);x.lineWidth=R*.02;x.lineCap='round';x.strokeStyle='rgba(255,235,210,.13)';x.stroke();
  // chhana
  const wet=Math.max(0,1-S.t/34);x.beginPath();for(let i=0;i<=90;i++){const a=i/90*TAU,r=R*(B+.012*Math.sin(a*7+1)+.009*Math.sin(a*13));x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fillStyle=css(at(MID,S.t));x.fill();
  const q=sp[0].width;x.globalAlpha=.55+.45*(1-wet);
  for(const p of C){const s=p.s*(.62+.5*(1-wet)),px=Math.cos(p.a)*p.r*R,py=Math.sin(p.a)*p.r*R;x.setTransform(Math.cos(p.w)*s,0,0,s*(Math.cos(p.w)<0?-1:1)*(Math.cos(p.w)<0?-1:1),c+px,c+py);x.drawImage(sp[p.k],-q/2,-q/2)}
  x.setTransform(1,0,0,1,c,c);x.globalAlpha=1;
  if(wet>0){x.beginPath();x.arc(0,0,R*B*.99,0,TAU);x.fillStyle=`rgba(255,255,255,${.62*wet})`;x.fill();x.lineCap='round';for(let i=0;i<5;i++){x.beginPath();x.arc(0,0,R*(.2+i*.13),S.a*.4+i*1.4,S.a*.4+i*1.4+.9);x.lineWidth=R*.012;x.strokeStyle=`rgba(190,200,190,${.5*wet})`;x.stroke()}}
  if(S.paddle){const px=Math.cos(S.a)*S.reach*R,py=Math.sin(S.a)*S.reach*R,ang=Math.atan2(py,px)+.18;x.translate(px,py);x.rotate(ang);
    const len=R*(1.17-S.reach),wood=(dx,dy,f)=>{x.save();x.translate(dx,dy);x.fillStyle=f;x.beginPath();x.moveTo(-R*.2,-R*.05);x.quadraticCurveTo(-R*.23,0,-R*.2,R*.05);x.quadraticCurveTo(-R*.02,R*.075,R*.07,R*.024);x.lineTo(len,R*.02);x.quadraticCurveTo(len+R*.03,0,len,-R*.02);x.lineTo(R*.07,-R*.024);x.quadraticCurveTo(-R*.02,-R*.075,-R*.2,-R*.05);x.fill();x.restore()};
    x.save();x.rotate(-ang);x.translate(R*.02,R*.03);x.rotate(ang);wood(0,0,'rgba(40,20,5,.28)');x.restore();wood(0,0,'#a8692c');x.save();x.beginPath();x.rect(-R*.3,-R*.1,len+R*.4,R*.096);x.clip();wood(0,0,'#c98a45');x.restore();
    x.strokeStyle='rgba(90,48,14,.45)';x.lineWidth=Math.max(1,R*.003);for(const y of[-.012,.006,.018]){x.beginPath();x.moveTo(-R*.15,y*R*1.6);x.quadraticCurveTo(0,y*R,len*.8,y*R*.6);x.stroke()}}
  x.restore()}
// turn the paddle by d radians: what lies near the blade goes with it, the rest follows slowly
function stir(d){S.a+=d;const bx=Math.cos(S.a)*S.reach,by=Math.sin(S.a)*S.reach;for(const p of C){const dx=Math.cos(p.a)*p.r-bx,dy=Math.sin(p.a)*p.r-by,k=Math.exp(-(dx*dx+dy*dy)*16);p.a+=d*(.1+.75*k);p.w+=d*k*3;p.r=Math.min(B*.985,Math.max(.01,p.r+(Math.sin(p.w*5+p.a*3)*.03)*k*Math.abs(d)*2.4))}}
S.size=size;S.draw=draw;S.stir=stir;new ResizeObserver(size).observe(cv);size();return S};
