/* تُدار العقارات — tudar.sa
   نافذة «نتصل بك؟»: صغيرة، تطلع مرة واحدة بعد ما يقرأ الزائر شوي، ويقدر يقفلها.
   تطلع بعد 20 ثانية من الدخول وبعد ما ينزل في الصفحة. ما تطلع فوق شريط ملفات الارتباط، ولا فوق نافذة ثانية،
   ولا وهو يكتب، ولا والنموذج قدامه. إذا قفلها ما ترجع 30 يوم، وإذا أرسل رقمه من أي نموذج ما ترجع.
   للتجربة: أضف ‎?pop=1‎ للرابط وتطلع مباشرة. */
(()=>{
  if(typeof waForm!=="function")return;
  const K="tdr_pop",WAIT=20000,force=/[?&]pop=1\b/.test(location.search);
  const get=(s,k)=>{try{return s.getItem(k)}catch(e){return null}},set=(s,k,v)=>{try{s.setItem(k,v)}catch(e){}};
  const seen=()=>{const v=get(localStorage,K);return v==="sent"||(v&&Date.now()-v<2592e6)};
  if(!force&&seen())return;
  let t0=+get(sessionStorage,"tdr_t0");if(!t0){t0=Date.now();set(sessionStorage,"tdr_t0",t0)}
  /* من ضغط واتساب أو اتصال وصل لنا، فلا نزعجه */
  document.addEventListener("click",e=>{if(e.target.closest('[data-waq],a[href*="wa.me"],a[href^="tel:"]')){set(localStorage,K,Date.now());stop()}},true);
  const inView=el=>{const r=el.getBoundingClientRect();return r.height>0&&r.bottom>0&&r.top<innerHeight};
  const busy=()=>document.hidden||document.querySelector(".consent,.modal,#menuT[aria-expanded=true]")||/^(INPUT|SELECT|TEXTAREA)$/.test((document.activeElement||{}).tagName)||[...document.querySelectorAll(".waf")].some(inView);
  const tick=()=>{if(!force&&seen())return stop();if(busy())return;if(force||(Date.now()-t0>WAIT&&scrollY>innerHeight*.6)){stop();show()}};
  const iv=setInterval(tick,1000);function stop(){clearInterval(iv)}
  function show(){
    const page=document.body.dataset.page||"",title=document.title.split("|")[0].trim();
    const kind=/^property-management/.test(location.pathname.split("/").pop())?"إدارة أملاك":/^real-estate-marketing/.test(location.pathname.split("/").pop())?"تسويق عقاري":"استفسار عام";
    const b=document.createElement("aside");b.className="lpop";b.setAttribute("role","dialog");b.setAttribute("aria-labelledby","lpT");
    b.innerHTML=`<button type="button" class="lpop-x" aria-label="إغلاق">×</button><h2 id="lpT" tabindex="-1">عندك عقار؟ نتصل بك</h2><p>اكتب رقمك، ويتواصل معك أحد فريقنا خلال يوم عمل.</p>${waForm("wafP","اتصلوا بي")}<small>نستخدم رقمك للتواصل معك بخصوص عقارك. <a href="privacy">سياسة الخصوصية</a></small>`;
    const close=()=>{b.remove();document.removeEventListener("keydown",esc)};
    const esc=e=>{if(e.key==="Escape"&&!document.querySelector(".modal"))close()};
    set(localStorage,K,Date.now());
    b.querySelector(".lpop-x").addEventListener("click",close);document.addEventListener("keydown",esc);
    b.querySelector(".waf").addEventListener("submit",e=>{e.preventDefault();
      const f=e.target,n=f.n.value.trim(),ph=normPhone(f.p.value),ok=okPhone(ph);
      f.querySelector(".waf-e").hidden=ok;f.p.setAttribute("aria-invalid",!ok);if(!ok){f.p.focus();return}
      const sent=lead(kind,n,ph,`نافذة «نتصل بك» · ${title}`);
      if(!sent){openWa(`السلام عليكم${n?"، أنا "+n:""}.\nأبي تتصلون بي بخصوص عقاري.\nجوالي: ${ph}`);close();return}
      dcLead("lead_popup",kind);
      track("generate_lead",{form_name:"lead_popup",service:kind,page,lead_saved:true,...utmData()});
      b.querySelector("h2").textContent="وصلنا رقمك";b.querySelector("p").textContent=`نتواصل معك خلال يوم عمل على ${ph}.`;
      f.remove();b.querySelector("small").remove();b.querySelector("h2").focus();
    });
    document.body.appendChild(b);
    track("lead_popup_view",{page});
  }
})();
