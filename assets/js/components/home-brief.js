/* تُدار العقارات — tudar.sa
   نموذج «حدّثنا عن عقارك» في الصفحة الرئيسية: نوع الطلب + الاسم (اختياري) + الجوال،
   يسجّل الطلب في Google Sheets (core/leads.js) ثم يفتح رسالة واتساب جاهزة. */
(()=>{const h=document.getElementById("homeBrief");if(!h||typeof waForm!=="function")return;
h.innerHTML=waForm("wafH","أرسل على واتساب",true);
waBind(h,k=>({kind:k,details:h.dataset.src||"من نموذج الصفحة الرئيسية",msg:`أبي أستفسر عن: ${k}.`}));
})();
