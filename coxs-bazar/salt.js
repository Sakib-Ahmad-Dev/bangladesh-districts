// One salt pan seen from above, worked in five steps. Drag across it, or press the button.
(()=>{
const{$,$$,num,calm}=BD,cv=$('#salt'),g=cv.getContext('2d'),W=800,H=600,IN=46;
const STEPS=[
 {n:["Level","সমান করা"],h:["Level the ground","মাটি সমান করুন"],t:["Spade and ladder first, then a heavy roller. Drag left and right across the pan.","আগে কোদাল আর মই, তারপর ভারী রোলার। খোপের ওপর ডানে-বাঁয়ে টানুন।"],a:["Roll it","রোলার চালান"]},
 {n:["Polythene","পলিথিন"],h:["Lay the black polythene","কালো পলিথিন বিছান"],t:["The black sheet keeps the salt clean and gets more from each pan. Drag to unroll it.","কালো পলিথিনে লবণ পরিষ্কার থাকে, ফলনও বেশি হয়। টেনে বিছিয়ে দিন।"],a:["Unroll","বিছিয়ে দিন"]},
 {n:["Brine","নোনা জল"],h:["Let the salt water in","নোনা জল ঢোকান"],t:["It has already stood in other pans and grown saltier. Open the channel.","আগের খোপগুলোতে থেকে পানি আরও নোনা হয়েছে। এবার নালা খুলে দিন।"],a:["Open the channel","নালা খুলুন"]},
 {n:["Sun","রোদ"],h:["Wait for the sun","রোদের অপেক্ষা"],t:["Each press is two days of sun.","প্রতি চাপে দুই দিনের রোদ।"],a:["Two days of sun","দুই দিন রোদ দিন"]},
 {n:["Gather","তোলা"],h:["Gather the salt","লবণ তুলুন"],t:["Drag across the pan to pull the salt into a heap.","খোপের ওপর টেনে টেনে লবণ এক জায়গায় জড়ো করুন।"],a:["Gather","লবণ তুলুন"]}];
let s=0,p=0,day=0,note=null,wet=0,show=[0,0];
const rnd=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5;return x-Math.floor(x)};
const DOTS=[...Array(900)].map((_,i)=>[IN+rnd(i,1)*(W-2*IN),IN+rnd(i,2)*(H-2*IN),rnd(i,3),rnd(i,4)]);

function draw(){
  const x0=IN,y0=IN,w=W-2*IN,h=H-2*IN,level=s>0?1:p,sheet=s>1?1:s===1?p:0,water=s>3?0:s===3?Math.max(.06,1-day/14):s===2?p:0,
    salt=s===3?Math.max(0,Math.min(1,(day-5)/9)):s>3?1:0,got=s===4?p:s>4?1:0;
  g.fillStyle='#8d6b4c';g.fillRect(0,0,W,H);
  g.fillStyle='#a9855f';g.fillRect(14,14,W-28,H-28);
  g.fillStyle='#b4967a';g.fillRect(x0,y0,w,h);
  for(const[x,y,a,b]of DOTS.slice(0,520)){if(a<level*1.05)continue;g.fillStyle=b<.5?'#8f7056':'#c9ae92';g.beginPath();g.ellipse(x,y,6+a*14,4+b*9,b*3,0,7);g.fill()}
  if(s===0&&p>0&&p<1){const rx=x0+w*((p*5)%1);g.fillStyle='#5d5a55';g.fillRect(rx-18,y0-10,36,h+20);g.fillStyle='#86827b';g.fillRect(rx-10,y0-10,8,h+20)}
  if(sheet){const sw=w*sheet;g.fillStyle='#23262a';g.fillRect(x0,y0,sw,h);g.fillStyle='#33383d';for(let i=1;i<7;i++){const x=x0+i*w/7;if(x<x0+sw)g.fillRect(x,y0,3,h)}
    if(sheet<1){g.fillStyle='#4a5056';g.beginPath();g.roundRect(x0+sw-16,y0-8,32,h+16,16);g.fill()}}
  if(water>0){g.fillStyle=`rgba(91,163,160,${.2+water*.55})`;g.fillRect(x0,y0,w,h);g.strokeStyle=`rgba(214,240,238,${water*.5})`;g.lineWidth=3;
    for(let i=0;i<9;i++){const y=y0+30+i*56,d=rnd(i,9)*200;g.beginPath();g.moveTo(x0+40+d,y);g.quadraticCurveTo(x0+90+d,y-9,x0+150+d,y);g.stroke()}}
  if(salt>0){ // crystals; while gathering, they leave the left side first and pile at the right
    const edge=x0+w*got;g.fillStyle=`rgba(240,244,244,${salt*.55})`;g.fillRect(edge,y0,x0+w-edge,h);
    for(const[x,y,a,b]of DOTS){if(a>salt||x<edge)continue;g.fillStyle=b<.3?'#dfe9ea':'#fff';const r=3+b*8*salt;g.save();g.translate(x,y);g.rotate(a*6);g.fillRect(-r/2,-r/2,r,r);g.restore()}
    if(got>0){const n=Math.min(1,Math.max(.15,(day-5)/9)),R=(40+90*got)*(.55+.45*n),cx=W-IN-R*.8,cy=H/2;
      g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(cx+14,cy+18,R,R*.92,0,0,7);g.fill();
      const gr=g.createRadialGradient(cx-R*.3,cy-R*.35,4,cx,cy,R);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#c9d6da');g.fillStyle=gr;g.beginPath();g.ellipse(cx,cy,R,R*.92,0,0,7);g.fill()}}
  if(wet>0){g.strokeStyle=`rgba(190,220,235,${wet})`;g.lineWidth=3;for(const[x,y]of DOTS.slice(0,220)){g.beginPath();g.moveTo(x,y);g.lineTo(x-9,y+26);g.stroke()}}
}
function say(){
  const t=BD.t,st=STEPS[Math.min(s,4)],done=s>4;
  $$('#steps li').forEach((li,i)=>{li.textContent=t(STEPS[i].n);li.className=i<s?'done':i===s?'on':''});
  $('#stitle').textContent=done?t(["Your salt is in","লবণ ঘরে উঠল"]):t(st.h);
  let x=done?(day>=12?t(["Full crystals and a big heap: this is what a patient farmer gets.","পুরো দানা, বড় স্তূপ: ধৈর্য ধরলে চাষি এমনই পান।"]):t(["It worked, but the heap is small. Twelve to fifteen days gives better salt.","হলো, তবে স্তূপ ছোট। বারো থেকে পনেরো দিন দিলে লবণ ভালো হয়।"])):t(st.t);
  if(s===3&&day>=6)x=day<12?t(["Crystals are forming. You can gather now, or wait for better salt.","দানা বাঁধছে। এখনই তুলতে পারেন, ভালো লবণ চাইলে আরও অপেক্ষা করুন।"]):t(["The pan is white. Time to gather.","খোপ সাদা হয়ে গেছে। এবার তোলার পালা।"]);
  $('#stext').textContent=note?t(note):x;
  $('#act').textContent=done?t(["Farm it again","আবার চাষ করুন"]):s===3&&day>=14?t(["Gather the salt","লবণ তুলুন"]):t(st.a);
  const r=$('#rain');r.textContent=s===3&&day>=8&&day<14?t(["Gather now","এখনই তুলুন"]):t(["Let it rain","বৃষ্টি নামান"]);r.hidden=!(s===2||s===3);
  $('#day').textContent=s===3||s>3?(BD.L?`${num(day)} দিন`:`Day ${day}`):'';
  draw()}
function step(){s++;p=0}
function push(d){ // work done on the pan in steps 1, 2, 3 and 5
  if(s===3||s>4)return;note=null;p=Math.min(1,p+d);if(p>=1){step();if(s===3)day=0}say()}
$('#act').addEventListener('click',()=>{note=null;
  if(s>4){s=0;p=0;day=0}else if(s===3){if(day>=14){step()}else day+=2}else{push(s===4?.34:.36);return}
  say()});
$('#rain').addEventListener('click',()=>{
  if(s===3&&day>=8&&day<14){note=null;step();say();return}
  note=["Rain! The brine is spoilt. Drain it, mend the ridges, smooth the bed and refill: three to five days lost.","বৃষ্টি! নোনা জল নষ্ট। পানি সরিয়ে, আইল সারিয়ে, মাটি সমান করে আবার ভরতে হবে: তিন থেকে পাঁচ দিন গেল।"];
  s=2;p=0;day=0;wet=.9;say();
  const fade=()=>{wet=calm?0:wet-.012;draw();if(wet>0)requestAnimationFrame(fade)};calm?setTimeout(fade,900):fade()});
let last=null;
cv.addEventListener('pointerdown',e=>{last=[e.clientX,e.clientY];try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!last)return;const d=Math.abs(e.clientX-last[0])+Math.abs(e.clientY-last[1])/3;last=[e.clientX,e.clientY];if(d)push(d/(cv.clientWidth*(s===0?5:2.5)))});
for(const k of['pointerup','pointercancel'])cv.addEventListener(k,()=>last=null);
BD.say(()=>{cv.setAttribute('aria-label',BD.L?'লবণের খোপ, ওপর থেকে দেখা':'A salt pan seen from above');say()});
})();
