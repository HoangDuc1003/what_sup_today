"use strict";
const links=[
 ["Facebook","f","#2667be","https://www.facebook.com/"],["YouTube","▶","#cd2d35","https://www.youtube.com/"],
 ["ChatGPT","GPT","#19785f","https://chatgpt.com/"],["Gemini","✦","#7757cc","https://gemini.google.com/"],
 ["Codeforces","CF","#a4541c","https://codeforces.com/"],["LeetCode","LC","#26334e","https://leetcode.com/"],
 ["Dịch","文","#3864ab","https://translate.google.com/"]
];
const inbox="https://mail.google.com/mail/u/0/#search/in%3Ainbox+is%3Aunread";
let mails={items:[]},feed={items:[],errors:[]},view="",category="Tất cả",busy=false,issue="";
const stampTime=(date,only=false)=>date?new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",...(only?{timeZone:"UTC"}:{hour:"2-digit",minute:"2-digit"})}).format(date):"";
const safeMail=url=>{try{const link=new URL(url);return link.origin==="https://mail.google.com"&&!link.username&&!link.password?link.href:"";}catch{return "";}};
const eventTime=item=>item.source==="Devpost"?item.end||item.start:item.start||item.end;
const liveEvents=()=>feed.items.filter(item=>PayEvents.safeURL(item.url)&&(item.end||item.start)+(item.dateOnly?86400000:0)>=Date.now());
function refreshCounts(){
 $("mailCount").textContent=mails.items.length?String(mails.items.length)+(mails.more?"+":""):mails.error?"!":"";
 $("eventCount").textContent=liveEvents().length||"";
 if(modal.open&&modal.classList.contains("portal")&&["mail","events"].includes(view)){
  const y=modal.querySelector(".inside").scrollTop;
  view==="mail"?mailPanel():eventPanel();modal.querySelector(".inside").scrollTop=y;
 }
}
async function update(action){
 if(!globalThis.chrome?.runtime?.id){notify("Dữ liệu trực tuyến có trong tiện ích Chrome.");return;}
 if(busy&&action!=="status")return;
 if(action!=="status"){busy=true;refreshCounts();}
 try{
  const res=await chrome.runtime.sendMessage({type:"payai:"+action});
  if(res.mail)mails=res.mail;
  if(res.events)feed=res.events;
  issue=res.error||"";
 }catch{issue="Không kết nối được dịch vụ nền. Hãy mở lại tab.";}
 finally{if(action!=="status")busy=false;refreshCounts();}
}
function initPortal(){
 $("apps").innerHTML=links.map(([title,mark,tone,url])=>`<a href="${url}" title="${title}" aria-label="${title}" rel="noreferrer"><i style="background:${tone}">${mark}</i><span>${title}</span></a>`).join("");
 const query=$("query");
 query.addEventListener("focus",()=>{if(withArt){release();stopWalk();}});
 query.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!e.isComposing){e.preventDefault();compactSearch();query.blur();if(withArt)canvas.focus();}
 });
 $("findForm").addEventListener("submit",e=>{
  query.value=query.value.trim();
  if(!query.value){e.preventDefault();query.focus();}
 });
 if(!globalThis.chrome?.runtime?.id)return;
 chrome.storage.onChanged.addListener((changes,area)=>{
  if(area==="local"&&changes.payEvents)feed=changes.payEvents.newValue||{items:[],errors:[]};
  if(area==="session"&&changes.payMail)mails=changes.payMail.newValue||{items:[],configured:mails.configured};
  refreshCounts();
 });
 update("status");
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)update("status");});
}
function externalRow(url,title,sub,info){
 if(!url)return;
 const a=document.createElement("a");a.href=url;a.rel="noopener noreferrer";a.target="_blank";a.className="out";
 for(const [tag,str] of [["small",sub],["b",title],["small",info]])if(str){
  const label=document.createElement(tag);label.textContent=str;a.append(label);
 }
 $("outlist").append(a);
}
function mailPanel(){
 view="mail";
 panel("Thư chưa đọc",`<div class="spread"><a class="direct" href="${inbox}" target="_blank" rel="noreferrer">Mở Gmail ↗</a><small>${mails.updatedAt?"Lần kiểm tra "+stampTime(mails.updatedAt):"Kiểm tra mỗi ngày"}</small></div>
 <div id="outlist"></div>
 <p class="soft">${!mails.configured?"Cần Client ID của tiện ích Chrome để bật xem trước thư. Bạn vẫn có thể mở hộp thư trực tiếp.":!mails.connected?"Khi kết nối, tiện ích lấy tối đa 8 thư chưa đọc trong Inbox. Tiêu đề và người gửi chỉ lưu trong phiên Chrome.":mails.error?escapeText(mails.error):mails.items.length?"Bấm vào thư để đọc trong Gmail.":"Hiện không có thư chưa đọc trong Inbox."}</p>
 ${!mails.configured&&globalThis.chrome?.runtime?.id?'<details><summary>Thiết lập Gmail</summary><p>Mở hướng dẫn trong thư mục tiện ích. Tạo OAuth Client loại Chrome Extension cho ID bên dưới. Chạy lại công cụ đóng gói với Client ID và tải lại tiện ích.</p><code>'+chrome.runtime.id+'</code></details>':""}
 <small role="status">${busy?"Đang kiểm tra…":escapeText(mails.error||issue)}</small>
 <div class="menu">${mails.configured?button(mails.connected?"Kiểm tra ngay":"Kết nối Gmail",mails.connected?"mail-refresh":"mail-connect","primary",busy):""}${mails.connected?button("Ngắt kết nối","mail-disconnect","",busy):""}</div>`,"portal");
 for(const row of mails.items)externalRow(safeMail(row.url),row.subject,row.from,stampTime(row.date));
}
function eventPanel(){
 view="events";
 const categories=["Tất cả","AI","Systems","Thuật toán"];
 const visible=liveEvents().filter(item=>category==="Tất cả"||item.category===category);
 panel("Lịch thi và sự kiện",`<div class="spread"><small>${feed.updatedAt?stampTime(feed.updatedAt)+" · "+Intl.DateTimeFormat().resolvedOptions().timeZone:"Làm mới mỗi giờ"}</small>${button(busy?"Đang tải…":"Cập nhật","event-refresh","",busy)}</div>
 <div class="filters">${categories.map((c,i)=>button(c,"filter:"+i,c===category?"selected":"")).join("")}</div>
 ${feed.errors?.length?`<small class="warn">Chưa cập nhật được ${feed.errors.map(escapeText).join(", ")}. Lịch cũ còn hạn được giữ lại.</small>`:""}
 <div id="outlist"></div>${visible.length?"":`<p class="soft">${feed.updatedAt?"Chưa có thông báo còn hạn trong mục này.":"Chưa nhận được lịch. Kiểm tra kết nối rồi chọn Cập nhật."}</p>`}`,"portal");
 for(const event of visible){
  const live=event.source==="Codeforces"&&event.start<=Date.now()&&event.end>Date.now();
  const when=live?event.end:eventTime(event);
  externalRow(PayEvents.safeURL(event.url),event.title,`${event.category} · ${event.source}${event.cached?" · Đã lưu":""}`,`${live?"Đang thi · Kết thúc ":event.source==="Devpost"?"Hạn nộp · ":""}${stampTime(when,event.dateOnly)}${event.dateOnly?" · Theo ngày công bố":""}`);
 }
}
function placeSearch(){
 const start=$("start");
 start.style.removeProperty("--launch-y");
 if(!inLobby||zoom||start.classList.contains("compact"))return;
 const half=$("launch").offsetHeight/2;
 const phone=width<=800&&width<height;
 const firstRow=cam.y+4.9*cam.t-35;
 const gymTop=cam.y+21.7*cam.t-46;
 const target=phone?firstRow-half-9:Math.min(height*.46,gymTop-half-7);
 start.style.setProperty("--launch-y",Math.round(target)+"px");
}
function compactSearch(){
 if(withArt){$("query").blur();$("start").classList.add("compact");}
}
function showSearch(focus=false){
 $("start").classList.remove("compact");
 if(withArt)placeSearch();
 if(focus){
  if($("stage").classList.contains("bare"))control("toggle");
  $("query").focus();
 }
}
function portalCommand(key,val){
 switch(key){
 case "mail":mailPanel();return true;
 case "events":eventPanel();return true;
 case "search":showSearch(true);return true;
 case "filter":category=["Tất cả","AI","Systems","Thuật toán"][+val]||"Tất cả";eventPanel();return true;
 case "event-refresh":update("events:refresh");return true;
 case "mail-connect":case "mail-disconnect":case "mail-refresh":update("mail:"+key.slice(5));return true;
 case "export":exportData();return true;
 case "import":$("restore").click();return true;
 case "restore-ok":finishImport();return true;
 case "data":dataPanel();return true;
 }
 return false;
}
function desk(){
 document.body.classList.add("simple");const el=$("desk"),start=$("start");el.hidden=false;saveState();
 const {phase,next}=studyFocus(),t=current();
 const preview=phase&&t.n>phase.last;
 const job=preview?next:t,clear=!preview&&step()===12;
 const todayLinks=PayWorld.lightLinks(today(),next,"./learn");
 el.innerHTML=`<div class="deskHead"><strong>Pay<span>AI</span></strong>${button("Sao lưu","data")}</div>
 <section class="deskTitle"><small>${zoneNum(S.area)} / 06 &nbsp; · &nbsp; ${step()}/12 bài &nbsp; · &nbsp; ${S.xp} XP</small><h1>${loc().name}</h1><p>${loc().sub}</p></section>
 <div class="choices">${locations.map((l,i)=>button(l.short,"region:"+i,S.area===i?"chosen":"")).join("")}</div>
 <div class="deskGrid"><div><b>${PayCourse.phaseFor(job.n).title} · C${job.n}.${job.i+1}</b>
 ${todayLinks}<h2>${clear?"Đã xong khu vực":job.name}</h2>
 <p>${clear?loc().sub:job.build}</p>
 ${!clear&&job.core?`<small>${job.core.question}</small>`:""}
 ${button(S.claim.size?"Nhận thưởng":!next?"Xem bản đồ":clear?"Qua vùng tiếp theo":preview?"Về bài đang học":todayLinks?"Xem bài dự án kế tiếp":"Mở bài thực hành","current","go")}</div><div>${loc().weeks.map((name,i)=>button(`<small>Chương ${S.area*3+i+1}</small>${name}`,"chapter:"+i)).join("")}</div></div>
 <div class="choices">${button("Ôn trắc nghiệm","fight")}${button("Sổ nhiệm vụ","quests")}${button("Thành tích","profile")}${button("Quà tặng","rewards")}</div>`;
 el.querySelector(".deskHead").after(start);
}
