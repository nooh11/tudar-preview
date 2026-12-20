/* تُدار العقارات — tudar.sa
   شريط ملفات تعريف الارتباط (إشعار مع حق الرفض).
   أدوات القياس والإعلانات تعمل تلقائيًا (رأس كل صفحة يفعّلها ما دام الزائر ما رفض).
   «تمام» يحفظ الاختيار ويخفي الشريط فقط. «رفض» يوقف القياس في هذه الصفحة وفي كل الصفحات بعدها.
   الاختيار يُحفظ في المتصفح باسم tdr_consent ("granted" أو "denied"). */
(()=>{
  let s=null;try{s=localStorage.getItem("tdr_consent")}catch(e){}
  if(s)return;
  const b=document.createElement("div");b.className="consent";b.setAttribute("role","region");b.setAttribute("aria-label","ملفات تعريف الارتباط");
  b.innerHTML='<p>نستخدم ملفات تعريف الارتباط وأدوات القياس لنعرف من وين جت الزيارة ونحسّن إعلاناتنا. تقدر ترفضها في أي وقت. <a href="privacy">سياسة الخصوصية</a></p><div class="consent-b"><button type="button" class="btn btn-o" data-c="granted">تمام</button><button type="button" class="btn btn-g" data-c="denied">رفض</button></div>';
  b.addEventListener("click",e=>{
    const x=e.target.closest("[data-c]");if(!x)return;const v=x.dataset.c;
    try{localStorage.setItem("tdr_consent",v)}catch(err){}
    if(v==="denied"){
      try{if(typeof gtag==="function")gtag("consent","update",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied"})}catch(err){}
      try{if(typeof window.fbq==="function")fbq("consent","revoke")}catch(err){}
      try{if(window.ttq&&typeof ttq.revokeConsent==="function")ttq.revokeConsent()}catch(err){}
    }
    b.remove();
  });
  document.body.appendChild(b);
})();
