/* تُدار العقارات — tudar.sa
   نموذج «أخبرنا عن عقارك» في صفحة free-inspection: خطوة واحدة (الخدمة، الاسم، الجوال، المدينة)،
   والتفاصيل الأخرى اختيارية داخل «تفاصيل إضافية».
   يرسل الطلب إلى Google Sheets عبر core/leads.js، وإن لم يُضبط الرابط يكمل على واتساب. */
/* الخدمة الافتراضية «دراسة وتطوير عقاري». الرابط free-inspection?svc=pm أو ?svc=mk أو ?svc=dev يختار الخدمة مسبقًا */
function preSvc(){if(!window.PRESVC)window.PRESVC=new URLSearchParams(location.search).get("svc");const m={pm:"svc1",mk:"svc2",dev:"svc3"}[window.PRESVC];const r=m&&document.getElementById(m);if(r){r.checked=true;window.PRESVC=null}}
function initForm(){
  preSvc();
  const f=document.getElementById("bf"),next=document.getElementById("next");
  f.addEventListener("submit",e=>{e.preventDefault();
    const nI=document.getElementById("cname"),pI=document.getElementById("cphone");
    const nm=nI.value.trim(),ph=pI.value.replace(/[\s-]/g,"").replace(/^\+?966/,"0");
    const okN=!!nm,okP=/^05\d{8}$/.test(ph);
    document.getElementById("eName").hidden=okN;document.getElementById("ePhone").hidden=okP;
    nI.setAttribute("aria-invalid",!okN);pI.setAttribute("aria-invalid",!okP);
    const sum=document.getElementById("errSum");
    if(!okN||!okP){
      const errs=[];if(!okN)errs.push(['cname','الاسم مطلوب']);if(!okP)errs.push(['cphone','رقم الجوال غير صحيح']);
      if(errs.length>1){sum.innerHTML='يرجى تصحيح حقلين:<ul>'+errs.map(([i,t])=>`<li><a href="#${i}" data-fix="${i}">${t}</a></li>`).join("")+'</ul>';sum.hidden=false;sum.focus();
        sum.querySelectorAll("[data-fix]").forEach(l=>l.addEventListener("click",ev=>{ev.preventDefault();document.getElementById(l.dataset.fix).focus()}))}
      else{sum.hidden=true;document.getElementById(errs[0][0]).focus()}
      return}
    sum.hidden=true;
    next.disabled=true;next.textContent="جارٍ الإرسال…";
    const svc=f.querySelector("input[name=svc]:checked").value;
    const val=id=>document.getElementById(id).value.trim();
    const data={name:nm,phone:ph,service:svc,ptype:val("ptype"),city:val("pcity"),hood:val("phood"),units:val("punits"),time:val("ctime"),details:val("pnote")};
    const place=`${data.ptype?data.ptype+" في ":""}${data.city}${data.hood?"، "+data.hood:""}`;
    const sent=lead(svc,nm,ph,[place,data.units?"الوحدات: "+data.units:"",data.details,data.time?"أفضل وقت: "+data.time:""].filter(Boolean).join(" · "));
    if(sent)dcLead("free_inspection",svc);
    track("generate_lead",{form_name:"free_inspection",service:svc,lead_saved:!!sent,...utmData()});
    const waTxt=`السلام عليكم، أنا ${nm}.\nالخدمة: ${svc}\nالعقار: ${place}${data.units?"\nعدد الوحدات: "+data.units:""}${data.details?"\nتفاصيل: "+data.details:""}\nجوالي: ${ph}${data.time?`، وأفضل وقت للتواصل ${data.time}`:""}.`;
    const wa="https://wa.me/966534977299?text="+encodeURIComponent(waTxt);
    const sumH=`<div class="sum"><span>الخدمة: <b>${esc_(svc)}</b></span><span>العقار: <b>${esc_(place)}</b></span>${data.units?`<span>الوحدات: <b class="en">${esc_(data.units)}</b></span>`:""}</div>`;
    setTimeout(()=>{
    document.getElementById("fm").innerHTML=sent
      ?`<div class="done" role="status">${I.shield}<h3 tabindex="-1" id="doneH">وصلنا طلبك يا ${esc_(nm)}</h3><p style="color:var(--muted)">يتواصل معك أحد فريقنا خلال يوم عمل على <b class="en">${ph}</b>.</p>${sumH}<div class="ls-acts"><a class="btn btn-g" href="${wa}" target="_blank" rel="noopener">تبي أسرع؟ كلمنا واتساب</a><a class="btn btn-b" href="projects">عقارات نسوّقها</a></div></div>`
      :`<div class="done" role="status">${I.shield}<h3 tabindex="-1" id="doneH">آخر خطوة يا ${esc_(nm)}</h3><p style="color:var(--muted)">اضغط الزر، وتنفتح لك رسالة واتساب جاهزة فيها كل بياناتك. أرسلها ونتواصل معك خلال يوم عمل.</p>${sumH}<a class="btn btn-o" href="${wa}" target="_blank" rel="noopener" style="justify-self:start">أرسل الطلب على واتساب</a></div>`;
    document.getElementById("doneH").focus();
    },500);
  });
}
