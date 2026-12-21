"use strict";
const Daily=(()=>{
 // A single calendar day for all devices, including when travelling.
 const date=(ms=Date.now())=>new Date(ms+7*3600000).toISOString().slice(0,10);
 const ago=(day,n)=>new Date(Date.parse(day)-86400000*n).toISOString().slice(0,10);
 function restore(days,now=date()){
  return [...new Set((Array.isArray(days)?days:[]).filter(d=>typeof d==="string"&&/^20\d\d-\d\d-\d\d$/.test(d)&&d<=now&&Number.isFinite(Date.parse(d))&&ago(d,0)===d))].sort();
 }
 function stats(days,now=date()){
  const set=new Set(days),checked=set.has(now);
  let streak=0,best=0,len=0,prev;
  for(const d of set){
   len=prev===ago(d,1)?len+1:1;prev=d;best=Math.max(best,len);
  }
  while(set.has(ago(now,streak+(checked?0:1))))streak++;
  return {checked,streak,best};
 }
 function label(){
  const {checked,streak}=stats(S.days);
  return checked?"✓ "+streak+" ngày":"Điểm danh";
 }
 function show(){
  const now=date(),{checked,streak,best}=stats(S.days,now);
  panel("Điểm danh PayAI",`<div class="spread"><b>${streak} ngày liên tiếp</b><span>Kỷ lục · ${best}</span></div>
   <div class="weekStamps">${Array.from({length:7},(_,i)=>{
    const day=ago(now,6-i),ok=S.days.includes(day);
    return `<span class="${ok?"stamped":""}" aria-label="${day} ${ok?"đã điểm danh":"chưa điểm danh"}"><b>${ok?"✓":"·"}</b>${day.slice(-2)}/${day.slice(5,7)}</span>`;
   }).join("")}</div>
   <p>${S.days.length} ngày đã ghé thăm. Ngày mới bắt đầu lúc 0 giờ Việt Nam.</p>
   <div class="menu">${button(checked?"Đã điểm danh hôm nay":"Điểm danh hôm nay","stamp","primary",checked)}${button("Đồng bộ","sync")}${button("Vào bài học","current")}${button("Sao lưu","data")}</div>`,"daily");
 }
 function stamp(){
  const day=date();
  if(!S.days.includes(day)){
   S.days=restore([...S.days,day],day);
   if(saveState()===false){restoreState();return;}
   hud();sound("gold-1");
  }
  show();
 }
 return {date,restore,stats,label,show,stamp};
})();
