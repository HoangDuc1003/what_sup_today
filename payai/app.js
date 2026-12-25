"use strict";
// The screen: one day with its hours, one task opened beside it, the week as a timetable, and the learner's data.
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const App=(()=>{
 const {index,code}=PayStudy,{clock,add}=PayTodo,main=$("main");
 const isDone=t=>Store.state.done.includes(index(t)),rec=t=>Store.state.learning.records[t.id]||{},entry=id=>Store.state.todo?.[id]||{};
 // Text typed before a lesson is finished is a draft. Finishing turns it into the saved result.
 const proof=t=>rec(t).draft??Store.state.proof[index(t)]?.reason??"";
 const names=["Chủ nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"],tags=["CN","T2","T3","T4","T5","T6","T7"];
 const kinds={C:"Backend",G:"Mô hình",OA:"C++",EN:"Tiếng Anh",CV:"Hồ sơ",KT:"Ôn và dự phòng",VIEC:"Việc riêng",NHO:"Nhớ lại"};
 const short=day=>+day.slice(8)+"/"+ +day.slice(5,7),long=day=>names[new Date(day).getUTCDay()]+" "+short(day);
 const hours=n=>n&&n<60?n+" phút":Math.floor(n/60)+" giờ"+(n%60?" "+n%60:"");
 const lengths=[15,30,45,60,90,120,150,180,240];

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
 const length=(id,min)=>`<select id="${id}" aria-label="Thời lượng">${[...new Set([...lengths,min])].sort((a,b)=>a-b).map(n=>`<option value="${n}" ${n===min?"selected":""}>${hours(n)}</option>`).join("")}</select>`;

 // What the address asks for. A lesson code opens its next block, an id opens one task of one day.
 let view;
 const href=x=>"#"+(x.recall?x.id:x.lesson?code(x.lesson):x.key),home=v=>v.day===v.today?"#":"#"+v.day;
 function look(){
  const name=location.hash.slice(1),today=Store.day(),plan=PayTodo.agenda(Store.state,today),at={today,plan,page:"day",day:today,open:false};
  const list=day=>plan.days.get(day)||[];
  if(name==="du-lieu")return {...at,page:"data"};
  if(name==="tuan"||name.startsWith("tuan-")&&PayTodo.isDay(name.slice(5)))return {...at,page:"week",day:PayTodo.monday(name.slice(5)||today)};
  const t=PayStudy.at(name)||PayStudy.tasks.get(name),found=[];
  if(name&&!PayTodo.isDay(name))for(const [day,items] of [...plan.days].sort((a,b)=>a[0].localeCompare(b[0])))
   for(const x of items)if(t?x.lesson===t:x.key===name||x.id===name)found.push({day,x});
  const hit=found.find(f=>!f.x.ok)||found.at(-1);
  if(hit)return {...at,day:hit.day,x:hit.x,open:true,list:list(hit.day)};
  if(t)return {...at,x:{id:code(t)+"-1",key:code(t)+"-1",kind:t.n>18?"G":"C",part:1,of:1,lesson:t,title:t.name,ok:isDone(t)?Store.state.completedAt[index(t)]||"-":undefined},open:true,list:list(today)};
  const day=PayTodo.isDay(name)?name:today,items=list(day),time=PayTodo.now(),next=items.filter(x=>!x.ok);
  return {...at,day,list:items,x:day===today&&(PayTodo.current(items,time)||next.find(x=>x.at>=time))||next[0]||(day===today?undefined:items[0])};
 }

 const span=x=>`${clock(x.at)} – ${clock(x.at+x.min)}`;
 function row(x){
  const timed=x.at!==undefined,line=x.kind==="OA"?x.steps.map(s=>s.url&&s.text).filter(Boolean).join(", ")||x.line:x.line;
  return `<li class="k-${x.kind} ${x.ok?"done":""} ${x===view.x?"picked":""} ${timed&&x.min>=120?"tall":""}" data-slot="${x.slot||x.id}" style="--m:${timed?x.min:30}">
   <span class="hour">${timed?`<time>${clock(x.at)}</time><small>${clock(x.at+x.min)}</small>`:""}</span>
   <div class="block">${x.recall?'<b class="ask" aria-hidden="true">?</b>':`<label class="tick"><input type="checkbox" id="c-${x.key}" data-check="${x.key}" aria-label="Xong: ${esc(x.title)}" ${x.ok?"checked":""}></label>`}
    <a href="${href(x)}" ${x===view.x?'aria-current="true"':""}><b>${esc(x.title)}</b>${line&&!x.ok&&timed?`<span>${mark(line)}</span>`:""}</a>
    ${timed?`<small>${hours(x.min)}${x.of>1?`<br>buổi ${x.part}/${x.of}`:""}<br class="cut"><em></em></small>`:x.ok?"":`<small>${x.from?"từ "+short(x.from):x.recall?x.more?x.more+1+" câu":"2 phút":""}</small>`}</div></li>`;
 }
 const klass=x=>`<li class="school" style="--m:30"><span class="hour"><time>${clock(x.at)}</time><small>${clock(x.at+x.min)}</small></span><p class="block"><b>Học ở trường</b></p></li>`;
 function strip(){
  const from=PayTodo.monday(view.day),arrow=(n,sign,text)=>`<a class="arrow" href="#${add(view.day,n)}" aria-label="${text}">${sign}</a>`;
  return `<nav class="strip" aria-label="Ngày trong tuần">${arrow(-7,"‹","Tuần trước")}${tags.map((_,i)=>{
   const day=add(from,i),list=view.plan.days.get(day)||[],all=PayTodo.sum(list),did=PayTodo.sum(list.filter(x=>x.ok));
   return `<a href="${day===view.today?"#":"#"+day}" class="${day===view.today?"today":""}" ${day===view.day?'aria-current="date"':""} aria-label="${long(day)}, ${hours(all)}"><small>${tags[(i+1)%7]}</small><b>${+day.slice(8)}</b><i style="--did:${all?did/all:0}"></i></a>`;
  }).join("")}${arrow(7,"›","Tuần sau")}</nav>`;
 }
 function list(){
  const {day,today,plan}=view,all=PayTodo.sum(view.list),did=PayTodo.sum(view.list.filter(x=>x.ok)),note=PayTodo.notice(day);
  const taken=PayTodo.school(day),after=x=>x.at>=taken?.at;
  const over=day===today?PayTodo.passed(view.list,PayTodo.now()).length:0,late=[["C","backend"],["G","mô hình"]].filter(([k])=>plan.late[k]).map(([k,name])=>`${plan.late[k]} buổi ${name}`);
  return `${strip()}<h1 id="day" tabindex="-1">${long(day)}</h1>
  <p class="sum">${note?`<b>${note}.</b> `:""}${all?`${hours(all)}${did?did===all?", xong hết":", còn "+hours(all-did):""}`:view.list.length?"":note?"":"Không có việc nào."}</p>
  ${late.length&&day===today?`<p class="sum">Chậm ${late.join(", ")}, tự dời sang buổi kế.</p>`:""}
  ${over?`<p class="over">${over} việc đã qua giờ. ${button("Xếp lại từ bây giờ","reflow")}</p>`:""}
  <ol class="tasks">${view.list.filter(x=>!after(x)).map(row).join("")}${taken?klass(taken):""}${view.list.filter(after).map(row).join("")}</ol>
  ${day<today?"":`<form id="add" autocomplete="off"><input id="newName" maxlength="200" placeholder="Thêm việc" aria-label="Việc mới" enterkeyhint="done"><div class="more"><input type="time" id="newAt" aria-label="Giờ bắt đầu">${length("newMin",30)}<button type="submit">Thêm</button></div></form>`}`;
 }

 const steps=(list,ticked)=>`<ol class="steps">${list.map((s,j)=>`<li><label><input type="checkbox" data-tick="${j}" ${ticked?.includes(j)?"checked":""}><span>${s.url?`<a href="${esc(s.url)}" target="_blank" rel="noreferrer">${esc(s.text)}</a>`:mark(s.text)}</span></label></li>`).join("")}</ol>`;
 // Hours can be changed on every block, the day only where the task does not follow a queue.
 function when(x){
  if(x.recall||!x.slot)return "";
  const timed=x.at!==undefined,moves=x.kind!=="C"&&x.kind!=="G";
  return `<div class="when"><p>${timed?`<b>${span(x)}</b> ${hours(x.min)}`:"Chưa đặt giờ"}</p>${x.ok?"":fold("gio",x.own?"Sửa":"Đổi giờ",`<form class="fields" data-slot="${x.slot}">
   ${x.own?`<label>Việc<input data-set="name" id="setName" maxlength="200" value="${esc(x.title)}"></label>`:""}
   ${moves?`<label>Ngày<input data-set="day" id="setDay" type="date" min="${view.today}" value="${view.day}"></label>`:""}
   <label>Giờ bắt đầu<input data-set="at" id="setAt" type="time" value="${timed?clock(x.at):""}"></label><label>Thời lượng${length("setMin",x.min||30).replace("<select",'<select data-set="min"')}</label>
   ${moves?button("Bỏ việc này","drop:"+x.slot):""}</form>`)}</div>`;
 }
 function lesson(x){
  const t=x.lesson,n=PayNotes[t.id],r=PayPlan[code(t)],i=index(t),done=isDone(t);
  return `<p class="lead">${r?`${mark(r[0])} <span>${mark(r[1])}</span>`:mark(t.build)}</p>
  <h3>Làm</h3>${steps(n.steps.map(text=>({text})),rec(t).steps)}${r?.[3]?`<p class="note">${mark(r[3])}</p>`:""}
  <h3>Phải thấy</h3><p>${mark(r?r[2]:t.verify)}</p>
  <div class="scroll"><table><thead><tr>${n.rows[0].map(c=>`<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${n.rows.slice(1).map(row=>`<tr>${row.map(c=>`<td>${mark(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
  <label for="proof">Kết quả bạn thấy</label><textarea id="proof" rows="3" maxlength="4000" placeholder="Dán lệnh đã chạy và kết quả vào đây. Tự lưu.">${esc(proof(t))}</textarea>
  <p class="row">${done?button("Bỏ đánh dấu xong","reopen:"+i):x.part<x.of?(x.ok?button("Bỏ đánh dấu buổi này","uncheck:"+x.key):button("Xong buổi này","check:"+x.key,"main"))+button("Xong cả bài","finish:"+i):button("Xong bài này","finish:"+i,"main")}</p>
  <div class="folds">${fold("lenh","Lệnh chạy",(n.lab||labFor(t)).map(l=>`<h4>${esc(l.title)}</h4><p>${mark(l.note)}</p>${block(l.code)}`).join(""),"help")}
  ${fold("goi","Gợi ý",`<p class="flow">${mark(flow(n.pic))}</p><p>${mark(n.tip)}</p><p>${mark(n.why)}</p>`,"help")}
  ${fold("ma","Mã mẫu",block(n.code),"help")}
  ${fold("de","Đề bài và tài liệu",`${r?`<p>${mark(t.build)}</p><p>${mark(t.verify)}</p>`:""}<ul>${PayCourse.weeks[t.n-1].refs.map(k=>`<li><a href="${PayCourse.refs[k][1]}" target="_blank" rel="noreferrer">${esc(PayCourse.refs[k][0].replace(" • ",": "))}</a></li>`).join("")}</ul>`,"help")}
  ${rec(t).note?fold("chep","Ghi chú",`<textarea id="note" rows="4" maxlength="4000" aria-label="Ghi chú">${esc(rec(t).note)}</textarea>`,"help"):""}</div>`;
 }
 const plain=x=>`${x.how?`<p class="lead">${x.how}</p>`:""}${x.steps.length?steps(x.steps,entry(x.memo||x.key).steps):""}
  <label for="memo">Ghi chú</label><textarea id="memo" rows="3" maxlength="4000" placeholder="Tự lưu.">${esc(entry(x.memo||x.key).note)}</textarea>
  <p class="row">${x.ok?button("Bỏ đánh dấu xong","uncheck:"+x.key):button("Xong việc này","check:"+x.key,"main")}</p>`;
 const recall=t=>`<p class="lead">${mark(PayNotes[t.id].quiz)}</p>${fold("answer","Đáp án",`<p>${mark(PayNotes[t.id].answer)}</p><p class="row">${button("Nhớ đúng","right:"+t.id)}${button("Chưa đúng","wrong:"+t.id)}</p>`)}`;
 function detail(){
  const {x,day,today}=view;
  if(!x&&day!==today)return `<h2 id="title" tabindex="-1">${PayTodo.notice(day)||"Ngày này trống"}</h2>`;
  if(!x){
   const next=[...view.plan.days].filter(([d,items])=>d>today&&items.some(i=>i.at!==undefined)).sort((a,b)=>a[0].localeCompare(b[0]))[0];
   return `<h2 id="title" tabindex="-1">${view.list.length?"Xong việc hôm nay":"Hôm nay trống"}</h2>${next?`<p class="lead">Kế tiếp là ${long(next[0])}, bắt đầu ${clock(next[1].find(i=>i.at!==undefined).at)}: <a href="${href(next[1].find(i=>i.at!==undefined))}">${esc(next[1].find(i=>i.at!==undefined).title)}</a>.</p>`:""}`;
  }
  return `<a class="back" href="${home(view)}">‹ ${day===today?"Hôm nay":long(day)}</a>
  <p class="tag k-${x.kind}">${kinds[x.kind]}${x.lesson?" "+code(x.lesson):""}${x.of>1?`, buổi ${x.part} trên ${x.of}`:""}</p>
  <h2 id="title" tabindex="-1">${x.recall?"Nhớ lại "+code(x.recall)+": "+esc(x.recall.name):esc(x.title)}</h2>${when(x)}
  ${x.recall?recall(x.recall):x.lesson?lesson(x):plain(x)}`;
 }
 function day(){
  document.title=view.x&&view.open?(view.x.lesson?code(view.x.lesson)+" ":"")+view.x.title:long(view.day);
  return `<section class="list">${list()}</section><section class="detail" id="detail" aria-labelledby="title">${detail()}</section>`;
 }

 // The timetable every school prints: days across, morning, afternoon and evening down.
 const parts=[["",x=>x.at===undefined],["Sáng",x=>x.at<720],["Chiều",x=>x.at>=720&&x.at<1080],["Tối",x=>x.at>=1080]];
 function week(){
  const from=view.day,days=tags.map((_,i)=>add(from,i)),lists=days.map(d=>view.plan.days.get(d)||[]),all=lists.flat();
  const did=PayTodo.sum(all.filter(x=>x.ok)),total=PayTodo.sum(all),scheduled=new Set(PayTodo.units.C.concat(PayTodo.units.G).map(u=>u.lesson)),rest=PayCourse.tasks.filter(t=>!scheduled.has(t));
  const cell=x=>`<a class="k-${x.kind} ${x.ok?"done":""}" href="${href(x)}" style="--m:${x.at===undefined?30:x.min}">${x.at===undefined?"":`<time>${span(x)}</time>`}<b>${x.lesson?code(x.lesson)+" ":""}${esc(x.title)}</b>${x.kind==="OA"?`<span>${esc(x.line)}</span>`:""}</a>`;
  const taken=days.map(PayTodo.school);
  document.title="Tuần "+short(from);
  return `<div class="bar"><h1 id="title" tabindex="-1">${short(from)} – ${short(add(from,6))}</h1><p class="sum">${hours(total)}${did?", xong "+hours(did):""}</p>
   <nav aria-label="Đổi tuần"><a href="#tuan-${add(from,-7)}">Tuần trước</a>${from===PayTodo.monday(view.today)?"":'<a href="#tuan">Tuần này</a>'}<a href="#tuan-${add(from,7)}">Tuần sau</a></nav></div>
  <ul class="legend">${Object.keys(kinds).map(k=>[k,PayTodo.sum(all.filter(x=>x.kind===k))]).filter(([,n])=>n).map(([k,n])=>`<li class="k-${k}">${kinds[k]} ${hours(n)}</li>`).join("")}</ul>
  <div class="timetable">${parts.slice(1).map(([name],i)=>`<span class="part" style="grid-row:${i+3}">${name}</span>`).join("")}${days.map((d,i)=>`<section class="${d===view.today?"today":""} ${taken[i]?"school":""}" style="grid-column:${i+2}">
   <h2><a href="${d===view.today?"#":"#"+d}">${tags[(i+1)%7]} <b>${short(d)}</b></a>${PayTodo.notice(d)?`<small>${PayTodo.notice(d)}</small>`:""}</h2>${parts.map(([name,test])=>`<div>${taken[i]&&name==="Sáng"?`<p><time>${span(taken[i])}</time>Học ở trường</p>`:""}${lists[i].filter(test).map(cell).join("")}</div>`).join("")}</section>`).join("")}</div>
  ${view.plan.left.length&&add(from,6)>=PayTodo.end?`<p class="sum">Đang chậm nên ${view.plan.left.length} buổi chưa có chỗ: ${view.plan.left.map(u=>esc(u.lesson?code(u.lesson):u.title)).join(", ")}.</p>`:""}
  ${fold("rest",rest.length+" bài chưa xếp lịch",`<ul class="plain">${rest.map(t=>`<li><a href="#${code(t)}"><b>${code(t)}</b> ${esc(t.name)}</a>${isDone(t)?" <small>đã xong</small>":""}</li>`).join("")}</ul>`)}`;
 }

 // Two copies side by side, before one of them is replaced.
 function compare(other,copy,old,buttons){
  const mine=Store.state,rows=copy?PayStudy.changes(PayStudy.texts(mine),PayStudy.texts(copy),old):[];
  const count=s=>`${s.done.length} bài xong, ${Object.keys(PayStudy.texts(s)).length} ghi chép`;
  const verdict=r=>r.long?"Cộng lại vượt 4.000 ký tự. Rút gọn một bản trước khi gộp.":r.strict?"Không nối được. Gộp sẽ giữ bản máy này.":
   "Gộp sẽ "+{mine:"giữ bản máy này",theirs:"lấy bản kia",both:"giữ cả hai"}[r.keep]+".";
  return `<div class="versus"><p><b>Máy này</b><br>${count(mine)}</p><p><b>${esc(other)}</b><br>${copy?count(copy):"Chưa có gì"}</p></div>
  ${rows.length?fold("rows",`Khác nhau ở ${rows.length} ghi chép`,rows.map(r=>`<h3>${esc(PayStudy.label(r.kind+":"+r.id,{...copy.todo,...mine.todo}))}</h3><p>${verdict(r)}</p><div class="versus text">${PayStudy.difference(r.mine,r.theirs)
   .map(v=>`<p>${v.map((s,i)=>i===1&&s?`<mark>${esc(s)}</mark>`:esc(s)).join("")||"Trống"}</p>`).join("")}</div>`).join("")):""}
  <p class="row">${buttons}</p>`;
 }
 let offer=null;
 const stamp=ms=>new Date(ms).toLocaleString("vi-VN",{day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"});
 const written=()=>Object.entries(PayStudy.texts(Store.state)).map(([k,text])=>[PayStudy.label(k,Store.state.todo),text]).sort((a,b)=>a[0].localeCompare(b[0],"vi",{numeric:true}));
 function data(){
  const old=Store.versions(),notes=written();
  document.title="Dữ liệu";
  return `<h1 id="title" tabindex="-1">Dữ liệu</h1><p class="sum">Mọi thứ bạn tích và ghi nằm trong trình duyệt này.</p>
  ${offer?`<section class="panel offer"><h2>Chọn bản muốn giữ</h2>${compare(offer.other,offer.copy,undefined,
    button("Gộp cả hai","take:merge","main")+(offer.whole?button("Thay bằng bản kia","take:replace"):"")+button("Bỏ qua","take:no"))}</section>`:""}
  <section class="panel" id="sync">${PaySync.html()}</section>
  <section class="panel"><h2>Sao lưu</h2><p class="row">${button("Xuất tệp","export")}${button("Nhập tệp","import")}</p>
   ${!old.length?"":fold("old",`${old.length} bản cũ trên máy này`,`<p>PayAI giữ một bản mỗi ngày và bản vừa bị thay, tối đa 10 bản.</p><ul class="list">${old.map(v=>`<li><button type="button" data-do="version:${v.at}"><b>${stamp(v.at)}</b><span>${esc(v.why)}</span><small>${v.state.done.length} bài xong</small></button></li>`).join("")}</ul>`)}</section>
  <section class="panel"><h2>Ghi chép</h2>${notes.length?fold("notes",`${notes.length} mục bạn đã viết`,`${button("Chép tất cả","copy-notes")}${notes.map(([label,text])=>`<h3>${esc(label)}</h3><p class="own">${esc(text)}</p>`).join("")}`):"<p>Kết quả và ghi chú của từng việc sẽ gom về đây.</p>"}</section>`;
 }

 let said="",stale=false;
 const lost='PayAI không đọc được bản lưu trên máy này nên chưa ghi gì thêm. <a href="#du-lieu">Khôi phục từ bản cũ hoặc tệp</a>';
 function say(html){said=html;$("notice").innerHTML=html;}
 // Open folds, the focused control and typed text survive a redraw. moved: the learner went to another page.
 function render(moved){
  const open=moved?[]:[...main.querySelectorAll("details[open]")].map(d=>d.id),last=document.activeElement,draft=["newName","newAt","newMin"].map(id=>[id,$(id)?.value]);
  const find=main.contains(last)&&(last.id?"#"+CSS.escape(last.id):last.dataset.do&&`[data-do="${last.dataset.do}"]`);
  view=look();
  main.className="on-"+view.page+(view.open?" opened":"");
  main.innerHTML={data,week,day}[view.page]();
  for(const id of open)$(id)?.setAttribute("open","");
  if(!moved)for(const [id,value] of draft)if(value&&$(id))$(id).value=value;
  for(const a of document.querySelectorAll("header a"))if(a.dataset.page===view.page)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
  say(Store.broken?lost:said);tick();
  if(moved){scrollTo(0,0);$(view.open||view.page!=="day"?"title":"day").focus({preventScroll:true});}
  else if(find)main.querySelector(find)?.focus({preventScroll:true});
 }
 // The red hand runs through the block of this hour. When a block ends or the day turns, the page is drawn again.
 let over;
 function tick(){
  if(view.page!=="day"||view.day!==Store.day()){if(view.today!==Store.day())refresh();return;}
  const time=PayTodo.now(),now=PayTodo.current(view.list,time),gone=PayTodo.passed(view.list,time).length;
  for(const li of main.querySelectorAll(".tasks li")){
   const on=now&&li.dataset.slot===now.slot;
   li.classList.toggle("now",!!on);
   if(li.querySelector("em"))li.querySelector("em").textContent=on?"còn "+hours(now.at+now.min-time):"";
   if(on)li.style.setProperty("--p",(time-now.at)/now.min);
  }
  const next=view.list.find(x=>!x.ok&&x.at>time);
  if(!view.open)document.title=now?`${now.title}, tới ${clock(now.at+now.min)}`:next?`${clock(next.at)} ${next.title}`:long(view.day);
  if(over!==undefined&&over!==gone){over=gone;refresh();}
  over=gone;
 }
 const typing=()=>document.hasFocus()&&!!document.activeElement?.matches("textarea,select,input:not([type=checkbox])");
 function refresh(){stale=typing();if(!stale)render();}
 function go(hash,message=""){
  if(location.hash!==hash)history.pushState(null,"",location.pathname+location.search+hash);
  said=message;render(true);
 }
 // Resolves to false, with a message on screen, when nothing was written.
 const put=change=>Store.edit(change).then(()=>true,e=>{
  say(e.message==="broken"?lost:'Chưa lưu được vì trình duyệt không cho ghi. <a href="#du-lieu">Xuất tệp</a> trước khi đóng tab.');return false;});
 const change=(s,id,edit)=>{const e=(s.todo??={})[id]??={};edit(e);e.t=Date.now();};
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
 function finish(s,i){
  const {id}=PayCourse.tasks[i],r=s.learning.records[id]??={},today=Store.day();
  s.done=[...new Set([...s.done,i])];s.completedAt[i]=today;
  if("draft" in r){if(r.draft.trim())s.proof[i]={...s.proof[i],reason:r.draft,at:today};else delete s.proof[i];}
  delete r.draft;r.rep??=PayStudy.grade(undefined,true,today);
 }
 const reopen=(s,i)=>{s.done=s.done.filter(n=>n!==i);delete s.completedAt[i];};
 // The last block of a lesson is the lesson itself. Every other tick belongs to the task.
 async function check(key,on){
  const u=PayTodo.units.C.concat(PayTodo.units.G).find(u=>u.id===key),t=u?u.part===u.of&&u.lesson:PayStudy.at(key.replace(/-1$/,""));
  if(await put(s=>t?(on?finish:reopen)(s,index(t)):change(s,key,e=>{if(on)e.ok=Store.day();else delete e.ok;}))){
   said=on&&t?`Xong ${code(t)}. Mai PayAI hỏi lại một câu.`:"";
   if(on&&view.open&&view.x?.key===key)go(home(view),said);else render();
  }
 }
 async function act(from,name,v){
  if(name.startsWith("sync-"))return PaySync.command(name.slice(5));
  const today=Store.day();
  switch(name){
  case "check":case "uncheck":return check(v,name==="check");
  case "finish":if(await put(s=>finish(s,+v)))go(home(view),`Xong ${code(PayCourse.tasks[v])}. Mai PayAI hỏi lại một câu.`);return;
  case "reopen":if(await put(s=>reopen(s,+v)))go("#"+code(PayCourse.tasks[v]));return;
  case "drop":if(await put(s=>change(s,v,e=>{e.gone=1;})))go(home(view),`Đã bỏ một việc. ${button("Hoàn tác","keep:"+v)}`);return;
  case "keep":if(await put(s=>change(s,v,e=>{delete e.gone;})))go("#"+v);return;
  case "reflow":{
   const moves=PayTodo.reflow(view.list,PayTodo.now(),PayTodo.school(today));
   if(!moves.length)return say("Tối nay không đủ giờ cho việc còn lại. Bài học tự sang buổi kế.");
   if(await put(s=>{for(const [slot,at] of moves)change(s,slot,e=>{e.at=at;});})){said="Đã xếp lại giờ hôm nay.";render();}
   return;
  }
  case "right":case "wrong":{
   let rep;
   if(await put(s=>{const r=s.learning.records[v];rep=r.rep=PayStudy.grade(r.rep,name==="right",today);}))
    go("#",`${name==="right"?"Tốt.":"Không sao."} PayAI hỏi lại câu này ngày ${short(PayStudy.dueOn(rep))}.`);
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
 main.addEventListener("change",async e=>{
  const {check:key,tick:step,set}=e.target.dataset,value=e.target.value;
  if(key)return check(key,e.target.checked);
  if(step!==undefined){
   const j=+step,on=e.target.checked,{lesson:t,memo,key:id}=view.x,toggle=r=>{const all=new Set(r.steps);if(on)all.add(j);else all.delete(j);r.steps=[...all];};
   return put(s=>t?toggle(s.learning.records[t.id]??={}):change(s,memo||id,toggle));
  }
  if(!set||set==="name"&&!value.trim()||set==="day"&&!PayTodo.isDay(value))return;
  const slot=e.target.closest("form").dataset.slot,min=+$("setMin").value;
  if(await put(s=>change(s,slot,r=>{
   if(set==="min")r.min=min;
   else if(set!=="at")r[set]=value;
   else if(value){r.at=PayTodo.minutes(value);r.min??=min;}else delete r.at;
  })))render();
 });
 main.addEventListener("input",e=>{
  const text=e.target.value,{lesson:t,memo,key}=view.x||{};
  if(e.target.id==="memo")return put(s=>change(s,memo||key,r=>{r.note=text;}));
  if(!["proof","note"].includes(e.target.id))return;
  const i=index(t);
  put(s=>{
   const r=s.learning.records[t.id]??={};
   if(e.target.id==="note")r.note=text;
   else if(!s.done.includes(i))r.draft=text;
   else{delete r.draft;if(text.trim())s.proof[i]={...s.proof[i],reason:text,at:Store.day()};else delete s.proof[i];}
  });
 });
 main.addEventListener("submit",async e=>{
  e.preventDefault();
  if(e.target.id==="cloudForm")return PaySync.login();
  const name=$("newName")?.value.trim(),at=$("newAt")?.value;
  if(e.target.id!=="add"||!name)return;
  if(await put(s=>change(s,"x"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),r=>Object.assign(r,{name,day:view.day,min:+$("newMin").value},at&&{at:PayTodo.minutes(at)})))){
   $("newName").value=$("newAt").value="";said="";render();$("newName").focus();
  }
 });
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
 setInterval(()=>tick(),2e4);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)tick();});
 Store.start({tell:say,changed:PaySync.changed});
 return {render,refresh,typing,say,button,compare,mayReplace,mark};
})();
PaySync.start();
App.render();
