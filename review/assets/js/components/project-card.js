/* تُدار العقارات — tudar.sa
   mountModal: تفتح النوافذ (نوافذ العقارات، ونافذة واتساب الصغيرة) وتغلقها بزر × أو Esc، وتُبقي التنقل بلوحة المفاتيح داخلها */
function mountModal(m,opener){
  const bg=[app,document.querySelector("header.top"),document.querySelector("footer")];
  XP.lock(true);
  const close=()=>{XP.lock(false);m.remove();document.removeEventListener("keydown",key);bg.forEach(el=>el.inert=false);document.body.style.overflow="";if(opener&&document.contains(opener))opener.focus()};
  const key=ev=>{if(ev.key==="Escape")close();if(ev.key==="Tab"){const f=[...m.querySelectorAll("button,a[href],select,input")];const first=f[0],last=f[f.length-1];if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus()}else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus()}}};
  m.addEventListener("click",ev=>{if(ev.target===m||ev.target.closest(".x"))close();else if(ev.target.closest("[data-go]")){opener=null;close()}});
  document.addEventListener("keydown",key);
  document.body.appendChild(m);bg.forEach(el=>el.inert=true);document.body.style.overflow="hidden";m.querySelector(".x").focus();
  FX.modal(m.querySelector(".sheet"));
  m.querySelectorAll("input[type=range]").forEach(paintRange);
}
