"use strict";
const bossPrompts=[
 "Từ máy sạch, chạy CI trên PostgreSQL thật rồi nâng cấp DB có sẵn. Tìm bằng chứng quyền truy cập vẫn đúng.",
 "Cho hai tiến trình tranh một ví, ngắt phản hồi và gửi lại. Đối chiếu số dư, bút toán và outbox từ kết nối mới.",
 "So sánh quy tắc, logistic và MLP trên AML mô phỏng. Bảo vệ lựa chọn khi chỉ được xem 20 cảnh báo mỗi ngày.",
 "Đối chiếu Python và Java trên cùng fixture, làm hỏng phiên bản mới rồi phát lại hàng chờ.",
 "Từ trace, chọn một điểm nghẽn và kiểm tra bằng ba cặp A/B cùng tải. Đọc lại hết các trang và kiểm ID.",
 "Phục hồi sự cố từ bản sao sạch trong 45 phút. Bảo vệ một đánh đổi kiến trúc bằng log và số đo."
];
const chapters=[
 ["Java 21 và Maven Wrapper hoặc một dự án mẫu","HTTP thành công và dịch vụ sẵn sàng có giống nhau?","Kiểm ngay lúc khởi động hay khi nhận yêu cầu?"],
 ["PostgreSQL thử nghiệm có thể tạo lại","Dữ liệu cũ có thể khác fixture trống ở đâu?","Kiểm thử nhanh bằng mock hay chạy tích hợp thật?"],
 ["Hai tài khoản thử và tài nguyên thuộc từng tài khoản","Quyền trên một ví có áp dụng cho mọi ví?","Kiểm quyền ở service hay ngay truy vấn?"],
 ["Hai ví thử và bảng bút toán","Nếu dừng sau bước ghi nợ, ai chịu phần chênh?","Lưu số dư sẵn hay tính lại từ sổ?"],
 ["Hai kết nối tới cùng DB và ví thử","Client có thể lặp lại sau khi commit không?","Chờ khóa hay trả chi phí rollback và retry?"],
 ["Sổ cái và worker cục bộ có thể dừng","Worker có thể nhận lại chính sự kiện vừa xử lý không?","Gửi ngay hay ghi outbox và chấp nhận trễ?"],
 ["CSV mô phỏng và bảng SQL mẫu, không cần API chuyển tiền","Mỗi cột đã có ở thời điểm ra quyết định chưa?","Bỏ dòng lỗi hay cô lập để xử lý lại?"],
 ["Tập validation theo thời gian với nhãn mô phỏng","Nếu hầu hết nhãn là âm, accuracy nói được gì?","Ưu tiên chính xác hay giảm bỏ sót trong cùng ngân sách?"],
 ["Batch có hai lớp và môi trường PyTorch CPU","Nếu đổi seed, kết luận có giữ nguyên?","MLP có đáng thêm độ phức tạp so với logistic?"],
 ["Mô hình đã export hoặc mô hình mẫu tương thích, schema và fixture chung cho Python và Java","Hai runtime có cùng thứ tự cột, dtype và chuẩn hóa?","Chuẩn hóa trong đồ thị hay trong mỗi client?"],
 ["Luồng sự kiện mẫu và mô hình có thể tắt","Điểm chưa có được phân biệt với điểm 0 thế nào?","Chấm đồng bộ hay qua hàng đợi?"],
 ["Hai phiên bản mô hình và log có timestamp","Sự kiện chưa chấm có biến mất khỏi mẫu số?","Chạy song song hay chuyển toàn bộ lưu lượng?"],
 ["API thử, worker và máy phát tải có đo CPU","Máy phát có thực sự tạo được tải yêu cầu?","Đổi thông lượng lấy độ trễ đuôi đến mức nào?"],
 ["Trace và cấu hình đối chứng lặp lại được","Tác động có vượt dao động giữa các lần đo?","Giảm p99 phải trả thêm bao nhiêu RAM hoặc CPU?"],
 ["Snapshot xếp hạng có đồng điểm và API cũ","Điều gì đổi giữa hai lần lấy trang?","Giữ snapshot hay luôn trả dữ liệu mới nhất?"],
 ["Môi trường biệt lập và bản sao DB mô phỏng","Bản sao lưu gần nhất có thực sự phục hồi được?","Khôi phục nhanh hơn có tăng lượng dữ liệu mất?"],
 ["Một phiên bản PayAI có thể chạy lại và log đã lọc","Người khác có cần cấu hình ngầm trên máy của bạn?","Bằng chứng nào đáng giữ khi chỉ có ba phút?"],
 ["Bản phát hành thử, dữ liệu cũ và kịch bản phục hồi","Kết luận nào không còn đúng khi tải tăng mười lần?","Lúc nào quay lui an toàn hơn sửa tại chỗ?"]
];
const hotQuestions=[
 "Hệ thống phải bảo đảm điều gì khi hai lệnh cùng đến?",
 "Nếu cả hai cùng đọc được 100.000 VND thì sao?",
 "Vì sao kiểm tra balance trước khi update chưa đủ?",
 "Transaction có tự giải quyết mọi race condition?",
 "Hai application instance dùng synchronized trong Java có bảo vệ được dữ liệu chung?",
 "Database quyết định transaction nào được ghi như thế nào?",
 "Khi nào xuất hiện deadlock?",
 "Có thể tránh khóa tường minh bằng cách nào? Bên dưới còn đồng bộ gì?",
 "Khi tranh chấp tăng, phương án nào phù hợp và đo bằng gì?"
];
const deepLayers=[
 ["Business","Bảo toàn tiền, sổ kép, idempotency và bất biến số dư. Nếu chỉ nhìn số dư cuối thì bỏ sót lỗi gì?","retry"],
 ["Application","Java Thread, race condition, atomicity, synchronization, Spring Transaction. Hai JVM có dùng chung monitor?","race"],
 ["Database","MVCC, isolation levels, row-level locking, optimistic và pessimistic locking, atomic conditional update, deadlock detection. Khi chờ xong, điều kiện nào cần được kiểm lại?","locking"],
 ["Operating System","Thread scheduling, blocking, context switching, lock contention. Luồng đang đợi có tiêu thụ CPU như khi chạy?","contention"],
 ["Hardware","CPU cache, cache coherence, atomic instructions, memory ordering. Một lệnh nguyên tử có thể bảo vệ cả hai bút toán?","memory"]
];
const linkOut=(title,url)=>`<a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
const nodeButton=id=>button((S.learning.records[id]?"◆ ":"◇ ")+PayStudy.name(id),"node:"+id);
const rowButton=(title,sub,key)=>button(`<span><b>${title}</b><small>${sub}</small></span>${svg("forward")}`,key,"list");
const taskButton=t=>rowButton("C"+t.n+"."+(t.i+1)+" · "+t.name,locations[t.site].name,"study:"+taskIndex(t));
function principles(t){
 const a=PayNotes[t.id],w=PayCourse.weeks[t.n-1],hot=t.id==="pay-w05-3";
 const [need,assume,trade]=chapters[t.n-1];
 const block=(name,body,open=false)=>`<details ${open?"open":""}><summary>${name}</summary>${body}</details>`;
 const questions=hot?hotQuestions:[...new Set([t.core?.question,a.quiz].filter(Boolean))];
 const layers=hot?`<p>Monitor và thứ tự bộ nhớ chỉ điều phối các luồng dùng chung bộ nhớ. Hai tiến trình cần quy tắc nhất quán tại nơi ghi dữ liệu chung. Chọn bất kỳ tầng nào.</p>${deepLayers.map(([title,desc,id],i)=>block((i+1)+" · "+title,`<p>${desc}</p>${nodeButton(id)}`)).join("")}`:"";
 const problem=hot?"Một ví có 100.000 VND. Hai yêu cầu đồng thời muốn chuyển 80.000 VND mỗi yêu cầu.":a.ask;
 return `<div class="principles">
 ${block("01 · Vấn đề",`<h3>${escapeText(problem)}</h3><small>Để thử trên máy · ${need}</small>`,true)}
 ${block("02 · Nguyên lý",`<p>${hot?"Tổng tiền phải được bảo toàn. Không chi vượt số dư. Mỗi lần chuyển được chấp nhận có đúng một cặp bút toán.":escapeText(a.why)}</p>`)}
 ${block("03 · Giả định",`<p>${assume}</p><p>Chọn một dòng trong bảng mẫu. Nếu điều kiện đầu vào thay đổi thì kết quả nào còn đúng?</p>`)}
 ${block("04 · Nghĩ trước khi code","<ol>"+questions.map(q=>"<li>"+escapeText(q)+"</li>").join("")+"</ol>",true)}
 ${block("05 · Xây dựng","<p>"+escapeText(t.build)+"</p>")}
 ${block("06 · Thử làm hỏng",`<p>Trên dữ liệu thử, ${hot?"đặt barrier trước khi lấy kết nối. Cho cả hai phiên đọc cùng số dư rồi thử ghi, sau đó đảo chiều A → B và B → A.":"đổi một điều kiện của ca mẫu «"+escapeText(a.rows[1].join(" · "))+"». Dự đoán phép kiểm nào sẽ thất bại."}</p>${block("Gợi ý","<p>"+escapeText(a.tip)+"</p>")}`)}
 ${block("07 · Đào sâu",layers+w.refs.map(k=>"<p>"+linkOut(...PayCourse.refs[k])+"</p>").join(""))}
 ${block("08 · Thí nghiệm",`<p>Ghi dự đoán, giữ cố định dữ liệu ban đầu và đổi một biến mỗi lượt.</p><p>${escapeText(t.verify)}</p>${hot?taskButton(PayCourse.tasks[19]):""}`)}
 ${block("09 · Đánh đổi","<p>"+trade+"</p>")}
 ${block("10 · Áp dụng vào PayAI",`<p>${w.out}. Phần nào phụ thuộc vào kết quả của “${t.name}”?</p><p>${escapeText(a.steps.at(-1))}</p>`)}
 ${block("11 · Phản biện",`<p>${escapeText(a.quiz)} Nếu chỉ được xem một log hoặc test, bạn chọn gì để bác bỏ kết luận của mình?</p>${block("Xem gợi ý trả lời","<p>"+escapeText(a.answer)+"</p>")}`)}
 ${block("12 · Kiến thức liên quan",`<div class="filters">${PayLibrary.related(t).map(n=>nodeButton(n.id)).join("")}</div>`)}
 </div>`;
}
function studyTools(id){
 const r=S.learning.records[id];
 const toggle=(key,label)=>`<button type="button" aria-pressed="${!!r[key]}" data-action="mark:${key}">${label}</button>`;
 return `<section class="studyTools" data-id="${id}"><div class="filters">
 ${toggle("viewed","Đã xem")}${toggle("star","★ Bookmark")}${toggle("later","Để về máy làm")}
 ${toggle("practiced","Đã thực hành")}${toggle("verified","Đã kiểm chứng")}
 </div><label>Ghi chú riêng · tự lưu<textarea rows="2" maxlength="4000" data-note="${id}" placeholder="Dự đoán, mốc video, điều muốn thử…">${escapeText(r.note)}</textarea></label>
 <small>Trạng thái do bạn tự ghi. Nghiệm thu kỹ thuật lưu riêng ở Boss.</small></section>`;
}
function library(){
 const s=S.learning;
 panel("Thư viện PayAI",`<p>Học theo sở thích, ngoài ngân sách 270 giờ. Hai khóa Harvard theo bài giảng chính thức. Các lộ trình khác do PayAI chọn từ nguồn gốc.</p>
 <div class="filters">${button("Học toàn bộ","full-course",!s.essentials?"selected":"")}${button("PayAI Essentials","essentials",s.essentials?"selected":"")}${button("Đã lưu","saved")}</div>
 <div class="catalog">${PayLibrary.courses.map(c=>{
  const rows=lessons(c);
  return rowButton(c.name,`${rows.filter(n=>s.records[n.id]?.viewed).length}/${rows.length} đã xem`,"course:"+c.id);
 }).join("")}</div>`,"study");
}
const lessons=c=>c.lessons.filter(l=>!S.learning.essentials||l.essential);
function coursePanel(c){
 const last=S.learning.recent.find(id=>lessons(c).some(n=>n.id===id));
 panel(c.name,`<div class="menu">${button("Thư viện","library")}${button(S.learning.essentials?"Học toàn bộ":"PayAI Essentials","mode:"+c.id)}${last?button("Tiếp tục · "+PayStudy.name(last),"node:"+last,"primary"):""}</div>
 <p>${linkOut("Nguồn gốc",c.url)} · ${S.learning.essentials?"PayAI Essentials":"Toàn bộ lộ trình"}</p>
 ${lessons(c).map(n=>{
  const r=S.learning.records[n.id];
  return rowButton((r?.viewed?"✓ ":"")+(n.video?c.lessons.indexOf(n)+". ":"")+n.title,
    [n.essential?"PayAI":"Mở rộng",n.minutes?"≈ "+n.minutes+" phút":"",r?.star?"★":"",r?.later?"Để sau":""].filter(Boolean).join(" · "),"node:"+n.id);
 }).join("")}`,"study");
}
function nodePanel(id){
 const n=PayLibrary.nodes.get(id),c=PayLibrary.courses.find(c=>c.id===n.course);
 const next=c.lessons.slice(c.lessons.indexOf(n)+1).find(l=>!S.learning.essentials||l.essential);
 const r=PayStudy.visit(S.learning,id);hud();
 panel(n.title,`<div class="spread">${button("‹ "+c.name,"course:"+c.id)}${button("Tập trung","focus")}</div>
 <div class="pay-focus"><b>${n.essential?"PayAI Essentials":"Mở rộng"}${n.minutes?" · ≈ "+n.minutes+" phút theo phụ đề":""}</b><p>${n.note}</p></div>
 <div class="sources">${n.video?linkOut("▶ Xem video",n.video):""}${linkOut("Bài học",n.url)}${n.exercise?linkOut("Bài tập",n.exercise):""}</div>
 <h3>Thử trong PayAI</h3><p>${n.practice}</p>
 <div class="menu">${button(r.complete?"Hoàn tác":"Đã xong","finish-node:"+id)}${next?button("Bài tiếp theo · "+next.title,"node:"+next.id,"primary"):button("Thư viện","library","primary")}</div>
 ${Companion.badge()}${studyTools(id)}
 <h3>Dùng trong dự án</h3>${n.tasks.map(taskButton).join("")}
 <details open><summary>Kiến thức lân cận</summary><div class="filters">${n.links.map(nodeButton).join("")}${button("Bản đồ kiến thức","graph")}</div></details>`,"study");
}
function graph(){
 const nodes=[...PayLibrary.nodes.values()];
 panel("Bản đồ kiến thức",`<input type="search" id="lookup" placeholder="Tìm chủ đề hoặc tên nhiệm vụ…" aria-label="Tìm kiến thức"><p>◆ Đã khám phá · ◇ Chưa khám phá</p><div id="neighborhood"></div>`,"study");
 const render=()=>{
  const q=$("lookup").value.trim().toLowerCase();
  const groups=locations.map((l,i)=>{
   const visible=nodes.filter(n=>n.tasks.some(t=>t.site===i)&&[n.title,n.note,...n.tasks.map(t=>t.name)].join(" ").toLowerCase().includes(q));
   return visible.length?`<details ${q||i===S.area?"open":""}><summary>${l.name} · ${visible.length}</summary><div class="filters">${visible.map(n=>nodeButton(n.id)).join("")}</div></details>`:"";
  });
  $("neighborhood").innerHTML=groups.join("")||"Chưa tìm thấy chủ đề.";
 };
 $("lookup").oninput=render;render();
}
function savedPanel(){
 const {records,recent}=S.learning;
 const group=(label,test)=>`<h3>${label}</h3>${recent.filter(id=>test(records[id])).map(id=>rowButton(PayStudy.name(id),escapeText(PayLibrary.nodes.get(id)?.practice||PayStudy.tasks.get(id).build),"resume:"+id)).join("")||"<small>Chưa có bài</small>"}`;
 panel("Đã lưu và đang học",group("Để về máy làm",r=>r?.later)+group("Bookmark",r=>r?.star)+group("Ghi chú",r=>r?.note)+group("Đã mở gần đây",()=>true),"study");
}
function studyStats(){
 const {records}=S.learning,all=[...PayLibrary.nodes.values()];
 const count=k=>all.filter(l=>records[l.id]?.[k]).length;
 const bosses=PayReviews.stages.filter(g=>PayReviews.inspect(g,S.reviews?.[g.week]).ok).length;
 const gaps=PayStudy.gaps(S.learning,S.done);
 const verified=PayCourse.tasks.filter(t=>records[t.id]?.verified).length;
 return `<div class="paper">Nhiệm vụ chính · ${S.done.size}/72<br>Nhánh phụ · ${count("complete")}/${all.length} bài hoàn thành<br>
 Khóa học · ${count("viewed")}/${all.length} bài đã xem<br>Boss · ${bosses}/6 tự kiểm đạt<br>
 Kiến thức · ${all.filter(n=>records[n.id]).length}/${all.length} đã mở<br>Thực hành · ${verified}/72 tự xác nhận đã kiểm chứng</div>
 <h3>Thành tích</h3><p>${[count("viewed")>=3?"★ Người ham học":"",verified?"★ Nhà thực nghiệm":"",bosses?"★ Chinh phục Boss":""].filter(Boolean).join(" · ")||"Xem ba bài để nhận sao Người ham học."}</p>
 <h3>Những điều bạn có thể chưa biết</h3><div class="filters">${gaps.map(nodeButton).join("")}${button("Để về máy làm · "+Object.values(records).filter(r=>r.later).length,"saved")}</div>`;
}
function homeStudy(){
 const t=current(),state=S.learning,last=state.recent[0],suggestions=PayStudy.suggest(state,S.done,t,matchMedia("(max-width:760px)").matches);
 const prefs=Object.entries(PayStudy.options).map(([k,values],i)=>`<label>${["Thiết bị","Hoạt động","Thời gian","Năng lượng"][i]}<select data-pref="${k}">${values.map((v,j)=>`<option value="${j}" ${state.prefs[k]===j?"selected":""}>${v}</option>`).join("")}</select></label>`).join("");
 const saved=Object.values(state.records).filter(r=>r.later).length;
 const path=studyFocus().next;
 return `<section class="journey">
 <div class="deskTitle">${button(`${icon("mini"+(S.lead>=Companion.id?evolved():Companion.id))}<span>${S.lead>=Companion.id?species[evolved()]+" · Lv. "+palLevel():"Bạn đồng hành"}<small>${S.lead>=Companion.id?"Đổi dạng":"Gặp Đốm"}</small></span>`,S.lead===Forge.id?"forge":"companion","summon")}<small>${S.done.size} / 72 NHIỆM VỤ &nbsp; · &nbsp; ${S.xp} XP</small><h1>Hôm nay muốn khám phá gì?</h1></div>
 <div class="deskGrid"><div class="journey-main"><b>${loc().name} · C${t.n}.${t.i+1} ${S.done.has(goalIndex())?"✓":""}</b>
 <h2>${t.name}</h2><p>${escapeText(PayNotes[t.id].ask)}</p>
 <img class="desk-figure" src="learn/art/${t.id}.svg" alt="Minh họa · ${t.name}">
 <div class="choices">${button("Xây dựng PayAI","current","go")}${button("Đào sâu vấn đề","deep")}</div></div>
 <div class="journey-side">${button(`<small>Tiếp tục hành trình</small>${last?PayStudy.name(last):t.name} ›`,"resume:"+(last||t.id),"resume")}
 <div class="paths">${[["Khám phá kiến thức","graph"],["Xem một khóa học","library"],["Thử thách Boss","reviews"],["Ôn tập","fight"],["Khám phá bất ngờ","surprise"],["Để về máy làm · "+saved,"saved"]].map(([v,k])=>button(v,k)).join("")}</div>
 <details><summary>Chọn thiết bị, thời gian và năng lượng</summary><div class="prefs">${prefs}</div></details></div></div>
 <div class="suggestions">${suggestions.map(r=>button(`<small>${r.why}</small>${r.label} ›`,"suggest:"+suggestions.indexOf(r),"suggest")).join("")}</div>
 <div class="choices regions">${locations.map((r,i)=>button(`${r.name} <small>${S.zoneStep[i]}/12</small>`,"region:"+i,i===S.area?"chosen":"")).join("")}</div>
 <div class="chapters">${loc().weeks.map((_,i)=>{
  const n=S.area*3+i;
  return button(`<small>Chương ${n+1} · ${countDone(n*4,4)}/4</small>${PayCourse.weeks[n].title}`,"chapter:"+i);
 }).join("")}</div>
 <div class="choices minor">${button("Chuyện trong vùng","stories")}${button("Charcadet","forge")}${button("Sổ nhiệm vụ","quests")}${button("Thành tích","profile")}${button("Quà tặng · "+(S.claim.size+Number(S.gift)),"rewards")}${button("Lịch 10 tuần","schedule")}${withArt?button("Sao lưu","data"):""}${path?button("Lộ trình gợi ý · C"+path.n+"."+(path.i+1),"study:"+taskIndex(path)):""}</div></section>`;
}
function studyCommand(key,value){
 const s=S.learning,c=PayLibrary.courses.find(c=>c.id===value);
 switch(key){
 case "suggest":{
  const item=PayStudy.suggest(s,S.done,current(),matchMedia("(max-width:760px)").matches)[+value];
  if(item)control(item.action);
  break;
 }
 case "explore":panel("PayAI",homeStudy(),"explore");break;
 case "resume":
  if(PayStudy.tasks.has(value))actions("study",null,taskIndex(PayStudy.tasks.get(value)));
  else nodePanel(value);
  break;
 case "deep":{
  taskPanel(goalIndex());
  const section=modal.querySelectorAll(".principles>details")[6];
  section.open=true;section.scrollIntoView({block:"start"});break;
 }
 case "focus":
  modal.classList.toggle("focused");
  modal.querySelector('[data-action="focus"]').textContent=modal.classList.contains("focused")?"Thu gọn":"Tập trung";break;
 case "surprise":nodePanel(shuffle([...PayLibrary.nodes.keys()])[0]);break;
 case "full-course":case "essentials":s.essentials=key==="essentials";saveState();library();break;
 case "library":library();break;
 case "mode":s.essentials=!s.essentials;saveState();coursePanel(c);break;
 case "course":coursePanel(c);break;
 case "graph":graph();break;
 case "saved":savedPanel();break;
 case "node":nodePanel(value);break;
 case "finish-node":
  const record=s.records[value]??={};
  record.complete=!record.complete;
  if(record.complete)Companion.record(value);
  nodePanel(value);break;
 case "mark":{
  const tools=modal.querySelector(".studyTools"),r=s.records[tools.dataset.id]??={};
  const b=tools.querySelector('[data-action="mark:'+value+'"]');
  r[value]=b.getAttribute("aria-pressed")!=="true";
  if(value==="viewed"&&r.viewed&&PayLibrary.nodes.has(tools.dataset.id)){
   Companion.record(tools.dataset.id);
   const badge=modal.querySelector(".buddy");
   if(badge){badge.outerHTML=Companion.badge();paintImages(modal);}
  }
  b.setAttribute("aria-pressed",r[value]);hud();break;
 }
 default:return false;
 }
 return true;
}
document.addEventListener("change",e=>{
 const {pref}=e.target.dataset;
 if(!pref)return;
 const value=+e.target.value;
 editState(()=>{
  S.learning.prefs[pref]=value;hud();
  if(modal.open&&modal.classList.contains("explore"))studyCommand("explore");
  const root=modal.open?modal:$("desk"),details=root.querySelector(".journey details");
  if(details){details.open=true;details.querySelector('[data-pref="'+pref+'"]').focus({preventScroll:true});}
 });
});
document.addEventListener("input",e=>{
 const {note,proof}=e.target.dataset;
 if(!note&&proof===undefined)return;
 const id=note||PayCourse.tasks[+proof].id,value=e.target.value,field=note?"note":"draft";
 const box=e.target,previous=box.dataset.previous??box.defaultValue;
 box.dataset.previous=value;
 editState(()=>{
  const record=S.learning.records[id];
  if(!record)return;
  const current=record[field]??(note?"":S.proof[proof]?.reason||"");
  if(current!==previous&&current!==value){
   box.value=current;box.dataset.previous=current;
   const conflict=document.createElement("div");
   conflict.className="paper";conflict.setAttribute("role","alert");
   conflict.innerHTML="<b>Tab khác vừa sửa mục này. Bản trên máy đã được giữ. Sao chép phần muốn gộp từ bản nháp dưới đây.</b><textarea readonly></textarea>";
   conflict.querySelector("textarea").value=value;
   box.after(conflict);
   return;
  }
  record[field]=value;saveState();
 });
});
