"use strict";
// Evidence is learner-entered. Keep it separate from XP, quiz answers and progression.
const PayReviews=(()=>{
 const stages=[
  ["API và quyền truy cập",["CI verify thực thi test PostgreSQL thật","Nâng cấp V1 giữ nguyên ID và số dư","Kiểm tra cả đọc và ghi với chủ ví, người khác và khách"],"Số test tích hợp đã chạy",1,Infinity,"Số ca sai quyền được cho phép",0],
  ["Tính đúng của sổ cái",["Cả hai ca qua check-payai-ledger.cjs","Đã thử tải đồng thời, không âm và không ghi trùng","Bản v0.1 chạy từ README trên bản sao sạch"],"Số ca qua kiểm tra sổ cái",2,2,"Số sai lệch sau đối soát",0],
  ["Đánh giá mô hình",["Chia theo thời gian, đặc trưng không đọc tương lai","Khóa cấu hình trước khi chấm test","Có baseline, số ngày thiếu nhãn dương và ca bỏ sót"],"Số ngày test có nhãn dương",1,Infinity,"Cảnh báo nhiều nhất trong một ngày",20],
  ["Độ tin cậy khi chấm điểm",["Đối chiếu Java với Python trên cùng 100 mẫu","Tỷ lệ đúng hạn tính cả giao dịch chưa có điểm","Tắt worker, quay lui và phát lại không ghi tiền lần hai"],"Sai số điểm tuyệt đối lớn nhất",0,1e-5,"Sự kiện còn thiếu sau phát lại",0],
  ["Thay đổi trên mã có sẵn",["Phân trang đúng khi đồng điểm và khi chèn mới","Test đỏ rồi xanh cho ticket khác chưa biết trước","Đã giải thích p99, phản hồi review và rủi ro quay lui"],"Số cặp đo A/B hợp lệ",3,Infinity,"Tổng ID mất hoặc lặp trên snapshot",0],
  ["Phục hồi và bảo vệ",["Tình huống chưa biết trước, ghi rõ gợi ý","Báo tác động, khôi phục và đối soát từ bản sạch","Đã giải đề mới, thử ca biên và trả lời phản biện"],"Số phút từ lúc bắt đầu tới khi đối soát xong",0.01,45,"Số sai lệch chưa giải quyết",0]
 ].map(([title,checks,a,min,max,b,limit],i)=>({week:3*(i+1),title,checks,metrics:[[a,min,max,i!==3&&i!==5],[b,0,limit,true]]}));
 const str=(v,n)=>typeof v==="string"?v.trim().slice(0,n):"";
 function normalize(r){
  return {
   commit:str(r?.commit,64),cmd:str(r?.cmd,400),notes:str(r?.notes,1600),peer:str(r?.peer,600),
   checks:[0,1,2].map(i=>r?.checks?.[i]===true),
   values:[0,1].map(i=>str(r?.values?.[i],30)),
   blocked:r?.blocked===true,at:str(r?.at,10)
  };
 }
 function restore(raw){
  const out={};
  for(const {week} of stages)if(raw?.[week]&&typeof raw[week]==="object")out[week]=normalize(raw[week]);
  return out;
 }
 const range=([,min,max])=>min===max?`= ${max}`:max===Infinity?`≥ ${min}`:min===0?`≤ ${max}`:`${min} – ${max}`;
 function inspect(stage,raw){
  const r=normalize(raw),missing=[],errors=[];
  if(r.blocked)errors.push("Còn lỗi chặn phát hành. Sửa và chạy lại trước khi kết luận.");
  for(const [i,m] of stage.metrics.entries()){
   const [label,min,max,integer]=m,v=r.values[i],x=Number(v);
   if(!v)missing.push(label);
   else if(!/^(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?$/i.test(v)||!Number.isFinite(x)||integer&&!Number.isSafeInteger(x)||x<min||x>max)
    errors.push(`${label} cần ${range(m)}${integer?" (số nguyên)":""}.`);
  }
  if(!/^(?:[a-f0-9]{7,40}|[a-f0-9]{64})$/i.test(r.commit))missing.push("Mã commit Git");
  if(!r.cmd)missing.push("Lệnh tái lập");
  if(!r.notes)missing.push("Kết quả và giới hạn");
  stage.checks.forEach((s,i)=>{if(!r.checks[i])missing.push(s)});
  const ok=!errors.length&&!missing.length;
  let peer=false;
  if(ok)try{
   const link=new URL(r.peer);
   peer=link.protocol==="https:"&&link.pathname.length>1&&!link.username&&!link.password;
  }catch{ /* No valid review link supplied. */ }
  const label=errors.length?"Cần sửa":!raw?"Chưa ghi":!ok?"Thiếu minh chứng":peer?"Tự kiểm · có link review":"Đã tự kiểm";
  return {label,ok,peer,errors,missing};
 }
 return {stages,normalize,inspect,restore,range};
})();

function reviewsPanel(){
 const rows=PayReviews.stages.map(stage=>({...stage,...PayReviews.inspect(stage,S.reviews?.[stage.week])}));
 const issue=rows.find(r=>r.errors.length)||rows.find(r=>!r.ok);
 panel("Boss · Nghiệm thu kỹ thuật",`
  <div class="paper"><b>${rows.filter(r=>r.ok).length}/6 tự kiểm · ${rows.filter(r=>r.peer).length}/6 kèm link review</b>
  <p>${issue?`Ưu tiên chương ${issue.week} · ${issue.errors[0]||issue.missing[0]}`:"Nhờ người khác chạy lại trên bản sao sạch và đối chiếu báo cáo."}</p></div>
  ${rows.map(r=>button(`<i class="num">${String(r.week).padStart(2,"0")}</i><span><b>${r.title}</b><small>${r.label}</small></span>${svg("forward")}`,"review:"+r.week,"list"+(issue===r?" selected":""))).join("")}
  <small>Điểm game tách riêng. Các số do bạn nhập. Ứng dụng không chạy lệnh, xác minh link hoặc xếp hạng.</small>
  <div class="menu">${button("Sổ nhiệm vụ","quests")}${button("Xuất báo cáo .txt","review-export","primary")}</div>`,"reviews");
}
function reviewForm(n,saved=false){
 const g=PayReviews.stages.find(t=>t.week===n);if(!g)return;
 const raw=S.reviews?.[n],r=PayReviews.normalize(raw),state=PayReviews.inspect(g,raw);
 const msgs=[...state.errors,...state.missing];
 const field=(key,label,limit,example)=>`<label>${label}<textarea id="review-${key}" rows="${key==="notes"?3:1}" maxlength="${limit}" placeholder="${example}">${escapeText(r[key])}</textarea></label>`;
 panel("Chương "+n+" · Nghiệm thu",`
  <h3>Boss · ${g.title}</h3><p>${bossPrompts[n/3-1]}</p>${button("Mở thử nghiệm C"+n+".4","study:"+(n*4-1))}<div class="paper" role="status"><b>${saved?"Đã lưu · ":""}${state.label}</b>
  <p>${msgs.length?"Còn thiếu hoặc cần sửa · "+msgs.join(" · "):"Đối chiếu lại bằng chứng với người duyệt trước khi dùng trên CV."}</p></div>
  <p>${PayCourse.weeks[n-1].gate}</p>
  ${g.checks.map((s,i)=>`<label><input id="check-${i}" type="checkbox" ${r.checks[i]?"checked":""}> ${s}</label>`).join("")}
  <div class="measures">${g.metrics.map((m,i)=>`<label>${m[0]} <small>Mục tiêu ${PayReviews.range(m)}</small><input id="measure-${i}" type="text" maxlength="30" value="${escapeText(r.values[i])}" placeholder="Chưa đo"></label>`).join("")}</div>
  ${field("commit","Commit của dự án thực hành",64,"Git SHA, tối thiểu 7 ký tự")}
  ${field("cmd","Lệnh để người khác chạy lại",400,"Ví dụ ./mvnw verify")}
  ${field("notes","Kết quả, tệp log và điều chưa kiểm chứng",1600,"Ghi cả mức hỗ trợ. Loại thông tin riêng tư.")}
  ${field("peer","Link HTTPS tới phản hồi của người khác (nếu có)",600,"PR hoặc biên bản review")}
  <label><input id="review-blocked" type="checkbox" ${r.blocked?"checked":""}> Còn lỗi chặn phát hành</label>
  <small>Có thể lưu dở. Lưu lại sẽ thay bản tự kiểm của mốc này. Xuất JSON nếu cần giữ bản cũ.</small>
  <div class="menu">${button("Sáu mốc","reviews")}${button("Lưu kết quả","review-save:"+n,"primary")}</div>`,"reviews");
}
function saveReview(n){
 if(!PayReviews.stages.some(g=>g.week===n)||!$("review-commit"))return;
 if(storageBlocked){notify("Hãy kiểm tra bản lưu trước.");return;}
 const entry=PayReviews.normalize({
  commit:$("review-commit").value,cmd:$("review-cmd").value,notes:$("review-notes").value,
  peer:$("review-peer").value,blocked:$("review-blocked").checked,at:today(),
  checks:[0,1,2].map(i=>$("check-"+i).checked),
  values:[0,1].map(i=>$("measure-"+i).value.replace(",","."))
 });
 S.reviews??={};S.reviews[n]=entry;
 if(saveState()!==false)reviewForm(n,true);
}
function exportReview(){
 const lines=["PayAI · Hồ sơ tự kiểm","Dữ liệu tự khai. Cần kiểm tra mã nguồn, log và người duyệt. Không suy ra thứ hạng."];
 for(const g of PayReviews.stages){
  const raw=S.reviews?.[g.week],r=PayReviews.normalize(raw),s=PayReviews.inspect(g,raw);
  lines.push("",`Chương ${g.week} · ${g.title} · ${s.label} · ${r.at}`,`Commit · ${r.commit||"—"}`,`Chạy lại · ${r.cmd||"—"}`,
   ...g.checks.map((c,i)=>`[${r.checks[i]?"x":" "}] ${c}`),
   ...g.metrics.map((m,i)=>`${m[0]} · ${r.values[i]||"Chưa đo"} (mục tiêu ${PayReviews.range(m)})`),
   r.notes||"Chưa ghi kết quả",`Review · ${r.peer||"Chưa cung cấp"}`,...s.errors,...s.missing.map(m=>"Còn thiếu · "+m));
 }
 const url=URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download=`PayAI-review-${today()}.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
