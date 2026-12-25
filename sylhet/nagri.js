// Bangla or English letters to Sylheti Nagri, one letter at a time. Approximate on purpose: Nagri has 32 letters, Bangla has more.
const NAGRI=(()=>{
const o=Object.fromEntries(['অꠅ','আꠀ','ইꠁ','ঈꠁ','উꠃ','ঊꠃ','এꠄ','ঐꠅꠂ','ওꠅ','ঔꠅꠃ','ঋꠞꠤ',
 'কꠇ','খꠈ','গꠉ','ঘꠊ','ঙꠋ','ংꠋ','চꠌ','ছꠍ','জꠎ','যꠎ','ঝꠏ','ঞꠘ','টꠐ','ঠꠑ','ডꠒ','ঢꠓ','ণꠘ','তꠔ','ৎꠔ','থꠕ','দꠖ','ধꠗ','নꠘ','পꠙ','ফꠚ','বꠛ','ভꠜ','মꠝ','রꠞ','লꠟ','শꠡ','ষꠡ','সꠡ','হꠢ','\u09dcꠠ','\u09ddꠠ',
 'াꠣ','িꠤ','ীꠤ','ুꠥ','ূꠥ','েꠦ','োꠧ','ৈꠂ','ৌꠃ','ৃ꠆ꠞꠤ','্꠆'].map(s=>[s[0],s.slice(1)]));
const free={'া':'ꠀ','ি':'ꠁ','ী':'ꠁ','ু':'ꠃ','ূ':'ꠃ','ে':'ꠄ','ো':'ꠅ'},C='[ক-হড়ঢ়]';
function bn(s){
  s=s.normalize('NFC').replace(/ড\u09bc/g,'\u09dc').replace(/ঢ\u09bc/g,'\u09dd').replace(/য\u09bc|\u09df/g,'Y').replace(/ো/g,'ো').replace(/ৌ/g,'ৌ').replace(/[ঁঃ\u200c\u200d]/g,'');
  s=s.replace(/(^|\s)ক্ষ/g,'$1খ').replace(/ক্ষ/g,'ক্খ').replace(/জ্ঞ/g,'গ')
     .replace(/(^|\s)([ক-হ])্[যব]/g,'$1$2').replace(/([ক-হ])্য/g,'$1্$1').replace(/([ক-লশ-হ])্ব/g,(m,a)=>a==='ম'?m:a+'্'+a).replace(/র্Y/g,'র্জ');
  s=s.replace(/Y([ািীুূেো])/g,(m,v)=>free[v]).replace(/Y/g,'ꠄ');
  return[...s].map(c=>o[c]??c).join('')}
// English: the longest match wins. Vowels become signs after a consonant, letters elsewhere
const K=[['chh','ꠍ'],['kh','ꠈ'],['gh','ꠊ'],['ch','ꠌ'],['jh','ꠏ'],['th','ꠕ'],['dh','ꠗ'],['ph','ꠚ'],['bh','ꠜ'],['sh','ꠡ'],['ng','ꠋ'],['ck','ꠇ'],['b','ꠛ'],['c','ꠇ'],['d','ꠖ'],['f','ꠚ'],['g','ꠉ'],['h','ꠢ'],['j','ꠎ'],['k','ꠇ'],['l','ꠟ'],['m','ꠝ'],['n','ꠘ'],['p','ꠙ'],['q','ꠇ'],['r','ꠞ'],['s','ꠡ'],['t','ꠔ'],['v','ꠜ'],['w','ꠅ'],['x','ꠇ꠆ꠡ'],['z','ꠎ']];
const V=[['aa','ꠣ','ꠀ'],['ee','ꠤ','ꠁ'],['oo','ꠥ','ꠃ'],['ou','ꠃ','ꠅꠃ'],['ai','ꠣꠁ','ꠀꠁ'],['oy','ꠄ','ꠅꠄ'],['a','ꠣ','ꠀ'],['e','ꠦ','ꠄ'],['i','ꠤ','ꠁ'],['o','ꠧ','ꠅ'],['u','ꠥ','ꠃ'],['y','ꠤ','ꠁ']];
function en(s){
  s=s.toLowerCase();let r='',after=0,last='';
  while(s){
    let k=K.find(x=>s.startsWith(x[0])),v=V.find(x=>s.startsWith(x[0]));
    if(k&&!(k[0]==='ng'&&/^ng[aeiou]/.test(s)&&0)){r+=after&&last===k[1]?'꠆'+k[1]:k[1];last=k[1];after=1;s=s.slice(k[0].length)}
    else if(v){r+=after?v[1]:v[2];after=0;last='';s=s.slice(v[0].length)}
    else{r+=s[0];after=0;last='';s=s.slice(1)}}
  return r}
return s=>/[\u0980-\u09ff]/.test(s)?bn(s):en(s)})();
if(typeof module!=='undefined')module.exports=NAGRI;
