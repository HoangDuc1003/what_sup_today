"use strict";
function mountPayBook(root,base="",initial=""){
 const embedded=root!==document;
 const all=[],byId=new Map(),pick=root.getElementById("pick"),page=root.getElementById("page");
 const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 // Keep same-page links on the actual URL, independent of the asset base.
 const lessonURL=id=>embedded?"#"+id:new URL("#"+id,location.href).href;
 const link=(id,title)=>`<a href="${esc(lessonURL(id))}">${esc(title)}</a>`;
 const panel=(n,title,inner,cls="")=>`<section class="panel ${cls}"><h2><b>${n}</b>${esc(title)}</h2>${inner}</section>`;
 const p=s=>`<p>${esc(s)}</p>`;
 const steps=arr=>`<ol>${arr.map(l=>`<li>${esc(l)}</li>`).join("")}</ol>`;
 const table=rows=>`<table>${rows.map((r,i)=>`<tr>${r.map(c=>i?`<td>${esc(c)}</td>`:`<th scope="col">${esc(c)}</th>`).join("")}</tr>`).join("")}</table>`;
 const code=s=>`<pre>${esc(s).replace(/^(#.*|\/\/.*|--.*)$|\b(SELECT|FROM|WHERE|JOIN|GROUP|BY|ORDER|HAVING|AS|INSERT|INTO|UPDATE|CREATE|TABLE|NOT|NULL|PRIMARY|KEY|AND|OR|BEGIN|COMMIT|return|public|static|void|class|import|def|for|in|int|long|if|new|try|with|const|let|var|double|assert|throw|FROM|COPY|USER)\b/gm,(m,comment)=>comment?`<em>${m}</em>`:`<i>${m}</i>`)}</pre><button class="copy" type="button">Sao chép ví dụ</button>`;
 const reveal=(q,a)=>p(q)+`<details><summary>Mở đáp án sau khi thử</summary>${p(a)}</details>`;
 function add(d,id,name,t,e){
   const data={d,id,name,t,e,n:t?t.n:e.n};all.push(data);byId.set(id,data);
 }
 for(const {days} of PayCourse.schedule.calendar)for(const d of days){
   for(const t of d.jobs)add(d,t.id,`C${t.n}.${t.i+1} · ${t.name}`,t);
   for(const e of d.extras)add(d,practiceId(e),`C${e.n} · ${e.label}`,null,e);
 }
 pick.innerHTML=PayCourse.schedule.calendar.map(w=>`<optgroup label="Tuần ${w.n}">${all.filter(a=>a.d.week===w.n).map(a=>`<option value="${a.id}">${a.d.date} · ${esc(a.name)}</option>`).join("")}</optgroup>`).join("");
 function lesson(t){
   const a=PayNotes[t.id],w=PayCourse.weeks[t.n-1];
   return panel(1,"Cơ chế",p(a.why))+
     panel(2,"Đọc kết quả mẫu",table(a.rows))+
     panel(3,"Thực hành",p(PayCourse.timeSplit(t))+p(t.build)+(t.core?`<div class="callout"><b>Câu hỏi nghiên cứu</b>${p(t.core.question)}</div>`:""))+
     panel(4,"Ví dụ từng bước","<details><summary>Mở mã tham khảo</summary>"+code(a.code)+"</details>","wide")+
     panel(5,"Thực hành theo thứ tự",steps(a.steps),"side")+
     panel(6,"Lỗi dễ gặp và cách kiểm",p(a.tip))+
     panel(7,"Tự giải thích",reveal(a.quiz,a.answer))+
     panel(8,"Minh chứng cần giữ",p(t.verify)+(t.i===3&&w.gate?`<div class="callout"><b>Nghiệm thu chương ${t.n}</b>${p(w.gate)}</div>`:""))+
     panel(9,"Chuẩn bị và chạy thử",labFor(t).map(({title,note,code:s})=>`<details><summary>${esc(title)}</summary>${p(note)}${code(s)}</details>`).join("")+`<details><summary>Tài liệu gốc của chương · đọc thêm</summary>${w.refs.map(k=>`<p><a href="${esc(PayCourse.refs[k][1])}" target="_blank" rel="noopener noreferrer">${esc(PayCourse.refs[k][0])} ↗</a></p>`).join("")}</details>`,"full");
 }
 function practice(e){
   const t=PayCourse.weeks[e.n-1].rows[e.row],a=PayNotes[t.id];
   return panel(1,t.name,p(a.ask)+p(t.build))+panel(2,"Thử trong "+e.minutes+" phút",steps(PayPractice[e.kind]))+
    panel(3,"Đọc mã",code(a.code),"wide")+panel(4,"Đối chiếu",reveal(a.quiz,a.answer)+`<details><summary>Bảng mẫu</summary>${table(a.rows)}</details>`,"side")+
    panel(5,"Áp dụng",p(t.verify)+link(t.id,"Mở bài dự án"));
 }
 function render(id){
   const a=byId.get(id)||all[0],{t,e,d,n}=a,idx=all.indexOf(a);
   pick.value=a.id;
   if(!embedded)document.title=a.name+" · PayAI";
   for(const [key,other] of [["prev",all[idx-1]],["next",all[idx+1]]]){
     const el=root.getElementById(key);
     if(other)el.href=lessonURL(other.id);else el.removeAttribute("href");
   }
   const title=t?t.name:e.label,hook=t?PayNotes[t.id].ask:PayCourse.weeks[n-1].title;
   const art=base+"art/"+a.id+".svg",desc=t?PayNotes[t.id].pic:practicePicture(e);
   const alt=desc.replace(/^#/,"").split(">").map(part=>part.replace(/^[a-z]+ /,"")).join(" → ");
   page.innerHTML=`<div class="hero"><div><div class="meta">${t?PayCourse.phaseFor(n).title:"Phòng thử PayAI"} · Tuần ${d.week} · ${d.weekday} ${d.date} &nbsp; / &nbsp; C${n}${t?"."+(t.i+1):""} &nbsp; / &nbsp; ${t?180:e.minutes} phút</div><h1><span>${esc(title)}</span></h1><span class="hook">${esc(hook)}</span></div><figure><a href="${art}" target="_blank" rel="noopener"><img src="${art}" alt="${esc(alt)}" width="840" height="234"></a><figcaption>${embedded?"Bấm hình để phóng to":"Minh họa · Bấm hình để mở bản lớn"}</figcaption></figure></div>
   <div class="grid">${t?lesson(t):practice(e)}</div>
   <aside><strong>Cùng chương ${n}</strong>${all.filter(x=>x.n===n&&x!==a).map(x=>link(x.id,x.name)).join("")}</aside>`;
   if(embedded){
     root.getElementById("returnTask").hidden=a.id===initial;
     page.scrollTop=0;
   }else window.scrollTo(0,0);
 }
 page.addEventListener("click",async e=>{
   if(!e.target.matches(".copy"))return;
   const b=e.target,pre=b.previousElementSibling;
   try{await navigator.clipboard.writeText(pre.textContent);b.textContent="Đã sao chép";}
   catch{const r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent="Nhấn Ctrl + C";}
 });
 if(embedded){
   pick.onchange=()=>render(pick.value);
   root.getElementById("returnTask").onclick=()=>render(initial);
   root.addEventListener("click",e=>{
     const link=e.target.closest("a");
     if(!link)return;
     if(link.closest("figure")){
       e.preventDefault();
       const big=link.closest("figure").classList.toggle("large");
       root.querySelector("figcaption").textContent=big?"Bấm hình để thu nhỏ":"Bấm hình để phóng to";
     }else if(link.getAttribute("href")?.startsWith("#")){
       e.preventDefault();
       render(link.hash.slice(1));
       if(!link.isConnected)pick.focus({preventScroll:true});
     }
   });
   render(initial);
   return;
 }
 pick.onchange=()=>location.hash=pick.value;
 root.getElementById("print").onclick=()=>window.print();
 const route=()=>render(location.hash.slice(1));
 window.addEventListener("hashchange",route);
 route();
}
if(document.getElementById("pick")&&document.getElementById("page"))mountPayBook(document);
