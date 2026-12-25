"use strict";
// The screen: one lesson as a T-account, the list of lessons, and the learner's data. The address decides which.
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const App=(()=>{
 const {index,code}=PayStudy,main=$("main");
 const plan=PayPlan.map(([c,day,what,why,done,note])=>({t:PayStudy.at(c),day,what,why,done,note}));
 const planned=new Map(plan.map(r=>[r.t,r])),rest=PayCourse.tasks.filter(t=>!planned.has(t));
 const isDone=t=>Store.state.done.includes(index(t)),next=()=>[...planned.keys(),...rest].find(t=>!isDone(t));
 const rec=t=>Store.state.learning.records[t.id]||{};
 // Text typed before a lesson is finished is a draft. Finishing turns it into the saved result.
 const proof=t=>rec(t).draft??Store.state.proof[index(t)]?.reason??"";
 const late=()=>PayCourse.tasks.filter(t=>isDone(t)&&rec(t).rep&&PayStudy.dueOn(rec(t).rep)<=Store.day())
  .sort((a,b)=>PayStudy.dueOn(rec(a).rep).localeCompare(PayStudy.dueOn(rec(b).rep)));

 const names=["Chủ nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"];
 const short=day=>+day.slice(8)+"/"+ +day.slice(5,7);
 // A planned day that has gone by is not shown: there is no debt here.
 const when=day=>day===Store.day()?"Hôm nay":day>Store.day()?names[new Date(day).getUTCDay()]+" "+short(day):"";
 const weeks=new Map();
 for(const r of plan){
  const monday=Date.parse(r.day)-(new Date(r.day).getUTCDay()+6)%7*864e5;
  const key=[monday,monday+6*864e5].map(ms=>short(new Date(ms).toISOString().slice(0,10))).join(" – ");
  weeks.set(key,[...(weeks.get(key)||[]),r]);
 }

 // Marks what a lesson puts in backticks, and what cannot be anything but code: commands, routes, calls, SQL.
 const token=/`[^`]+`|\.?[\\/]?mvnw(?:\.cmd)?(?: (?:test|verify|spring-boot:run))?|curl\.exe -i \S+\w|docker (?:info|compose [\w -]+\w(?![\wÀ-ỹ])|stats [\w-]+)|\bgit diff [\w~ ]+\w|\bpython [\w.]+\.py|(?:GET|POST) \/[\w/{}-]+|https?:\/\/\S+\w|\/api\/[\w/{}-]+|@[A-Z]\w+|[\w$.]+\((?:[^()]|\([^()]*\))*\)(?:\.\w+\((?:[^()]|\([^()]*\))*\))*|\.?[\w./-]+\.(?:java|xml|csv|py|sql|yml|cjs|js|json)\b|jdbc:\S+\w|\b[a-z]+(?:_[a-z0-9]+)+\b|\b[A-Z]+(?:_[A-Z]+)+\b|SELECT [\w*(), ]+ FROM \w+(?: (?:WHERE|ORDER BY|GROUP BY) \w+(?:='\w+')?)*|\b(?:SELECT FOR UPDATE|GROUP BY|INSERT|UPDATE|COMMIT|ROLLBACK)\b/g;
 function mark(text){
  let out="",at=0;
  for(const m of text.matchAll(token)){
   const s=m[0].replaceAll("`","");
   out+=esc(text.slice(at,m.index))+`<code${s.length>28?` class="long"`:""}>${esc(s)}</code>`;at=m.index+m[0].length;
  }
  return out+esc(text.slice(at));
 }
 const button=(label,action,cls="")=>`<button type="button" data-do="${action}" class="${cls}">${label}</button>`;
 const block=text=>`<div class="code"><pre tabindex="0">${esc(text)}</pre>${button("Chép","copy")}</div>`;
 const fold=(id,label,body,group="")=>`<details id="${id}" ${group&&`name="${group}"`}><summary>${label}</summary>${body}</details>`;
 // "web POST>file DTO" is a path of named steps, "#A=3>B=1" a row of numbers.
 const flow=pic=>pic[0]==="#"?pic.slice(1).replaceAll("="," ").split(">").join(", "):pic.split(">").map(p=>p.slice(p.indexOf(" ")+1)).join(" → ");

 function recall([t,...more]){
  return `<section class="recall" aria-label="Nhớ lại">${fold("answer",`<span><b>Nhớ lại ${code(t)}</b> ${mark(PayNotes[t.id].quiz)}</span><span class="hint">Đáp án</span>`,
   `<p>${mark(PayNotes[t.id].answer)}</p><p class="row">${button("Nhớ đúng","right:"+t.id)}${button("Chưa đúng","wrong:"+t.id)}${more.length?`<span>Còn ${more.length} câu nữa.</span>`:""}</p>`)}</section>`;
 }
 function lesson(name){
  const now=next(),t=PayStudy.at(name)||PayStudy.tasks.get(name)||now,due=t===now?late():[];
  document.title=t?code(t)+" "+t.name:"PayAI";
  if(!t)return `${due.length?recall(due):""}<h1 id="title" tabindex="-1">Xong cả ${PayCourse.tasks.length} bài</h1><p class="lead">Mở Các bài để xem lại bài bất kỳ.</p>`;
  const n=PayNotes[t.id],r=planned.get(t),i=index(t),done=isDone(t),head=n.rows[0];
  // The first open lesson of the other track, for the hours the schedule gives to it.
  const side=plan.find(r=>!isDone(r.t)&&r.t.n>18!==now.n>18)?.t;
  const date=done?Store.state.completedAt[i]?"xong "+short(Store.state.completedAt[i]):"đã xong":r?when(r.day):"";
  return `${due.length?recall(due):""}
  <div class="top"><h1 id="title" tabindex="-1">${esc(t.name)}</h1><p>${code(t)}${date?", "+date:""}</p></div>
  <p class="lead">${r?`${mark(r.what)} <span>${mark(r.why)}</span>`:mark(t.build)}</p>
  <div class="t" id="t" data-task="${i}"><section><h2>Làm</h2><div>
   <ol>${n.steps.map((s,j)=>`<li><label><input type="checkbox" data-tick="${j}" ${rec(t).steps?.includes(j)?"checked":""}><span>${mark(s)}</span></label></li>`).join("")}</ol>
   ${r?.note?`<p class="note">${mark(r.note)}</p>`:""}
   ${fold("de","Đề bài và tài liệu",`${r?`<p>${mark(t.build)}</p><p>${mark(t.verify)}</p>`:""}<ul>${PayCourse.weeks[t.n-1].refs.map(k=>`<li><a href="${PayCourse.refs[k][1]}" target="_blank" rel="noreferrer">${esc(PayCourse.refs[k][0].replace(" • ",": "))}</a></li>`).join("")}</ul>`,"help")}
   ${fold("lenh","Lệnh chạy",(n.lab||labFor(t)).map(l=>`<h3>${esc(l.title)}</h3><p>${mark(l.note)}</p>${block(l.code)}`).join(""),"help")}
   ${fold("goi","Gợi ý",`<p class="flow">${mark(flow(n.pic))}</p><p>${mark(n.tip)}</p><p>${mark(n.why)}</p>`,"help")}
   ${fold("ma","Mã mẫu",block(n.code),"help")}
   ${rec(t).note?fold("chep","Ghi chú",`<textarea id="note" rows="4" maxlength="4000" aria-label="Ghi chú">${esc(rec(t).note)}</textarea>`,"help"):""}
  </div></section><section><h2>Phải thấy</h2><div>
   <p>${mark(r?r.done:t.verify)}</p>
   <div class="scroll"><table><thead><tr>${head.map(c=>`<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${n.rows.slice(1).map(row=>`<tr>${row.map(c=>`<td>${mark(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
   <label for="proof">Kết quả bạn thấy</label><textarea id="proof" rows="3" maxlength="4000" placeholder="Dán lệnh đã chạy và kết quả vào đây. Tự lưu.">${esc(proof(t))}</textarea>
   <p class="end row">${done?button("Bỏ đánh dấu xong","undo:"+i):button("Xong bài này","done:"+i,"main")}${now&&t!==now?`<a href="#">Về bài đang học: ${code(now)}</a>`:side?`<a href="#${code(side)}">Học song song: ${code(side)}</a>`:""}</p>
  </div></section></div>`;
 }
 function list(){
  const now=next(),count=plan.filter(r=>isDone(r.t)).length;
  document.title="Các bài";
  const row=(t,day)=>`<li><a href="#${code(t)}" class="${isDone(t)?"done":t===now?"now":""}"><b>${code(t)}</b><span>${esc(t.name)}</span><small>${isDone(t)?"Đã xong":rec(t).steps?.length||proof(t)?"Đang làm":day?when(day):""}</small></a></li>`;
  return `<h1 id="title" tabindex="-1">Các bài</h1><p class="lead">Đã xong ${count} trên ${plan.length} bài trong lịch. <span>Bài nào cũng mở được.</span></p>
  <div class="list">${[...weeks].map(([w,rows])=>`<section><h2>${w}</h2><ul>${rows.map(r=>row(r.t,r.day)).join("")}</ul></section>`).join("")}</div>
  ${fold("rest",rest.length+" bài còn lại, học sau khi có OJT",`<ul class="list">${rest.map(t=>row(t)).join("")}</ul>`)}`;
 }

 // Two copies side by side, before one of them is replaced.
 function compare(other,copy,old,buttons){
  const mine=Store.state,rows=copy?PayStudy.changes(PayStudy.texts(mine),PayStudy.texts(copy),old):[];
  const count=s=>`${s.done.length} bài xong, ${Object.keys(PayStudy.texts(s)).length} ghi chép`;
  const verdict=r=>r.long?"Cộng lại vượt 4.000 ký tự. Rút gọn một bản trước khi gộp.":r.strict?"Không nối được. Gộp sẽ giữ bản máy này.":
   "Gộp sẽ "+{mine:"giữ bản máy này",theirs:"lấy bản kia",both:"giữ cả hai"}[r.keep]+".";
  return `<div class="versus"><p><b>Máy này</b><br>${count(mine)}</p><p><b>${esc(other)}</b><br>${copy?count(copy):"Chưa có gì"}</p></div>
  ${rows.length?fold("rows",`Khác nhau ở ${rows.length} ghi chép`,rows.map(r=>`<h3>${esc(r.label)}</h3><p>${verdict(r)}</p><div class="versus text">${PayStudy.difference(r.mine,r.theirs)
   .map(v=>`<p>${v.map((s,i)=>i===1&&s?`<mark>${esc(s)}</mark>`:esc(s)).join("")||"Trống"}</p>`).join("")}</div>`).join("")):""}
  <p class="row">${buttons}</p>`;
 }
 let offer=null;
 const stamp=ms=>new Date(ms).toLocaleString("vi-VN",{day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"});
 const written=()=>Object.entries(PayStudy.texts(Store.state)).map(([k,text])=>[PayStudy.label(k),text]).sort((a,b)=>a[0].localeCompare(b[0],"vi",{numeric:true}));
 function data(){
  const old=Store.versions(),notes=written();
  document.title="Dữ liệu";
  return `<h1 id="title" tabindex="-1">Dữ liệu</h1><p class="lead">Mọi thứ bạn ghi nằm trong trình duyệt này.</p>
  ${offer?`<section class="panel offer"><h2>Chọn bản muốn giữ</h2>${compare(offer.other,offer.copy,undefined,
    button("Gộp cả hai","take:merge","main")+(offer.whole?button("Thay bằng bản kia","take:replace"):"")+button("Bỏ qua","take:no"))}</section>`:""}
  <section class="panel" id="sync">${PaySync.html()}</section>
  <section class="panel"><h2>Sao lưu</h2><p class="row">${button("Xuất tệp","export")}${button("Nhập tệp","import")}</p>
   ${!old.length?"":fold("old",`${old.length} bản cũ trên máy này`,`<p>PayAI giữ một bản mỗi ngày và bản vừa bị thay, tối đa 10 bản.</p><ul class="list">${old.map(v=>`<li><button type="button" data-do="version:${v.at}"><b>${stamp(v.at)}</b><span>${esc(v.why)}</span><small>${v.state.done.length} bài xong</small></button></li>`).join("")}</ul>`)}</section>
  <section class="panel"><h2>Ghi chép</h2>${notes.length?fold("notes",`${notes.length} mục bạn đã viết`,`${button("Chép tất cả","copy-notes")}${notes.map(([label,text])=>`<h3>${esc(label)}</h3><p class="own">${esc(text)}</p>`).join("")}`):"<p>Kết quả và ghi chú của từng bài sẽ gom về đây.</p>"}</section>`;
 }

 // The two halves of the bar fill as steps are ticked and a result is written. Full on both sides, the account balances.
 function weigh(){
  const box=$("t");
  if(!box)return;
  const t=PayCourse.tasks[box.dataset.task],all=PayNotes[t.id].steps.length,done=isDone(t);
  const did=done?1:(rec(t).steps||[]).filter(j=>j<all).length/all,seen=+(done||!!$("proof").value.trim());
  box.style.setProperty("--did",did);box.style.setProperty("--seen",seen);
  document.body.classList.toggle("even",did===1&&seen===1);
 }
 let said="",stale=false;
 const lost='PayAI không đọc được bản lưu trên máy này nên chưa ghi gì thêm. <a href="#du-lieu">Khôi phục từ bản cũ hoặc tệp</a>';
 function say(html){said=html;$("notice").innerHTML=html;}
 // Open folds, the focused control and typed text survive a redraw. moved: the learner went to another page.
 function render(moved){
  const name=location.hash.slice(1),now=next(),count=plan.filter(r=>isDone(r.t)).length;
  const open=moved?[]:[...main.querySelectorAll("details[open]")].map(d=>d.id),last=document.activeElement;
  const find=main.contains(last)&&(last.id?"#"+last.id:last.dataset.do&&`[data-do="${last.dataset.do}"]`);
  main.innerHTML=({"cac-bai":list,"du-lieu":data}[name]||lesson)(name);
  for(const id of open)$(id)?.setAttribute("open","");
  $("progress").innerHTML=`<span class="ticks" aria-hidden="true">${[...weeks.values()].map(rows=>`<b>${rows.map(r=>`<i class="${isDone(r.t)?"done":r.t===now?"now":""}"></i>`).join("")}</b>`).join("")}</span>Các bài ${count}/${plan.length}`;
  for(const a of document.querySelectorAll("nav a"))a.toggleAttribute("aria-current",a.hash==="#"+name);
  say(Store.broken?lost:said);weigh();
  if(moved){scrollTo(0,0);$("title").focus({preventScroll:true});}
  else if(find)main.querySelector(find)?.focus({preventScroll:true});
 }
 const typing=()=>document.hasFocus()&&!!document.activeElement?.matches("textarea,input:not([type=checkbox])");
 function refresh(){stale=typing();if(!stale)render();}
 function go(hash,message=""){
  if(location.hash!==hash)history.pushState(null,"",location.pathname+location.search+hash);
  said=message;render(true);
 }
 // Resolves to false, with a message on screen, when nothing was written.
 const put=change=>Store.edit(change).then(()=>true,e=>{
  say(e.message==="broken"?lost:'Chưa lưu được vì trình duyệt không cho ghi. <a href="#du-lieu">Xuất tệp</a> trước khi đóng tab.');return false;});
 const mayReplace=kept=>kept||confirm("Máy không đủ chỗ để giữ bản sắp bị thay. Hãy xuất tệp trước. Vẫn tiếp tục?");
 async function copy(from,text){
  try{await navigator.clipboard.writeText(text);from.textContent="Đã chép";}
  catch{getSelection().selectAllChildren(from.parentElement);from.textContent="Nhấn Ctrl + C";}
 }
 async function take(how){
  const {copy:other,seen}=offer;
  said="";
  if(how!=="no"){
   if(!Store.broken&&!mayReplace(Store.keep(how==="merge"?"Trước khi gộp":"Trước khi thay",seen)))return;
   try{await Store.edit(()=>how==="merge"?Store.merged(other):other,seen);said=how==="merge"?"Đã gộp.":"Đã thay.";}
   catch(e){said=e.message==="conflict"?"Tiến độ vừa đổi ở tab khác. Hãy chọn lại.":e.message.includes("4.000")?esc(e.message):"Chưa ghi được. Tiến độ hiện tại vẫn nguyên.";}
  }
  offer=null;render();
 }
 async function act(from,name,v){
  if(name.startsWith("sync-"))return PaySync.command(name.slice(5));
  const t=PayCourse.tasks[v],today=Store.day();
  switch(name){
  case "done":
   if(await put(s=>{
    const r=s.learning.records[t.id]??={};
    s.done=[...new Set([...s.done,+v])];s.completedAt[v]=today;
    if("draft" in r){if(r.draft.trim())s.proof[v]={...s.proof[v],reason:r.draft,at:today};else delete s.proof[v];}
    delete r.draft;r.rep??=PayStudy.grade(undefined,true,today);
   }))go("",`Đã xong ${code(t)}. Mai PayAI hỏi lại một câu. ${button("Hoàn tác","undo:"+v)}`);
   return;
  case "undo":
   if(await put(s=>{s.done=s.done.filter(i=>i!==+v);delete s.completedAt[v];}))go("#"+code(t));
   return;
  case "right":case "wrong":{
   let rep;
   if(await put(s=>{const r=s.learning.records[v];rep=r.rep=PayStudy.grade(r.rep,name==="right",today);}))
    go(location.hash,`${name==="right"?"Tốt.":"Không sao."} PayAI hỏi lại câu này ngày ${short(PayStudy.dueOn(rep))}.`);
   return;
  }
  case "copy":return copy(from,from.previousElementSibling.textContent);
  case "copy-notes":return copy(from,written().map(row=>row.join("\n")).join("\n\n"));
  case "export":{
   const url=URL.createObjectURL(new Blob([Store.pack()],{type:"application/json"}));
   Object.assign(document.createElement("a"),{href:url,download:`PayAI-${today}.json`}).click();
   setTimeout(()=>URL.revokeObjectURL(url),5000);return;
  }
  case "import":$("file").click();return;
  case "version":{
   const old=Store.versions().find(o=>o.at===+v);
   try{offer={other:"Bản cũ "+stamp(old.at),copy:Store.checked(old.state),whole:true,seen:Store.raw};said="";go("#du-lieu");}
   catch{say("Bản này không mở được. Tiến độ hiện tại vẫn nguyên.");}
   return;
  }
  case "take":return take(v);
  }
 }
 document.addEventListener("click",e=>{
  const from=e.target.closest("[data-do]");
  if(from)act(from,...from.dataset.do.split(/:(.*)/s));
 });
 main.addEventListener("change",e=>{
  if(!e.target.dataset.tick)return;
  const {id}=PayCourse.tasks[$("t").dataset.task],j=+e.target.dataset.tick,on=e.target.checked;
  put(s=>{const r=s.learning.records[id]??={},steps=new Set(r.steps);if(on)steps.add(j);else steps.delete(j);r.steps=[...steps];}).then(weigh);
 });
 main.addEventListener("input",e=>{
  if(!["proof","note"].includes(e.target.id))return;
  const i=$("t").dataset.task,{id}=PayCourse.tasks[i],text=e.target.value;
  put(s=>{
   const r=s.learning.records[id]??={};
   if(e.target.id==="note")r.note=text;
   else if(!s.done.includes(+i))r.draft=text;
   else{delete r.draft;if(text.trim())s.proof[i]={...s.proof[i],reason:text,at:Store.day()};else delete s.proof[i];}
  }).then(weigh);
 });
 main.addEventListener("submit",e=>{e.preventDefault();PaySync.login();});
 // Late enough for a click on the way out of the field to land first.
 main.addEventListener("focusout",()=>setTimeout(()=>{if(stale)refresh();PaySync.idle();},300));
 $("file").addEventListener("change",async e=>{
  const file=e.target.files[0];e.target.value="";
  if(!file)return;
  try{
   if(file.size>12*1024*1024)throw Error();
   const {next:copy,whole}=Store.unpack(await file.text());
   offer={other:file.name,copy,whole,seen:Store.raw};said="";
  }catch{offer=null;said="Không đọc được tệp này. Chọn tệp JSON đã xuất từ PayAI. Tiến độ hiện tại vẫn nguyên.";}
  render();
 });
 addEventListener("hashchange",()=>{said="";offer=null;render(true);});
 addEventListener("storage",e=>{
  if(e.key!==Store.KEY||e.newValue===Store.raw)return;
  try{Store.load();}catch{ /* Marked as unreadable. render() says so. */ }
  refresh();
 });
 Store.start({tell:say,changed:PaySync.changed});
 return {render,refresh,typing,say,button,compare,mayReplace,mark};
})();
PaySync.start();
App.render();
