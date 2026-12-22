"use strict";
// A tab owns its camera. Progress is shared and concurrent actions on stale
// dialogs are cancelled instead of letting an old tab overwrite another save.
const STATE_KEY="payai-newtab-v1",PLACE_KEY="payai-position-v1";
let revision="",storageBlocked=false;
const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
const escapeText=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function countDone(start,length){
 return PayCourse.tasks.slice(start,start+length).filter(t=>S.done.has(taskIndex(t))).length;
}
function advanceProgress(){
 S.zoneStep=locations.map((_,i)=>countDone(i*12,12));
}
// Serialize read/modify/write across same-origin tabs. Re-read under the lock,
// including when the storage event is still waiting in the event queue.
function editState(action){
 const apply=()=>{
  try{if((localStorage.getItem(STATE_KEY)||"")!==revision)restoreState();}
  catch{storageBlocked=true;}
  return action();
 };
 return navigator.locks?navigator.locks.request(STATE_KEY,apply):apply();
}
function readPlace(){
 try{
  const pos=JSON.parse(localStorage.getItem(PLACE_KEY));
  if(Number.isInteger(pos?.area)&&locations[pos.area])
   return [pos.x,pos.y].every(Number.isInteger)?pos:{area:pos.area};
 }catch{}
 return {area:0};
}
// From the plaza only the chosen region is kept, and only when it changed, so the spot inside a region survives.
function savePlace(){
 if(document.hidden||inLobby&&readPlace().area===S.area)return;
 try{localStorage.setItem(PLACE_KEY,JSON.stringify(withArt&&!inLobby?{area:S.area,x,y}:{area:S.area}));}catch{}
}
function packed(s=S){
 const {area,...rest}=s;
 return {...rest,paid:[...s.paid],done:[...s.done],claim:[...s.claim],seen:[...s.seen],taken:[...s.taken]};
}
const numberIn=(v,max=1e7)=>Number.isSafeInteger(v)&&v>=0&&v<=max?v:0;
const validSpecies=n=>Number.isInteger(n)&&(n>=1&&n<=151||n===Companion.id||n===Forge.id);
const validTask=n=>Number.isInteger(n)&&n>=0&&n<72;
function checkedState(o){
 if(!o||!Array.isArray(o.done)||!Array.isArray(o.owned)||!o.owned.includes(o.lead)||!o.owned.every(validSpecies))throw Error("Bản lưu không hợp lệ");
 const s=playerState();
 s.days=Daily.restore(o.days);
 s.reviews=PayReviews.restore(o.reviews);
 for(const key of ["recall","audit"]){
 s[key]={};
 for(const w of PayCourse.weeks){
  const row=o[key]?.[w.n];
  if(row&&Number.isInteger(row.mask)&&row.mask>=0&&row.mask<8&&/^\d{4}-\d\d-\d\d$/.test(row.at))
   s[key][w.n]={mask:row.mask,at:row.at};
 }
 }
 s.owned=[...new Set(o.owned)];s.lead=o.lead;s.proof={};
 for(const n of s.owned)s.exp[n]=numberIn(o.exp?.[n]);
 s.done=new Set(o.done.filter(validTask));
 const list=k=>Array.isArray(o[k])?o[k]:[];
 s.claim=new Set(list("claim").filter(n=>s.done.has(n)));
 // In v1 every completed task without a pending claim had already paid out.
 s.paid=new Set([...list("paid").filter(validTask),...[...s.done].filter(n=>!s.claim.has(n))]);
 for(const n of s.paid)s.claim.delete(n);
 for(let n=0;n<72;n++){
  const p=o.proof?.[n];
  if(typeof p?.reason==="string"&&p.reason.trim())s.proof[n]={
   reason:p.reason.slice(0,4000),at:/^\d{4}-\d\d-\d\d$/.test(p.at)?p.at:"",
   trainer:validSpecies(p.trainer)?p.trainer:s.lead
  };
  const date=o.completedAt?.[n]||p?.at;
  if(/^\d{4}-\d\d-\d\d$/.test(date))s.completedAt[n]=date;
 }
 s.learning=PayStudy.restore(o.learning);s.buddy=Companion.restore(o.buddy);s.forge=Forge.restore(o.forge);
 s.seen=new Set(list("seen").filter(n=>Number.isInteger(n)&&n>=0&&n<6));
 s.taken=new Set(list("taken").filter(t=>typeof t==="string"&&/^[0-5]-[0-2]$/.test(t)));
 s.coins=numberIn(o.coins);s.xp=numberIn(o.xp);s.hp=numberIn(o.hp,s.max);
 for(const k of Object.keys(s.bag))s.bag[k]=numberIn(o.bag?.[k]);
 for(const k of ["labels","calm","sound","gift","intro","chosen"])s[k]=!!o[k];
 return s;
}
function restoreState(){
 S.proof??={};
 try{
  const raw=localStorage.getItem(STATE_KEY);
  if(!raw)return;
  const curr=S.area;
  S=checkedState(JSON.parse(raw));S.area=curr;
  revision=raw;advanceProgress();
 }catch{storageBlocked=true;notify("Bản lưu lỗi. Hãy kiểm tra hoặc nhập lại JSON.",8000);}
}
// Older copies stay on this device, capped, and give way when the main save needs the room.
const HISTORY_KEY="payai-history-v1",HISTORY_ROWS=10,HISTORY_CHARS=1e6,DAY_START="Trước thay đổi đầu tiên trong ngày";
let keptDay="";
function versions(){
 try{return JSON.parse(localStorage.getItem(HISTORY_KEY)).filter(v=>Array.isArray(v?.state?.done));}catch{return [];}
}
// False when the copy could not be kept, so that a caller about to replace it can ask first.
function keepVersion(why,raw){
 if(!raw)return true;
 try{
  const rows=versions();
  if(rows.some(v=>JSON.stringify(v.state)===raw))return true;
  rows.unshift({at:Math.max(Date.now(),(rows[0]?.at||0)+1),why,state:JSON.parse(raw)});
  for(rows.splice(HISTORY_ROWS);rows.length;rows.pop()){
   const text=JSON.stringify(rows);
   if(text.length<=HISTORY_CHARS)try{localStorage.setItem(HISTORY_KEY,text);return true;}catch{ /* Full. Try again without the oldest copy. */ }
  }
 }catch{ /* The copy itself is not readable. */ }
 return false;
}
const mayReplace=kept=>kept||confirm("Máy không đủ chỗ để giữ bản sắp bị thay. Hãy xuất JSON trước. Vẫn tiếp tục?");
function saveState(){
 if(storageBlocked){notify("Không thể ghi. Hãy xuất JSON trước khi đóng.",8000);return false;}
 try{
  const raw=JSON.stringify(packed());
  if(raw===revision)return;
  if((localStorage.getItem(STATE_KEY)||"")!==revision){
   restoreState();closePanel();notify("Tiến độ đã đổi ở tab khác. Hãy mở lại bài.");return false;
  }
  if(keptDay!==Daily.date()){
   keptDay=Daily.date();
   if(!versions().some(v=>v.why===DAY_START&&Daily.date(v.at)===keptDay))keepVersion(DAY_START,revision);
  }
  try{localStorage.setItem(STATE_KEY,raw);}
  catch(e){
   if(!localStorage.getItem(HISTORY_KEY))throw e;
   localStorage.removeItem(HISTORY_KEY);localStorage.setItem(STATE_KEY,raw);
   notify("Máy hết chỗ nên các phiên bản cũ đã bị xóa.",6000);
  }
  revision=raw;PayCloud.changed();
 }catch{notify("Chưa lưu được tiến độ. Hãy xuất JSON.");return false;}
}
addEventListener("storage",e=>{
 if(!gameReady||e.key!==STATE_KEY||!e.newValue||e.newValue===revision)return;
 restoreState();
 if(modal.open&&modal.classList.contains("claimed"))closePanel();
 if(modal.open&&modal.querySelector(".studyTools")){
  // Preserve the current reader and selection. Do not leave stale toggle values.
  const {id}=modal.querySelector(".studyTools").dataset;
  const row=S.learning.records[id];
  if(!row){closePanel();}
  else{
   for(const b of modal.querySelectorAll('[data-action^="mark:"]'))
    b.setAttribute("aria-pressed",!!row[b.dataset.action.split(":")[1]]);
   for(const box of modal.querySelectorAll("[data-note],[data-proof]")){
    if(document.activeElement===box)continue;
    box.value=box.hasAttribute("data-note")?row.note||"":row.draft??S.proof[box.dataset.proof]?.reason??"";
    box.dataset.previous=box.value;
   }
  }
 }
 hud();PayTree.refresh();notify("Đã đồng bộ tiến độ từ tab khác.");
});
function proofBox(i){
 const p=S.proof[i];
 return `<details class="evidence"><summary>Minh chứng tùy chọn${p?" · "+escapeText(p.at):""}</summary><label>Lệnh chạy, kết quả và giới hạn<textarea id="proof" rows="3" maxlength="4000" data-proof="${i}">${escapeText(S.learning.records[PayCourse.tasks[i].id]?.draft??p?.reason)}</textarea></label>${button("Lưu minh chứng","evidence:"+i)}</details>`;
}
function readEvidence(i){
 const reason=$("proof")?.value.trim();
 if(!reason)return false;
 S.proof[i]={reason,at:today(),trainer:S.lead};
 delete S.learning.records[PayCourse.tasks[i].id].draft;
 return true;
}
function completeTask(i,done){
 if(!validTask(i)||S.done.has(i)===done)return;
 if(done){
  S.done.add(i);S.completedAt[i]=today();
  if(!S.paid.has(i))S.claim.add(i);
 }else{
  S.done.delete(i);S.claim.delete(i);delete S.completedAt[i];
 }
 advanceProgress();
}
function backup(){
 const data={schemaVersion:2,done:{},at:{},proof:{}};
 for(const i of S.done){
  const id=PayCourse.tasks[i].id,p=S.proof[i];data.done[id]=1;if(S.completedAt[i])data.at[id]=S.completedAt[i];
  if(p)data.proof[id]={...p,updated:new Date().toISOString(),exp:S.claim.has(i)?0:90};
 }
 return {version:2,app:"hoang-backend-tracker",data,newtab:packed(),place:readPlace()};
}
function exportData(){
 const json=backup();
 const url=URL.createObjectURL(new Blob([JSON.stringify(json,null,2)],{type:"application/json"}));
 const a=document.createElement("a");a.href=url;a.download=`PayAI-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
function dataPanel(){
 panel("Tiến độ trên máy",`<p>${S.done.size}/72 nhiệm vụ. Dữ liệu lưu trên từng máy. Dùng Đồng bộ để kết nối Supabase hoặc chuyển tệp JSON qua kênh riêng. Bản sao chỉ chứa dữ liệu học và trò chơi, không chứa thư hay quyền truy cập.</p><div class="menu">${button("Xuất JSON","export","primary")}${button("Nhập JSON","import")}${button("Phiên bản cũ","history","wide")}${button("Điểm danh","daily")}${button("Đồng bộ","sync")}</div>`);
}
// Reuse the v2 import rules on the website's first visit. Existing game records win.
function mergeLearning(next,data){
 for(const [i,{id}] of PayCourse.tasks.entries()){
  if(!data.done?.[id])continue;
  const old=data.proof?.[id],at=old?.at||data.at?.[id];
  const reason=[old?.reason,old?.url].filter(v=>typeof v==="string"&&v.trim()).join("\n");
  if(reason&&!next.proof[i])next.proof[i]={reason:reason.slice(0,4000),
   at:/^\d{4}-\d\d-\d\d$/.test(at)?at:"",trainer:next.lead};
  if(next.done.has(i))continue;
  next.done.add(i);
  if(/^\d{4}-\d\d-\d\d$/.test(at))next.completedAt[i]=at;
  if(next.paid.has(i))continue;
  next.paid.add(i);
  const r=rewardsFor(i);
  next.xp+=r.xp;next.exp[next.lead]=(next.exp[next.lead]||0)+r.exp;
 }
}
// Both texts side by side. Everything between the first and the last difference is marked.
function changeList(rows,other){
 if(!rows.length)return "";
 const verdict=r=>r.long?"Cộng lại vượt 4.000 ký tự, cần rút gọn trước khi gộp":
  (r.strict?"Hai bản không nối được. ":"")+"Gộp sẽ "+(r.keep==="both"?"giữ cả hai":"lấy theo "+(r.keep==="mine"?"máy này":other));
 return `<details ${rows.length<7?"open":""}><summary>Khác nhau ở ${rows.length} mục ghi chép. Phần khác được tô vàng.</summary>${rows.map(r=>{
  const sides=PayStudy.difference(r.mine,r.theirs).map(v=>v.map((t,i)=>i===1&&t?`<mark>${escapeText(t)}</mark>`:escapeText(t)).join(""));
  return `<details class="change" ${rows.length<4?"open":""}><summary>${escapeText(r.label)}<small>${verdict(r)}</small></summary>
   <div class="versus">${["Máy này",other[0].toUpperCase()+other.slice(1)].map((name,i)=>`<section><b>${name}</b><p tabindex="0">${sides[i]||"<i>Trống</i>"}</p></section>`).join("")}</div></details>`;
 }).join("")}</details>`;
}
function historyPanel(){
 panel("Phiên bản cũ",`<p>Máy này giữ tối đa ${HISTORY_ROWS} bản, tổng không quá 1 triệu ký tự: một bản trước thay đổi đầu tiên mỗi ngày và bản bị thay khi bạn gộp, nhập hoặc chọn một phía. Bản cũ nhất bị bỏ trước. Các bản này không được gửi đi.</p>
 ${versions().map(v=>button(`<span><b>${new Date(v.at).toLocaleString("vi-VN",{dateStyle:"short",timeStyle:"short"})}</b><small>${escapeText(v.why)} · ${v.state.done.length}/72 bài · ${Object.keys(PayStudy.texts(checkedState(v.state))).length} mục ghi chép</small></span>${svg("forward")}`,"version:"+v.at,"list")).join("")||"<p><b>Chưa có bản nào.</b> Bản đầu tiên xuất hiện khi bạn học tiếp vào ngày khác, gộp hoặc nhập tiến độ.</p>"}
 <div class="menu">${button("Xuất JSON","export")}${button("Quay lại","data")}</div>`);
}
function openVersion(at){
 const row=versions().find(v=>v.at===at);
 try{confirmImport("Khôi phục phiên bản cũ","bản cũ",checkedState(row.state),readPlace());}
 catch{pendingImport=null;panel("Không mở được bản này",`<p>Bản này đã bị bỏ hoặc không hợp lệ. Tiến độ hiện tại chưa thay đổi.</p>${button("Phiên bản cũ","history")}`);}
}
let pendingImport;
// lessonsOnly is the older planner format, which has no game state to restore.
function confirmImport(title,other,next,place,lessonsOnly=false){
 pendingImport={next,revision,place};
 panel(title,`<p>${lessonsOnly?"Gộp bài học từ PayAI v2. Đội hình hiện tại được giữ nguyên.":`Thay toàn bộ bằng ${other}, hoặc chỉ gộp bài học, ghi chú và dấu lưu. Gộp giữ đội hình, vật phẩm và kết quả trùng trên máy.`} Bản hiện tại được giữ trong Phiên bản cũ.</p>
 <p>Hiện có ${S.done.size}/72 bài. Gộp được ${new Set([...next.done,...S.done]).size}/72 bài. ${lessonsOnly?"":`Thay bằng ${other} được ${next.done.size}/72 bài.`}</p>
 ${changeList(PayStudy.changes(PayStudy.texts(S),PayStudy.texts(next)),other)}
 <div class="menu">${button("Xuất bản hiện tại","export")}${lessonsOnly?"":button("Chỉ gộp học tập","merge","primary")}${button(lessonsOnly?"Xác nhận nhập":"Thay bằng "+other,"restore-ok")}</div>`);
}
$("restore").addEventListener("change",async e=>{
 const file=e.target.files[0];e.target.value="";if(!file)return;
 try{
  if(file.size>12*1024*1024)throw Error();
  const raw=JSON.parse(await file.text());
  if(raw.version!==2||!raw.data?.done)throw Error();
  const next=raw.newtab?checkedState(raw.newtab):checkedState(packed());
  if(!raw.newtab)mergeLearning(next,raw.data);
  confirmImport("Xác nhận nhập","tệp",next,raw.newtab?raw.place:null,!raw.newtab);
 }catch{pendingImport=null;panel("Không nhập được",`<p>Chọn bản sao JSON phiên bản 2 từ PayAI. Tiến độ hiện tại chưa thay đổi.</p>`);}
});
function mergeStudyState(next,old){
  const rows=PayStudy.changes(PayStudy.texts(S),PayStudy.texts(next),old),long=rows.find(r=>r.long);
  if(long)throw Error(long.label+" cộng lại vượt 4.000 ký tự. Rút gọn một bản rồi gộp lại.");
  S.learning=PayStudy.merge(S.learning,next.learning,old);
  S.days=Daily.restore([...S.days,...next.days]);
  for(const key of ["built","read","quiz"])S.forge[key]=[...new Set([...S.forge[key],...next.forge[key]])];
  for(const key of ["built","read"])S.buddy[key]=[...new Set([...S.buddy[key],...next.buddy[key]])];
  for(const n of next.done){
   if(!S.done.has(n))completeTask(n,true);
   if(next.completedAt[n])S.completedAt[n]??=next.completedAt[n];
  }
  for(const {kind,id,keep,text} of rows)if(keep!=="mine"){
   if(kind==="proof")S.proof[id]=keep==="both"?{...S.proof[id],reason:text}:next.proof[id];
   if(kind==="review")S.reviews[id]=next.reviews[id];
  }
  S.recall={...next.recall,...S.recall};S.audit={...next.audit,...S.audit};
}
function finishImport(merge=false){
 if(!pendingImport)return;
 const readable=!storageBlocked;
 if(storageBlocked){
  if(merge||!pendingImport.place){panel("Cần bản sao đầy đủ","Bản hiện tại bị lỗi. Dùng JSON có tiến độ trò chơi để khôi phục.");return;}
  try{revision=localStorage.getItem(STATE_KEY)||"";storageBlocked=false;pendingImport.revision=revision;}
  catch{panel("Không thể ghi","Hãy cấp quyền lưu dữ liệu cho trang.");return;}
 }
 if(pendingImport.revision!==revision){pendingImport=null;panel("Tiến độ đã đổi","Hãy chọn lại tệp để xem trước trên dữ liệu mới.");return;}
 if(readable&&!mayReplace(keepVersion(merge?"Trước khi gộp":"Trước khi thay",revision)))return;
 const {next,place}=pendingImport;pendingImport=null;
 if(merge){
  try{mergeStudyState(next);}catch(error){panel("Chưa gộp",escapeText(error.message));return;}
 }else S=next;
 advanceProgress();
 if(saveState()===false)return;
 if(merge){closePanel();hud();notify("Đã gộp học tập.");return;}
 const region=Number.isInteger(place?.area)&&locations[place.area]?place.area:0;
 changeRegion(region);
 if(withArt&&[place?.x,place?.y].every(Number.isInteger)&&checkFloor(region,place.x,place.y)){x=place.x;y=place.y;prev=trail=[x,y];syncPos();savePlace();}
 notify("Đã nhập tiến độ.");
}

function recallPanel(n){
 const w=PayCourse.weeks[n-1];
 if(!w)return;
 const mark=S.audit?.[n];
 panel("Tự kiểm · Chương "+n,`<div class="paper"><b>${w.title}</b><p>${w.out}</p></div>
 <p>${w.rows[2].verify}</p>
 ${["Đã dự đoán trước khi chạy","Đã thử ca biên","Giải thích được sai lệch và giới hạn"].map((v,i)=>`<p><label><input id="skill${i}" type="checkbox" ${mark?.mask&(1<<i)?"checked":""}> ${v}</label></p>`).join("")}
 <small>${mark?"Đã lưu "+mark.at:"Tùy chọn · không cộng XP"}</small>
 <div class="menu">${button("Về chương "+n,"source:"+n)}${button("Lưu tự đánh giá","mark-recall:"+n,"primary")}</div>`);
}
