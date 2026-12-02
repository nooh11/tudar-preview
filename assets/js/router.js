/* تُدار العقارات — tudar.sa
   تشغيل الصفحة الحالية. كل صفحة ملف HTML مستقل (index.html، property-management.html ...)،
   واسم الصفحة الحالية في <body data-page="...">. الروابط بين الصفحات روابط عادية.
   الانتقال للصفحة التالية يكون من بطاقة «الصفحة التالية» أسفل كل صفحة فقط، ولا ينتقل الموقع وحده عند مواصلة التمرير. */
const app=document.getElementById("app");
const cur=document.body.dataset.page||"";
function paintRange(el){if(el&&el.type==="range")el.style.setProperty("--f",((el.value-el.min)/(el.max-el.min)*100)+"%")}
document.addEventListener("input",e=>paintRange(e.target));
/* تفعيل الحركات والأجزاء التفاعلية في الصفحة الحالية */
function initPage(){
  paintLogos(app);
  if(document.getElementById("mq"))initMarquee();
  if(app.firstElementChild){FX.page(app.firstElementChild);XP.scenes(app.firstElementChild)}
  if(cur==="projects")initListings();
  if(cur==="calculator")initCalc();
  if(cur==="free-inspection")initForm();
}
/* زر التصفية: يحدّث حالة صفه فقط، والصفان (البيع/الإيجار والمدينة، ونوع العقار) يعملان معًا */
function pressIn(row,btn){row.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",c===btn))}
document.addEventListener("click",e=>{
  const lf=e.target.closest("[data-lf],[data-lt]");
  if(lf){const row=lf.closest(".frow")||lf.parentElement;pressIn(row,lf);
    if(lf.dataset.lf!==undefined)LF.lf=lf.dataset.lf;else LF.lt=lf.dataset.lt;
    renderListings();return}
  if(e.target.closest("#lmore")){moreListings();return}
  const g=e.target.closest("[data-grp]");
  if(g){openGroup(+g.dataset.grp,g);return}
  const o=e.target.closest("[data-open]");
  if(o){openDetail(+o.dataset.open,o);return}
  const hs=e.target.closest(".hs");
  if(hs){const was=hs.getAttribute("aria-expanded")==="true";document.querySelectorAll(".hs").forEach(x=>x.setAttribute("aria-expanded","false"));hs.setAttribute("aria-expanded",String(!was));return}
  const pj=e.target.closest("[data-proj]");
  if(pj){openProject(pj.dataset.proj,pj);return}
  const cp=e.target.closest("[data-copy]");
  if(cp){const v=cp.dataset.copy;const ok=()=>toast("تم النسخ: "+v);try{navigator.clipboard.writeText(v).then(ok,()=>sel(cp))}catch(err){sel(cp)}return}
});
