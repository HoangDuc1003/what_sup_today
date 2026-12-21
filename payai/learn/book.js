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
   for(const e of d.extras)add(d,practiceId(e),`C${e.n} · ${e.kind==="drill"?"DSA · ":e.kind==="english"?"Anh · ":""}${e.label}`,null,e);
 }
 pick.innerHTML=PayCourse.schedule.calendar.map(w=>`<optgroup label="Tuần ${w.n}">${all.filter(a=>a.d.week===w.n).map(a=>`<option value="${a.id}">${a.d.date} · ${esc(a.name)}</option>`).join("")}</optgroup>`).join("");
 function lesson(t){
   const a=PayNotes[t.id],w=PayCourse.weeks[t.n-1];
   return panel(1,"Cơ chế",p(a.why))+
     panel(2,"Đọc kết quả mẫu",table(a.rows))+
     panel(3,"Thực hành",p(PayCourse.timeSplit(t))+p(t.build)+(t.core?`<div class="callout"><b>Câu hỏi nghiên cứu</b>${p(t.core.question)}</div>`:""))+
     panel(4,"Ví dụ từng bước",code(a.code),"wide")+
     panel(5,"Thực hành theo thứ tự",steps(a.steps),"side")+
     panel(6,"Lỗi dễ gặp và cách kiểm",p(a.tip))+
     panel(7,"Tự giải thích",reveal(a.quiz,a.answer))+
     panel(8,"Minh chứng cần giữ",p(t.verify)+(t.i===3&&w.gate?`<div class="callout"><b>Nghiệm thu chương ${t.n}</b>${p(w.gate)}</div>`:""))+
     panel(9,"Chuẩn bị và chạy thử",labFor(t).map(({title,note,code:s})=>`<details><summary>${esc(title)}</summary>${p(note)}${code(s)}</details>`).join("")+`<details><summary>Tài liệu gốc của chương · đọc thêm</summary>${w.refs.map(k=>`<p><a href="${esc(PayCourse.refs[k][1])}" target="_blank" rel="noopener noreferrer">${esc(PayCourse.refs[k][0])} ↗</a></p>`).join("")}</details>`,"full");
 }
 function practice(e){
   const w=PayCourse.weeks[e.n-1],a=PayPractice[e.n-1];
   if(e.kind==="english"){
     const step=Number(practiceId(e).slice(-1))-1,answer=[a.question,a.pr,a.demo][step];
     const prompt=["Đọc yêu cầu của chương, chọn một giả định có thể làm đổi kết quả rồi viết một câu hỏi xác nhận bằng tiếng Anh.","Viết mô tả thay đổi dưới 120 từ. Nêu vấn đề, cách sửa, lệnh kiểm tra và một rủi ro còn lại.","Dùng 90 giây để trả lời câu hỏi cuối chương. Mở một bằng chứng, mô tả kết quả và thử trả lời một câu hỏi tiếp theo."][step];
     const drill=[
       ["5′ · Gạch chân thuật ngữ chưa rõ trong yêu cầu.","15′ · Hỏi một câu mở, một câu xác nhận và ghi lại hai cách hiểu khác nhau.","10′ · Nhắc lại quyết định thành điều kiện nghiệm thu."],
       ["5′ · Đọc diff và chọn một thay đổi duy nhất.","15′ · Viết theo bốn mục dưới đây, thay dữ liệu mẫu bằng log của bạn.","10′ · Đọc như reviewer, kiểm người khác có thể chạy lại được không."],
       ["5′ · Chọn test hoặc phép đo làm ví dụ.","15′ · Ghi âm hai lượt. Chia 90 giây thành 15 giây bối cảnh, 45 giây demo và 30 giây giới hạn.","10′ · Nghe lại, bỏ từ thừa rồi trả lời câu hỏi mới không nhìn giấy."]][step];
     return panel(1,"Tình huống",p(w.out)+p(prompt))+panel(2,"Câu hỏi kỹ thuật",p(w.english)+p("Bám sát chủ đề "+PayTopics[e.n-1]+". Dùng dữ liệu thật của buổi học."))+
       panel(3,"Bài tập 30 phút",steps(drill))+
       panel(4,"Mẫu diễn đạt",code(step===1?`Change · ${answer}\nCheck · ${PayChecks[e.n-1]}\nContext · ${a.demo}\nOpen question · ${a.question}`:answer)+p(["Should we…? dùng để xin quyết định. Nhắc lại bằng So the expected result is…","Chỉ ra rủi ro còn lại từ câu hỏi cuối và thay phép kiểm mẫu bằng kết quả bạn đã tái hiện.","Mở đầu bằng I observed… rồi chỉ phép đo. Khi chưa chắc, dùng I would verify this by… và nêu cách thử."][step]),"wide")+
       panel(5,"Thử lại không nhìn mẫu",reveal(["Người trả lời chỉ nói “yes”. Bạn cần chốt thêm điều gì?","Nếu người đọc chỉ có PR này, họ tái hiện kết quả thế nào?","What would you check if the result changed tomorrow?"][step],[a.pr,a.demo,a.question][step])+p("Tự chấm ba ý. Nói rõ điều kiện ban đầu, trình bày một hành động cụ thể và xác định kết quả kiểm được."),"side");
   }
   const [technique,trace,edge]=PayReview[e.n-1];
   const main=e.kind==="drill",index=main?e.n-1:Math.max(0,e.n-2),ref=PayJava[index];
   const cpp=`<details><summary>${main?"So với lời giải C++17":"Xem kỹ thuật của bài gốc bằng C++17"}</summary>${p("Lưu vào main.cpp, biên dịch bằng g++ -std=c++17 -Wall main.cpp -o demo. Chạy ./demo hoặc ./demo.exe trên Windows. Đầu ra của bài gốc là "+PayCpp[index].result+".")}${code(PayCpp[index].code)}</details>`;
   const java=`<details><summary>${main?"So với lời giải Java 21":"Xem kỹ thuật của bài gốc bằng Java 21"}</summary>${p("Lưu thành Demo.java rồi chạy java Demo.java trong thư mục chứa tệp. Kết quả của ví dụ gốc là "+ref.result+".")}${code(ref.code)}</details>`;
   return panel(1,"Đề thực hành",p(main?a.problem:w.transfer))+panel(2,"Chạy tay",table([["Đầu vào","Kết quả","Kiểm tiếp"],[main?a.input:a.variant,main?a.result:a.expected,main?a.edge:"Đổi một điều kiện, dự đoán lại trước khi chạy."]]))+
     panel(3,"Chia 45 phút",steps(["5′ · Viết điều kiện đầu vào và kết quả mong đợi.","25′ · Tự viết hàm bằng C++17, không mở gợi ý.","10′ · Thử mẫu và một trường hợp biên.","5′ · Nêu chi phí và lỗi đầu tiên."]))+
     panel(4,"Kiểm tra lập luận",reveal("Ghi trạng thái cần giữ sau từng bước. Vì sao không bỏ sót đáp án?",main?a.method:a.hint+" "+trace)+cpp+java,"half")+
     panel(5,main?"Nếu đã biết đề chính":"Tự chấm",main?reveal(w.drills[1][0]+" · Chỉ dùng thay thế khi đã biết lời giải.",a.backup):p("Ghi riêng ba dấu kiểm. Tự giải không nhìn đáp án, tìm được ca biên và giải thích được thời gian cùng bộ nhớ. Trong tiện ích, quay lại Ôn biến thể để lưu kết quả.")+p(technique+" · "+edge),"half");
 }
 function render(id){
   const a=byId.get(id)||all[0],{t,e,d,n}=a,idx=all.indexOf(a);
   pick.value=a.id;
   if(!embedded)document.title=a.name+" · PayAI";
   for(const [key,other] of [["prev",all[idx-1]],["next",all[idx+1]]]){
     const el=root.getElementById(key);
     if(other)el.href=lessonURL(other.id);else el.removeAttribute("href");
   }
   const title=t?t.name:e.label,hook=t?PayNotes[t.id].ask:e.kind==="english"?PayCourse.weeks[n-1].title:e.kind==="drill"?PayCourse.weeks[n-1].topic:"Ôn lại không nhìn lời giải";
   const art=base+"art/"+a.id+".svg",desc=t?PayNotes[t.id].pic:practicePicture(e);
   const alt=desc.replace(/^#/,"").split(">").map(part=>part.replace(/^[a-z]+ /,"")).join(" → ");
   page.innerHTML=`<div class="hero"><div><div class="meta">${t?PayCourse.phaseFor(n).title:e.kind==="english"?"Tiếng Anh":"DSA C++17"} · Tuần ${d.week} · ${d.weekday} ${d.date} &nbsp; / &nbsp; C${n}${t?"."+(t.i+1):""} &nbsp; / &nbsp; ${t?180:e.minutes} phút</div><h1><span>${esc(title)}</span></h1><span class="hook">${esc(hook)}</span></div><figure><a href="${art}" target="_blank" rel="noopener"><img src="${art}" alt="${esc(alt)}" width="840" height="234"></a><figcaption>${embedded?"Bấm hình để phóng to":"Minh họa · Bấm hình để mở bản lớn"}</figcaption></figure></div>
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
