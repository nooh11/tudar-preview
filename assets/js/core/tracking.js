/* تُدار العقارات — tudar.sa
   التتبع (Google Tag Manager). كل الأحداث تُرسل إلى dataLayer، ومنها يقرأها GTM:
     generate_lead    عند إرسال نموذج «أخبرنا عن عقارك» في صفحة free-inspection (form_name: "free_inspection")
     calculator_used  أول ما يغيّر الزائر أي إجابة في الحاسبة
     whatsapp_click   عند الضغط على أي زر واتساب، ومنه إرسال نموذج واتساب في نافذة العقار والحاسبة (core/leads.js)
     phone_click      عند الضغط على أي رقم اتصال
     consent_granted  عند تفعيل القياس: تلقائيًا في رأس كل صفحة ما دام الزائر ما ضغط «رفض»
   مصدر الزيارة: معاملات utm_* من رابط الإعلان. وإن لم تكن في الرابط: رمز نقرة المنصة، أو التطبيق، أو الموقع الذي جاء منه الزائر.
   يُحفظ للجلسة، ويُرسل مع كل طلب عميل (core/leads.js)، ويكتبه كود الجدول في عمود «المصدر». */
function track(ev,data){try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ev},data||{}))}catch(e){}}
(()=>{
  try{
    const q=new URLSearchParams(location.search),o={};
    ["utm_source","utm_medium","utm_campaign","utm_term","utm_content"].forEach(k=>{const v=q.get(k);if(v)o[k]=v.slice(0,100)});
    /* رمز النقرة تضيفه منصة الإعلان للرابط وحدها. نحفظ اسمه فقط (ttclid = تيك توك)، لا قيمته */
    const keys=[...q.keys()].map(k=>k.toLowerCase()),c=["gclid","gbraid","wbraid","ttclid","sccid","twclid","msclkid","fbclid"].find(k=>keys.includes(k));
    if(c)o.src_click=c;
    if(!Object.keys(o).length&&sessionStorage.getItem("tdr_utm"))return;   /* صفحة ثانية في نفس الزيارة: المصدر محفوظ */
    const a=[["instagram",/Instagram/],["facebook",/FBAN|FBAV/],["snapchat",/Snapchat/],["tiktok",/TikTok|musical_ly|trill|Bytedance/i],["x",/Twitter/]].find(x=>x[1].test(navigator.userAgent));
    if(a)o.src_app=a[0];
    const host=h=>h.replace(/^www\./,""),r=document.referrer?host(new URL(document.referrer).hostname):"";
    if(r!==host(location.hostname))o.src_ref=r;   /* فارغ = دخول مباشر */
    o.landing_page=location.pathname;sessionStorage.setItem("tdr_utm",JSON.stringify(o));
  }catch(e){}
})();
/* من ضغط «رفض» لا نرسل مصدر زيارته مع طلبه (سياسة الخصوصية) */
function utmData(){try{return localStorage.getItem("tdr_consent")==="denied"?{}:JSON.parse(sessionStorage.getItem("tdr_utm")||"{}")}catch(e){return {}}}
document.addEventListener("click",e=>{
  const w=e.target.closest('a[href*="wa.me"],[data-waq]');
  if(w){track("whatsapp_click",{link_text:(w.textContent||w.getAttribute("aria-label")||"").trim().slice(0,40),page:document.body.dataset.page||""});return}
  const t=e.target.closest('a[href^="tel:"]');
  if(t)track("phone_click",{page:document.body.dataset.page||""});
},true);
