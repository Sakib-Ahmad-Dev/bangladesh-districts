// node webp.js in.png out.webp maxWidth [quality]   shrink, trim empty edges of cut-outs, save as webp
const [,,a,b,w,q]=process.argv,sharp=require('sharp');
(async()=>{let s=sharp(a);const m=await s.metadata();if(m.hasAlpha&&!(await s.stats()).isOpaque)s=sharp(await s.trim({threshold:1}).toBuffer());
const o=await s.resize({width:+w,withoutEnlargement:true}).webp({quality:+(q||80),alphaQuality:85,effort:5}).toFile(b);console.log(b,o.width+'x'+o.height,(o.size/1024|0)+' KB')})();
