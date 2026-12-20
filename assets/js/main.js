/* تُدار العقارات — tudar.sa
   تشغيل الموقع */
(()=>{
/* الروابط القديمة مثل tudar.sa/#management تُحوَّل للصفحة الجديدة */
const OLD={home:"./",about:"about",management:"property-management",projects:"projects",brief:"free-inspection",contact:"contact"};
const h=(location.hash||"").slice(1);
if(OLD[h]){
  const to=OLD[h]==="./"?"home":OLD[h];
  if(to!==cur){location.replace(OLD[h]+location.search);return}
  try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
}
/* صفحة مراجعة الرئيسية الجديدة (home-v2.html، في المعاينة فقط): من دخلها، روابط «الرئيسية» والشعار في باقي الصفحات ترجّعه لها.
   على tudar.sa ما في home-v2، فما يتغيّر شي هناك. */
try{const hv=sessionStorage.getItem("tdr_home");if(hv)document.querySelectorAll('a[href="./"]').forEach(a=>a.setAttribute("href",hv))}catch(e){}
paintLogos(document);
FX.footer();
initPage();
})();
