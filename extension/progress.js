"use strict";
// A tab owns its camera. Progress is shared and concurrent actions on stale
// dialogs are cancelled instead of letting an old tab overwrite another save.
const STATE_KEY="payai-newtab-v1",PLACE_KEY="payai-position-v1",draftEvidence={};
let revision="",storageBlocked=false;
const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
const escapeText=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function advanceProgress(){
 S.zoneStep=locations.map((_,i)=>{
  for(let n=0;n<12;n++)if(!S.done.has(i*12+n))return n;
  return 12;
 });
}
function readPlace(){
 try{
  const pos=JSON.parse(localStorage.getItem(PLACE_KEY));
  if(pos&&[pos.area,pos.x,pos.y].every(Number.isInteger)&&locations[pos.area])return pos;
 }catch{}
 return {area:0};
}
function savePlace(){
 if(!withArt||inLobby||document.hidden)return;
 try{localStorage.setItem(PLACE_KEY,JSON.stringify({area:S.area,x,y}));}catch{}
}
function packed(){
 const {area,...rest}=S;
 return {...rest,done:[...S.done],claim:[...S.claim],seen:[...S.seen],taken:[...S.taken]};
}
const numberIn=(v,max=1e7)=>Number.isSafeInteger(v)&&v>=0&&v<=max?v:0;
const validSpecies=n=>Number.isInteger(n)&&n>=1&&n<=151;
const validTask=n=>Number.isInteger(n)&&n>=0&&n<72;
function checkedState(o){
 if(!o||!Array.isArray(o.done)||!o.proof||!Array.isArray(o.owned)||!o.owned.includes(o.lead)||!o.owned.every(validSpecies))throw Error("Bản lưu không hợp lệ");
 const s=playerState();
 s.reviews=PayReviews.restore(o.reviews);
 s.recall={};
 for(const w of PayCourse.weeks){
  const row=o.recall?.[w.n];
  if(row&&Number.isInteger(row.mask)&&row.mask>=0&&row.mask<8&&/^\d{4}-\d\d-\d\d$/.test(row.at))
   s.recall[w.n]={mask:row.mask,at:row.at};
 }
 s.owned=[...new Set(o.owned)];s.lead=o.lead;s.proof={};
 for(const n of s.owned)s.exp[n]=numberIn(o.exp?.[n]);
 for(const n of o.done.filter(validTask)){
  const p=o.proof[n];
  if(typeof p?.reason!=="string"||!p.reason.trim())continue;
  s.proof[n]={reason:p.reason.slice(0,4000),at:/^\d{4}-\d\d-\d\d$/.test(p.at)?p.at:today(),trainer:validSpecies(p.trainer)?p.trainer:s.lead};
  s.done.add(n);
 }
 s.claim=new Set(o.claim.filter(n=>s.done.has(n)));
 s.seen=new Set(o.seen.filter(n=>Number.isInteger(n)&&n>=0&&n<6));
 s.taken=new Set(o.taken.filter(t=>typeof t==="string"&&/^[0-5]-[0-2]$/.test(t)));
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
function saveState(){
 if(storageBlocked)return false;
 try{
  const raw=JSON.stringify(packed());
  if(raw===revision)return;
  if((localStorage.getItem(STATE_KEY)||"")!==revision){
   restoreState();closePanel();notify("Tiến độ đã đổi ở tab khác. Hãy mở lại bài.");return false;
  }
  localStorage.setItem(STATE_KEY,raw);revision=raw;
 }catch{notify("Chưa lưu được tiến độ. Hãy xuất JSON.");return false;}
}
addEventListener("storage",e=>{
 if(!gameReady||e.key!==STATE_KEY||!e.newValue||e.newValue===revision)return;
 restoreState();
 if(modal.open&&!modal.classList.contains("portal"))closePanel();
 hud();notify("Đã đồng bộ tiến độ từ tab khác.");
});
function proofBox(i,ok,inOrder){
 if(ok)return `<div class="paper"><b>Minh chứng · ${escapeText(S.proof[i]?.at)}</b><p class="evidence">${escapeText(S.proof[i]?.reason)}</p></div>`;
 if(!inOrder)return `<p>Đọc trước bài này hoặc hoàn tất bài hiện tại để mở phần nộp.</p>`;
 const w=PayCourse.weeks[PayCourse.tasks[i].n-1];
 return `<details><summary>Tài liệu, thuật toán và tiếng Anh</summary>${w.refs.map(k=>`<p><a target="_blank" rel="noreferrer" href="${PayCourse.refs[k][1]}">${PayCourse.refs[k][0]} ↗</a></p>`).join("")}<p>DSA C++17 · 45 phút giải bài chính, 45 phút ôn biến thể trong mục Bốn bài trong chương.</p>${w.drills.map(([title,url],j)=>`<p>${j?"Dự phòng":"Bài chính"} · <a target="_blank" rel="noreferrer" href="${url}">${title} ↗</a></p>`).join("")}<p>Tiếng Anh · 3 × 30 phút. Hỏi rõ ticket, viết PR dưới 120 từ, demo 90 giây và trả lời câu hỏi mới.</p><p>${w.english}</p></details>
 <label class="evidence">Minh chứng thực hành<textarea id="proof" rows="3" maxlength="4000" placeholder="Commit, lệnh test, kết quả thực tế và một giới hạn…">${escapeText(draftEvidence[i])}</textarea></label>
 <label><input type="checkbox" id="verified"> Tôi đã chạy và kiểm tra kết quả.</label><small id="validation" role="status"></small>`;
}
function readEvidence(i){
 const box=$("proof");if(!box)return !!draftEvidence[i];
 if(box.value.trim().length<16||!$("verified").checked){$("validation").textContent="Cần ghi minh chứng cụ thể (từ 16 ký tự) và xác nhận đã kiểm tra.";return false;}
 draftEvidence[i]=box.value.trim();return true;
}
function exportData(){
 const data={schemaVersion:2,done:{},at:{},proof:{}};
 for(const i of S.done){
  const id=PayCourse.tasks[i].id,p=S.proof[i];data.done[id]=1;data.at[id]=p.at;
  data.proof[id]={...p,updated:new Date().toISOString(),exp:S.claim.has(i)?0:90};
 }
 const json={version:2,app:"hoang-backend-tracker",data,newtab:packed(),place:readPlace()};
 const url=URL.createObjectURL(new Blob([JSON.stringify(json,null,2)],{type:"application/json"}));
 const a=document.createElement("a");a.href=url;a.download=`PayAI-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
function dataPanel(){
 panel("Tiến độ trên máy",`<p>${S.done.size}/72 nhiệm vụ. Bản sao chỉ chứa dữ liệu học và trò chơi, không chứa thư hay quyền truy cập.</p><div class="menu">${button("Xuất JSON","export","primary")}${button("Nhập JSON","import")}</div>`);
}
// Reuse the v2 import rules on the website's first visit. Existing game records win.
function mergeLearning(next,data,keepUnverified=false){
 for(const [i,{id}] of PayCourse.tasks.entries()){
  if(!data.done?.[id]||next.done.has(i))continue;
  const old=data.proof?.[id],at=old?.at||data.at?.[id];
  const reason=[old?.reason,old?.url].find(s=>typeof s==="string"&&s.trim());
  if(!reason&&!keepUnverified)continue;
  next.proof[i]={reason:reason?.slice(0,4000)||"Đã hoàn thành trên lịch cũ · chưa có minh chứng",
   at:/^\d{4}-\d\d-\d\d$/.test(at)?at:today(),trainer:next.lead};
  next.done.add(i);
  const r=rewardsFor(i);
  next.xp+=r.xp;next.exp[next.lead]=(next.exp[next.lead]||0)+r.exp;
 }
}
let pendingImport;
$("restore").addEventListener("change",async e=>{
 const file=e.target.files[0];e.target.value="";if(!file)return;
 try{
  if(file.size>12*1024*1024)throw Error();
  const raw=JSON.parse(await file.text());
  if(raw.version!==2||!raw.data?.done||!raw.data?.proof)throw Error();
  const next=raw.newtab?checkedState(raw.newtab):checkedState(packed());
  if(!raw.newtab)mergeLearning(next,raw.data);
  pendingImport={next,place:raw.newtab?raw.place:null};
  panel("Xác nhận nhập",`<p>${raw.newtab?"Thay tiến độ trò chơi hiện tại bằng bản lưu đã chọn.":"Gộp minh chứng học từ PayAI v2. Đội hình hiện tại được giữ nguyên."}</p><p>Sau khi nhập sẽ có ${next.done.size}/72 bài. Hiện có ${S.done.size}/72 bài.</p><div class="menu">${button("Xuất bản hiện tại","export")}${button("Xác nhận nhập","restore-ok","primary")}</div>`);
 }catch{pendingImport=null;panel("Không nhập được",`<p>Chọn bản sao JSON phiên bản 2 từ PayAI. Tiến độ hiện tại chưa thay đổi.</p>`);}
});
function finishImport(){
 if(!pendingImport)return;
 const {next,place}=pendingImport;pendingImport=null;S=next;S.intro=true;advanceProgress();saveState();
 const region=Number.isInteger(place?.area)&&locations[place.area]?place.area:0;
 changeRegion(region);
 if(withArt&&[place?.x,place?.y].every(Number.isInteger)&&checkFloor(region,place.x,place.y)){x=place.x;y=place.y;prev=trail=[x,y];syncPos();savePlace();}
 notify("Đã nhập tiến độ.");
}

function recallPanel(n){
 const w=PayCourse.weeks[n-1];
 if(!w)return;
 const mark=S.recall?.[n],recent=PayCourse.weeks.slice(Math.max(0,n-4),n);
 const pass=recent.filter(t=>S.recall?.[t.n]?.mask===7).length;
 const retry=recent.filter(t=>S.recall?.[t.n]&&S.recall[t.n].mask!==7);
 panel("Ôn biến thể · Chương "+n,`
 <div class="paper"><b>${n===1?"Đo đầu vào":"Vận dụng kiến thức của bài DSA trước"} · 45 phút</b><p>${w.transfer}</p></div>
 <p>5 phút dự đoán, 25 phút viết C++17, 10 phút kiểm thử và 5 phút giải thích. Nếu cần, xin một gợi ý sau lần thử đầu.</p>
 ${["Tự giải trong 45 phút, không dùng gợi ý","Đã thử ca biên và thấy test phát hiện lỗi trước khi sửa","Giải thích được kết quả, thời gian và bộ nhớ"].map((v,i)=>`<p><label><input id="skill${i}" type="checkbox" ${mark?.mask&(1<<i)?"checked":""}> ${v}</label></p>`).join("")}
 <small>${mark?"Đã lưu "+mark.at+" · ":""}Tự đánh giá đến chương ${n} · đạt ${pass}/${recent.length}. Mục tiêu 3/4 chương gần nhất. Không cộng XP.</small>
 ${retry.length?`<p>Thử lại sau 7 ngày · Chương ${retry.map(t=>t.n).join(", ")}</p>`:""}
 <div class="menu">${button("Về chương "+n,"source:"+n)}${button("Lưu tự đánh giá","mark-recall:"+n,"primary")}</div>`);
}
