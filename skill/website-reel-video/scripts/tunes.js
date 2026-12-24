// Two original tunes, fitted to the length of the video. Each writes "time status d1 d2" lines for synth.
const fs=require('fs');module.exports=(kind,SEC,gaps,file)=>{let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,E=[],folk=kind==='folk';
 const prog=(c,p,vol,pan)=>E.push([0,0xC0+c,p,0],[0,0xB0+c,7,vol],[0,0xB0+c,10,pan],[0,0xB0+c,91,50]);
 const n=(t,c,m,v,d)=>{const a=t<.02?0:Math.max(0,t+(rnd()-.5)*.014);if(a>=SEC-.3)return;E.push([a,0x90+c,m,Math.max(1,Math.min(127,v+(rnd()-.5)*9|0))],[Math.min(SEC-.2,a+d),0x80+c,m,0])};
 const bars=Math.max(3,Math.round(SEC/(240/(folk?104:80)))),bar=SEC/bars,B=bar/4,fl=t=>gaps.some(g=>t<g[1]&&t+bar>g[0]);
 const roots=folk?[38,43,38,45]:[38,35,43,45],high=folk?[[78,81,78],[74,79,83],[81,78,86],[76,81,85]]:[[78,81,86],[78,74,81],[79,83,81],[81,76,81]];
 for(const[a,b]of gaps){const k=[1,.5,.5,1.5];let t=a,i=0;while(t<b-.35&&i<6){const d=Math.min(k[i%4]*(folk?B:B*.8),b-t);n(t,3,high[Math.floor(t/bar)%4][i%3],folk?78:74,d);t+=d;i++}}
 if(!folk){prog(0,24,100,52);prog(1,48,62,64);prog(2,0,74,78);prog(3,73,72,70);prog(4,32,92,64);
  const C=[[50,57,62,66],[47,54,62,66],[50,55,59,67],[52,57,61,64]],P=[0,1,2,3,2,1,2,1],M=[[78,76,74],[74,73,71],[71,74,76],[76,73,69]];
  for(let b=0;b<bars;b++){const t=b*bar,r=roots[b%4],c=C[b%4];if(b===bars-1){[38,50,57,62,66,74].forEach((m,i)=>n(t+i*.04,0,m,66,2.6));n(t,4,38,70,2.4);[50,57,62,66].forEach(m=>n(t,1,m,50,2.2));break}
   P.forEach((k,i)=>n(t+i*B/2,0,c[k],i%4?58:74,B*1.4));if(b>0){n(t,4,r,b<4?60:74,B*2.6);n(t+2.5*B,4,r+(b%4===3?0:7),52,B*1.3)}if(b>1)c.forEach(m=>n(t,1,m,b>bars*.6?58:46,bar*.97));if(b>3&&!fl(t))M[b%4].forEach((m,i)=>n(t+[0,1.5,3][i]*B,2,m,50,B*1.4))}}
 else{prog(0,104,84,48);prog(1,25,78,84);prog(4,32,98,64);prog(3,73,72,64);E.push([0,0xB9,7,92]);
  const C=[[62,66,69],[59,62,67],[62,66,69],[61,64,69]],M=[[[0,74],[1,78],[1.5,76],[2,74],[3,69]],[[0,71],[1,74],[1.5,71],[2,69],[3,67]],[[0,69],[.5,71],[1,74],[2,78],[3,76]],[[0,76],[1,73],[2,69],[3,71],[3.5,73]]];
  for(let b=0;b<bars;b++){const t=b*bar,r=roots[b%4],c=C[b%4];if(b===bars-1){[50,57,62,66,69].forEach((m,i)=>n(t+i*.02,1,m,84,2));n(t,0,74,84,2);n(t,4,38,90,2);n(t,9,64,90,.3);break}
   [0,1.5,2,3,3.5].forEach((q,i)=>c.forEach((m,k)=>n(t+q*B+k*.012,1,m,i%2?46:62,B*.8)));if(b>1){n(t,4,r,84,B*1.3);n(t+1.5*B,4,r,60,B*.5);n(t+2*B,4,r+7,74,B*1.2);n(t+3.5*B,4,r+5,54,B*.4)}
   if((b%8<4||b>bars*.7)&&!fl(t))M[b%4].forEach(([q,m])=>n(t+q*B,0,m,70,B*.95));if(b>1)[[0,64,92],[.75,63,50],[1,62,62],[1.5,63,74],[2,64,80],[2.5,63,56],[3,62,64],[3.5,63,78]].forEach(([q,m,v])=>n(t+q*B,9,m,v,.2));for(let i=0;i<8;i++)n(t+i*B/2,9,70,i%2?52:34,.1)}}
 fs.writeFileSync(file,E.map(e=>e[0].toFixed(4)+' '+e.slice(1).join(' ')).join('\n'))};
