/* تُدار العقارات — tudar.sa
   العقارات المعروضة.
   - القائمة L في الملف data/listings.js، ويكتبه سكربت التحديث تلقائيًا من حساب الشركة في تطبيق عقار.
   - نفس السكربت يكتب البطاقات داخل الصفحات (الرئيسية، والتسويق العقاري، و«عقارات نسوّقها») حتى تقرأها محركات البحث.
   - هذا الملف: يحدد 3 عقارات للرئيسية إن لم تُحدد، وأزرار التصفية في «عقارات نسوّقها»:
     صف للبيع والإيجار والمدن (data-lf)، وصف لنوع العقار (data-lt). الصفان يعملان معًا. */
if(!L.some(x=>x.top))L.slice(0,3).forEach(x=>x.top=true);
const lfTypes=()=>{const c=new Map();L.forEach(x=>c.set(x.label,(c.get(x.label)||0)+1));return [...c.keys()].sort((a,b)=>c.get(b)-c.get(a))};
const lfChips=()=>`<div class="frow" role="group" aria-label="للبيع أو للإيجار، والمدينة"><button class="chip" data-lf="all" aria-pressed="true">الكل</button><button class="chip" data-lf="sale" aria-pressed="false">للبيع</button><button class="chip" data-lf="rent" aria-pressed="false">للإيجار</button>${[...new Set(L.map(x=>x.city))].map(c=>`<button class="chip" data-lf="${c}" aria-pressed="false">${c}</button>`).join("")}</div><div class="frow" role="group" aria-label="نوع العقار"><button class="chip" data-lt="all" aria-pressed="true">كل الأنواع</button>${lfTypes().map(t=>`<button class="chip" data-lt="${t}" aria-pressed="false">${t}</button>`).join("")}</div>`;
