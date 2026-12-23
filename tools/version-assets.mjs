// يضيف رقم نسخة (?v=) لكل ملف CSS و JS في الصفحات حسب محتواه، حتى ما يعرض الجوال ملفًا قديمًا من ذاكرته.
// التشغيل بعد أي تعديل:  node tools/version-assets.mjs
// ملف data/listings.js له رقمه الخاص من sync-aqar.mjs، فلا يُلمس هنا.
import fs from 'node:fs';import crypto from 'node:crypto';
const h=p=>crypto.createHash('md5').update(fs.readFileSync(p)).digest('hex').slice(0,8);
let n=0;
for(const f of fs.readdirSync('.').filter(x=>x.endsWith('.html')&&x!=='home-v2.html')){
  const s=fs.readFileSync(f,'utf8');
  const o=s.replace(/((?:href|src)=")(assets\/(?:css|js)\/[^"?]+\.(?:css|js))(?:\?v=[^"]*)?"/g,(m,a,p)=>fs.existsSync(p)?`${a}${p}?v=${h(p)}"`:m);
  if(o!==s){fs.writeFileSync(f,o);n++}
}
console.log('صفحات تحدّثت:',n);
