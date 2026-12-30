/* تُدار العقارات — tudar.sa
   القائمة، التنبيهات، الشريط المتحرك، ونوافذ «عقارات نسوّقها» وتصفيتها */
function sel(btn){const b=btn.parentElement.querySelector("b");const r=document.createRange();r.selectNodeContents(b);const s=getSelection();s.removeAllRanges();s.addRange(r);toast("حدّدنا النص، انسخه يدويًا")}
function toast(t){document.querySelectorAll(".toast").forEach(x=>x.remove());const d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
const menuT=document.getElementById("menuT"),mnav=document.getElementById("mobileNav");
function closeMenu(){mnav.classList.remove("open");menuT.setAttribute("aria-expanded","false")}
menuT.addEventListener("click",()=>{mnav.classList.toggle("open");menuT.setAttribute("aria-expanded",mnav.classList.contains("open"));if(mnav.classList.contains("open"))mnav.querySelector("a").focus()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&mnav.classList.contains("open")){closeMenu();menuT.focus()}});
function initMarquee(){
  const t=document.getElementById("mq"),b=document.getElementById("mqBtn");if(!t||!b)return;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const set=p=>{t.classList.toggle("paused",p);b.setAttribute("aria-pressed",p);b.setAttribute("aria-label",p?"تشغيل شريط الشركاء":"إيقاف شريط الشركاء");b.innerHTML=p?'<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M12 2v12L3 8z" fill="currentColor"/></svg>':'<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" fill="currentColor"/><rect x="9.5" y="2" width="3.5" height="12" fill="currentColor"/></svg>'};
  let paused=reduce;set(paused);
  b.addEventListener("click",()=>{paused=!paused;set(paused)});
  t.addEventListener("mouseenter",()=>t.classList.add("paused"));t.addEventListener("mouseleave",()=>t.classList.toggle("paused",paused));
}
function initTicker(){
  const t=document.getElementById("ticker"),b=document.getElementById("tickBtn");if(!t||!b)return;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const set=p=>{t.classList.toggle("paused",p);b.setAttribute("aria-pressed",p);b.setAttribute("aria-label",p?"تشغيل الشريط المتحرك":"إيقاف الشريط المتحرك");b.innerHTML=p?'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M12 2v12L3 8z" fill="currentColor"/></svg>':'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" fill="currentColor"/><rect x="9.5" y="2" width="3.5" height="12" fill="currentColor"/></svg>'};
  let paused=reduce;set(paused);
  b.addEventListener("click",()=>{paused=!paused;set(paused)});
  t.addEventListener("mouseenter",()=>t.classList.add("paused"));t.addEventListener("mouseleave",()=>t.classList.toggle("paused",paused));
  b.addEventListener("focus",()=>t.classList.add("paused"));b.addEventListener("blur",()=>t.classList.toggle("paused",paused));
}
const esc_=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* وصف الإعلان أسطرًا (cards.js: noteLines) */
const noteHTML=s=>{const l=noteLines(s);return l.length?`<div class="ls-note">${l.map(t=>`<p>${esc_(t)}</p>`).join("")}</div>`:""};
const dealTxt=x=>x.type==="rent"?"للإيجار":"للبيع";
/* نوع الطلب في جدول العملاء يبقى «عقار من مشاريعنا» كما هو، حتى لا تتأثر تصفية الجدول */
const unitLead=x=>({listing:x,kind:"عقار من مشاريعنا",prop:`${x.t} (${dealTxt(x)}) · ${lsPlace(x)}`,details:`رقم الإعلان ${x.id} · https://sa.aqar.fm/ad/${x.id}`,msg:decodeURIComponent(lsWa(x).split("text=")[1]).replace(/^السلام عليكم،\s*/,"")});
function openDetail(id,opener){
  const x=L.find(i=>i.id===id);if(!x)return;
  const m=document.createElement("div");m.className="modal";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-labelledby","mdT");
  m.innerHTML=`<div class="sheet"><div class="ph" style="position:relative">${lsPhoto(x,true)}<span class="badge ${x.type==='rent'?'':'b'}">${dealTxt(x)}</span></div><div class="bd"><button class="x" aria-label="إغلاق">×</button><span class="eyebrow">${x.label} · ${lsPlace(x,"·")}</span><h3 id="mdT" style="font-size:28px;color:var(--burg)">${x.t}</h3><div class="price">${x.type==="sale"&&String(x.note||"").includes("بأسعار")?"<small>يبدأ من</small>":""}${lsPrice(x)}</div><div class="specs">${lsSpecs(x)}</div>${noteHTML(x.note)}${x.feat&&x.feat.length?`<div class="tags">${x.feat.map(f=>`<span>${f}</span>`).join("")}</div>`:""}<div class="ls-acts">${waForm("wafL","استفسر على واتساب")}<a class="btn btn-g" href="tel:+966534977299">اتصال</a><a class="ls-src" href="${x.url}" target="_blank" rel="noopener">الإعلان على تطبيق عقار ↗</a></div></div></div>`;
  waBind(m,()=>unitLead(x));
  mountModal(m,opener);
  window.datacub?.track("listing_viewed",{...dcListing(x),units:1});
}
/* نافذة المجموعة: كل وحدة بسعرها ومساحتها وغرفها، وزر «استفسر» يختار الوحدة لنموذج واتساب */
function openGroup(id,opener){
  const g=lsGroups(L).find(u=>u.some(x=>x.id===id));if(!g)return;
  if(g.length===1)return openDetail(g[0].id,opener);
  const x=g[0],us=byPrice(g),lo=us[0].price,yr=x.type==="rent"?" سنويًا":"";
  const m=document.createElement("div");m.className="modal";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-labelledby","mdT");
  m.innerHTML=`<div class="sheet grp"><div class="ph" style="position:relative">${lsPhoto(x,true)}<span class="badge ${x.type==='rent'?'':'b'}">${dealTxt(x)}</span></div><div class="bd"><button class="x" aria-label="إغلاق">×</button><span class="eyebrow">${x.label} · ${lsPlace(x,"·")}</span><h3 id="mdT" style="font-size:28px;color:var(--burg)">${x.t}</h3><p class="g-sum"><b>${unitWord(g.length)}</b> · تبدأ من <b class="num">${fmt(lo)}</b> ريال${yr}</p>
    <h4 class="pj-h">الوحدات المتاحة</h4>
    <ul class="units" role="list">${us.map((u,i)=>`<li><span class="u-p"><b class="num">${fmt(u.price)}</b>&nbsp;ريال${yr}</span><span class="u-s">${[u.area?`<b class="num">${u.area}</b> م²`:"",u.beds?`<b class="num">${u.beds}</b> غرف`:"",u.baths?`<b class="num">${u.baths}</b> دورات مياه`:""].filter(Boolean).join(" · ")}</span><span class="u-a"><button type="button" class="u-ask" data-u="${u.id}" aria-pressed="false" aria-label="استفسر عن الوحدة ${i+1}: ${fmt(u.price)} ريال">استفسر</button><a class="u-src" href="${u.url}" target="_blank" rel="noopener" aria-label="إعلان الوحدة ${i+1} على تطبيق عقار">عقار ↗</a></span></li>`).join("")}</ul>
    ${noteHTML(x.note)}
    <p class="u-pick" aria-live="polite">اضغط «استفسر» بجانب الوحدة التي تهمك، أو اسأل عنها كلها.</p>
    <div class="ls-acts">${waForm("wafG","استفسر على واتساب")}<a class="btn btn-g" href="tel:+966534977299">اتصال</a></div></div></div>`;
  let pick=null;
  m.querySelector(".units").addEventListener("click",e=>{const b=e.target.closest(".u-ask");if(!b)return;
    pick=g.find(u=>u.id===+b.dataset.u)||null;m.querySelectorAll(".u-ask").forEach(o=>o.setAttribute("aria-pressed",o===b));
    m.querySelector(".u-pick").innerHTML=`الوحدة المختارة: <b class="num">${fmt(pick.price)}</b> ريال${yr}${pick.area?` · <b class="num">${pick.area}</b> م²`:""}${pick.beds?` · <b class="num">${pick.beds}</b> غرف`:""}`;
    const p=m.querySelector(".waf [name=p]");if(p)p.focus()});
  waBind(m,()=>pick?unitLead(pick):{listing:us[0],kind:"عقار من مشاريعنا",prop:`${x.t} (${dealTxt(x)}، ${unitWord(g.length)}) · ${lsPlace(x)}`,details:`أرقام الإعلانات: ${us.map(u=>u.id).join("، ")}`,
    msg:`أرغب في الاستفسار عن هذه الوحدات:\n${x.t} (${dealTxt(x)})\n${lsPlace(x)}\n${unitWord(g.length)}، تبدأ من ${fmt(lo)} ريال${yr}`});
  mountModal(m,opener);
  window.datacub?.track("listing_viewed",{...dcListing(us[0]),units:g.length});
}
/* «عقارات نسوّقها»: التصفية، و«عرض المزيد» بعد 9 بطاقات */
const LS_STEP=9,LF={lf:"all",lt:"all"};
let lsShown=LS_STEP;
const lsMatch=x=>(LF.lf==="all"||x.type===LF.lf||x.city===LF.lf)&&(LF.lt==="all"||x.label===LF.lt);
function lsLimit(){
  const el=document.getElementById("llist"),more=document.getElementById("lmore");if(!el)return;
  const kids=[...el.querySelectorAll(":scope>.card")];kids.forEach((c,i)=>c.hidden=i>=lsShown);
  if(more){const left=kids.length-lsShown;more.hidden=left<=0;const n=more.querySelector("[data-left]");if(n)n.textContent=left}
}
function renderListings(){
  const el=document.getElementById("llist");if(!el)return;
  const u=L.filter(lsMatch);lsShown=LS_STEP;
  el.innerHTML=u.length?listHTML(u):`<p class="lnone">لا توجد عقارات بهذا التصنيف الآن. جرّب تصنيفًا آخر.</p>`;
  window.datacub?.track("search_completed",{has_results:!!u.length,results:u.length,deal:/^(sale|rent)$/.test(LF.lf)?LF.lf:"all",by_city:!/^(all|sale|rent)$/.test(LF.lf),property_type:LF.lt==="all"?"all":DC_TYPE[LF.lt]||"other"});
  lsLimit();FX.cards([...el.children].filter(c=>!c.hidden));
}
function moreListings(){
  const el=document.getElementById("llist");if(!el)return;
  const first=lsShown;lsShown+=LS_STEP;lsLimit();
  const kids=[...el.querySelectorAll(":scope>.card")].slice(first,lsShown);FX.cards(kids);if(kids[0])kids[0].focus();
}
function initListings(){lsLimit()}
