// node sheet.js out.jpg columns files…   contact sheet on mid blue, so cut-out edges show
const [,,o,c,...f]=process.argv,sharp=require('sharp'),W=480,H=340;
(async()=>{const t=await Promise.all(f.map(async(x,i)=>({input:await sharp(x).resize(W-8,H-8,{fit:'inside'}).toBuffer(),left:i%c*W+4,top:(i/c|0)*H+4})));
const n=f.map((x,i)=>`<text x="${i%c*W+8}" y="${(i/c|0)*H+22}" font-size="18" font-family="Arial" fill="#fff" stroke="#000" stroke-width="3" paint-order="stroke">${x.split('/').pop()}</text>`).join('');
const w=c*W,h=Math.ceil(f.length/c)*H;await sharp({create:{width:w,height:h,channels:3,background:'#1f5fe0'}}).composite([...t,{input:Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${n}</svg>`)}]).jpeg({quality:82}).toFile(o);console.log(o)})();
