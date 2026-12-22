"use strict";
// Design demo only. Reads the real course data, keeps its own state and never touches saved progress.
{
const $=id=>document.getElementById(id),esc=s=>String(s??"").replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const {tasks,weeks,sites}=PayCourse,byId=new Map(tasks.map(t=>[t.id,t]));
const code=t=>`C${t.n}.${t.i+1}`,at=c=>{const [n,i]=c.slice(1).split(".");return tasks[(n-1)*4+ +i-1];};
const regionHook=[
 "Test trên máy bạn xanh hết. Vì sao máy sạch vẫn đỏ?",
 "Bấm chuyển rồi mất mạng. Gửi lại thì bị trừ mấy lần?",
 "1.000 giao dịch, 10 ca gian lận. Đúng 99% mà không bắt được ca nào?",
 "Cùng mô hình, cùng giao dịch, Python báo động còn Java im. Lệch ở đâu?",
 "Trung bình rất nhanh. Vì sao vẫn có khách phải chờ lâu?",
 "Máy trống, 45 phút, một lỗi lạ. Bạn kiểm tra gì trước?"];
const hook=[
 "Với double, 0,1 + 0,2 ≠ 0,3. Vậy lưu tiền kiểu gì?",
 "DB trống nâng cấp êm. DB đã có ví, thêm một cột NOT NULL thì sao?",
 "Token thật, chữ ký đúng. Vì sao vẫn phải chặn?",
 "IOException văng ra khỏi hàm @Transactional mặc định. Tiền có tự quay lại?",
 "Ví 100.000, hai lệnh 80.000. App đọc số dư, tự trừ rồi ghi đè. Sao cả hai lọt?",
 "Worker xử lý xong nhưng tắt trước khi đánh dấu. Sự kiện mất hay lặp?",
 "Điểm đẹp bất thường: mô hình giỏi hay đã thấy tương lai?",
 "Mỗi ngày chỉ kiểm được 20 cảnh báo. Chọn 20 cái nào?",
 "Chỉ đổi seed mà kết quả đổi theo. Tin lần chạy nào?",
 "Đảo hai cột, mô hình vẫn cho điểm. Ai phát hiện ra?",
 "Mô hình chết giữa lúc chuyển tiền. Tiền dừng hay điểm chờ?",
 "10 điểm đã đến hạn: 8 đúng giờ, 1 trễ, 1 mất. Tỷ lệ là 8/8, 8/9 hay 8/10?",
 "Đặt 1.000 yêu cầu/giây. Máy phát có gửi đủ không?",
 "Sửa xong, p99 giảm 5%. Nhờ bản sửa hay do may?",
 "Đang xem trang 1, cảnh báo mới chen vào. Trang 2 sai thế nào?",
 "Sao lưu lúc 2 giờ, DB hỏng lúc 3 giờ. Mất gì, cứu được gì?",
 "Người lạ chỉ có ba phút. Bằng chứng nào khiến họ tin bạn?",
 "Tải tăng 10 lần. Thứ gì gãy trước, số đo nào cho biết?"];
// chapter: [[task that carries the needed idea, why], …]. Advice only; nothing is ever locked.
const needs={2:[["C1.3","lưu lệnh từ POST đã có hợp đồng"]],3:[["C2.3","phân quyền trên truy vấn đọc, ghi thật"]],4:[["C2.1","bút toán gắn với bảng ví và lệnh"]],
 5:[["C4.2","chống lặp phải đếm đúng một cặp bút toán"]],6:[["C5.1","nghiệm thu bằng cách gửi lại cùng khóa"]],8:[["C7.3","dùng tập dữ liệu chia theo thời gian"]],
 9:[["C8.3","so MLP với hồi quy logistic"]],11:[["C6.3","consumer đọc outbox và khử trùng"],["C7.4","đối chiếu đặc trưng với Python"],["C10.3","gọi ONNX trong Java"]],
 12:[["C11.2","đo tỷ lệ có điểm khi chạy hai phiên bản"]],13:[["C11.2","đo API khi có và không có worker"]],14:[["C13.4","so A/B cần mốc đo lặp lại được"]],
 15:[["C11.3","phân trang trên hàng chờ cảnh báo"]],16:[["C3.3","rà soát quyền trước phát hành"],["C11.4","đóng gói và phục hồi worker"]],
 17:[["C15.3","hồ sơ dẫn một PR"],["C16.3","hồ sơ dẫn biên bản phục hồi"]],18:[["C12.4","nghiệm thu quay lui"],["C13.4","nghiệm thu tải"],["C16.4","dùng lại kịch bản sự cố"]]};
const needTask={"pay-w10-2":["C9.4","bài này xuất mô hình PyTorch đã huấn luyện"]};
const setup=new Set(["C1.1","C1.4","C2.1","C2.4","C7.1","C9.1","C10.2","C16.1"]);
const pg="https://www.postgresql.org/docs/current/";
const special={"pay-w05-3":{
 ask:"Ví có 100.000đ. Hai lệnh 80.000đ khác khóa cùng đến. App đọc số dư, tự trừ rồi ghi đè. Chuyện gì xảy ra?",
 when:"Điều kiện: READ COMMITTED, chưa khóa hàng.",
 options:["Một lệnh bị từ chối","Cả hai thành công, ví còn 20.000đ","Ví âm 60.000đ","PostgreSQL báo deadlock"],right:1,
 told:"Cả hai cùng đọc 100.000 và cùng ghi 20.000. Nhìn số dư thì tưởng đúng, nhưng 160.000đ đã được chấp nhận. Ví chỉ âm khi SQL trừ trực tiếp mà không có điều kiện và không có CHECK.",
 steps:["Mở hai cửa sổ psql. Cả hai chạy BEGIN rồi SELECT balance.","A rồi B chạy UPDATE … SET balance=20000. B phải chờ A.","A COMMIT, rồi B COMMIT. Đếm: mấy lệnh báo UPDATE 1?","Đặt lại 100.000. Cả hai chạy câu UPDATE có điều kiện dưới đây. A COMMIT thì B phải nhận 0 dòng."],
 sql:"UPDATE lab_debit SET balance = balance - 80000\nWHERE id = 1 AND balance >= 80000\nRETURNING balance;",
 pass:"Lần đầu có hai lần UPDATE 1. Lần sau còn 20.000đ và chỉ một lệnh thành công. Sau đó chạy test nhiều luồng: bản sai phải đỏ trước, bản sửa mới xanh.",
 hints:["Lúc B ghi, con số B dùng được đọc từ khi nào?","Tìm khoảng hở giữa SELECT và UPDATE. B có kiểm lại số dư sau khi A commit không?","Gộp kiểm tra và trừ vào một câu UPDATE, hoặc khóa hàng trước khi đọc số dư. Xem số dòng bị tác động.","Trong một transaction: khóa hai ví theo thứ tự ID, kiểm tiền, trừ và cộng, ghi hai bút toán, commit. UPDATE trả 0 dòng thì rollback. Tạo lệnh sau khi đã khóa ví."],
 quiz:"Vì sao số dư 20.000đ chưa chứng minh hệ thống đúng?",
 answer:"Cả hai lệnh cùng đọc số cũ nên cùng ghi 20.000. Phải đếm cả lệnh được chấp nhận và bút toán. Khác khóa thì một lệnh bị từ chối, cùng khóa thì trả về cùng một ID.",
 deep:[["MVCC","Mỗi câu SQL thấy một ảnh chụp dữ liệu, nên đọc không chặn ghi. SELECT thường không giữ chỗ số dư cho bạn.",pg+"mvcc-intro.html"],
  ["Khóa hàng","SELECT … FOR UPDATE bắt lệnh sau chờ tới khi transaction trước kết thúc. Ở READ COMMITTED, nó trả về hàng đã cập nhật.",pg+"explicit-locking.html"],
  ["UPDATE có điều kiện","Chờ xong, PostgreSQL xét lại WHERE trên phiên bản hàng mới. Không đủ tiền thì 0 dòng, và code phải kiểm con số đó.",pg+"transaction-iso.html"],
  ["Deadlock","Hai lệnh giữ khóa bên kia cần, PostgreSQL hủy một bên. Khóa theo cùng thứ tự và lấy khóa đủ mạnh ngay từ đầu.",pg+"explicit-locking.html#LOCKING-DEADLOCKS"],
  ["Idempotency","Chống lặp một ý định. Không thay cho việc chặn hai ý định khác nhau cùng tiêu một số dư.","https://docs.stripe.com/api/idempotent_requests"]]}};
const leaves=[["guess","Đoán","Ghi dự đoán trước khi xem gì"],["try","Thử","Xây, làm hỏng, lưu kết quả chạy"],["hint","Gỡ bí","Bốn bậc, mở khi cần"],["teach","Giảng lại","Tự trả lời rồi mới xem đáp án"],["deep","Đào sâu","Rẽ sang kiến thức liên quan"]];
const gaps=[1,3,7,21];

/* State */
const KEY="payai-map-demo",blank=()=>({r:-1,c:0,t:"",leaf:"",day:0,byName:false,rec:{},recent:[]});
let S=blank();
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)));}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch{}};
const rec=id=>S.rec[id]??={};
const proven=id=>!!(S.rec[id]?.proof&&S.rec[id].recall);
const due=id=>proven(id)&&S.rec[id].due<=S.day;
const count=list=>list.filter(t=>proven(t.id)).length;
const missing=n=>(needs[n]||[]).filter(([c])=>!proven(at(c).id));
function status(n){
 const rows=weeks[n-1].rows,k=count(rows),late=rows.filter(t=>due(t.id)).length;
 if(late)return [`↻ ${late} mục đến lúc ôn`,"due"];
 if(k===4)return rows.every(t=>S.rec[t.id].firm)?["★ Vững"]:["✓ Làm được"];
 if(k||rows.some(t=>S.rec[t.id]))return [`◆ Đang khám phá · ${k}/4`];
 return missing(n).length?["○ Nên biết trước "+missing(n).map(([c])=>c).join(", "),"pre"]:["◇ Sẵn sàng"];
}
const taskTag=t=>due(t.id)?["↻ Đến lúc ôn","due"]:proven(t.id)?[`✓ Đã tự kiểm · ôn sau ${S.rec[t.id].due-S.day} ngày`]:S.rec[t.id]?["◆ Đang khám phá"]:["◇ Chưa mở","pre"];
const tag=([text,cls=""])=>`<span class="tag ${cls}">${text}</span>`;
function suggest(){
 const out=[],late=tasks.find(t=>due(t.id));
 if(late)out.push({t:late.id,leaf:"teach",label:`Nhớ lại ${code(late)} · ${late.name}`,why:"Lời mời ôn, một câu"});
 const open=weeks.filter(w=>count(w.rows)<4&&!missing(w.n).length);
 const here=S.recent[0]&&byId.get(S.recent[0]).n;
 open.sort((a,b)=>(b.n===here)-(a.n===here)||(count(b.rows)>0)-(count(a.rows)>0)||a.n-b.n);
 const used=new Set();
 for(const w of open){
  if(out.length===3)break;
  if(used.has(w.site))continue;
  used.add(w.site);
  const t=w.rows.find(t=>!proven(t.id));
  out.push({t:t.id,leaf:"",label:S.byName?w.title:hook[w.n-1],why:w.n===here?"Nhánh bạn đang đi · "+code(t):needs[w.n]?`Đã đủ nền từ ${needs[w.n].map(x=>x[0]).join(", ")}`:"Bắt đầu được ngay, không cần nền"});
 }
 return out;
}

/* Buildings: original pixel art on a 32 × 28 grid */
const art=[
 [["#c8423b","#8f2a2f"],"4 9 24 4,6 6 20 3,9 3 14 3|22 1 3 5","#f4e3bd","9 0 0 0"],
 [["#5b77b8","#3b5288"],"3 9 26 3,7 6 18 3,12 3 8 3|15 4 2 2","#e9edf5","cols"],
 [["#7f63c9","#573f98"],"5 10 22 3,8 6 16 4,11 3 10 3|15 0 2 3","#dfe3f7","9"],
 [["#2f9d94","#1d6c69"],"3 9 26 4,3 5 6 4,11 5 6 4,19 5 6 4|26 2 3 7","#d5ece4","9"],
 [["#e08a2e","#a85c18"],"4 9 24 4,12 1 8 8|15 0 2 1","#f7e6c6","dial"],
 [["#c65a92","#8d3866"],"2 9 28 4,5 6 22 3,13 2 6 4|19 0 5 2","#f5e2ea","cols"]];
function house(i){
 const [[roof,dark],shape,wall,extra]=art[i],rect=(s,c)=>s.split(",").map(v=>{const [x,y,w,h]=v.split(" ");return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;}).join("");
 const [main,top]=shape.split("|");
 const wide=i===1||i===5;
 return `<svg viewBox="0 0 32 28" shape-rendering="crispEdges" aria-hidden="true" focusable="false">
 ${rect("2 26 29 2","#0003")}${rect("5 13 22 13",wall)}${rect("23 13 4 13","#0002")}${rect("5 25 22 1","#0003")}
 ${rect(main,roof)}${main.split(",").map(v=>{const [x,y,w,h]=v.split(" ").map(Number);return rect(`${x} ${y+h-1} ${w} 1`,dark)+rect(`${x} ${y} ${w} 1`,"#fff4");}).join("")}${rect(top,dark)}
 ${wide?rect("7 13 2 12,12 13 2 12,18 13 2 12,23 13 2 12","#fffc"):rect("7 16 4 4,21 16 4 4","#2c4a70")+rect("7 16 4 1,21 16 4 1","#bfe6ff")}
 ${extra==="dial"?rect("14 3 4 4","#fff")+rect("16 3 1 3","#c8423b"):""}
 ${rect("14 18 4 8","#4a3326")}${rect("14 18 4 1","#8a6446")}${rect("17 22 1 1","#ffcd54")}</svg>`;
}
const wideSpots=[[17,29],[50,25],[83,29],[17,74],[50,70],[83,74]],tallSpots=[[26,16],[74,16],[26,49],[74,49],[26,82],[74,82]];
const small=matchMedia("(max-width:1239px),(max-height:530px)"),narrow=()=>innerWidth<760;
function land(){
 const box=$("stage").getBoundingClientRect(),cv=$("land"),k=narrow()?3:4,W=cv.width=Math.ceil(box.width/k),H=cv.height=Math.ceil(box.height/k),g=cv.getContext("2d");
 let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 const fill=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h);};
 fill("#74c69a",0,0,W,H);
 for(let i=0;i<W*H/50;i++)fill(rnd()<.5?"#66b98c":"#86d3a8",rnd()*W,rnd()*H,2,1);
 const spots=(narrow()?tallSpots:wideSpots).map(([x,y])=>[x*W/100,y*H/100]),mid=[W/2,H*(narrow()?.5:.49)];
 const road=(x1,y1,x2,y2,s,c)=>fill(c,Math.min(x1,x2)-s/2,Math.min(y1,y2)-s/2,Math.abs(x1-x2)+s,Math.abs(y1-y2)+s);
 for(const [s,c] of [[15,"#d9b86c"],[12,"#f3dfa2"]])for(const [x,y] of spots){road(x,y,x,mid[1],s,c);road(x,mid[1],mid[0],mid[1],s,c);}
 for(let i=0;i<W*H/900;i++){const x=rnd()*W,y=rnd()*H;if(Math.abs(y-mid[1])<9)fill("#e3c67d",x,y,2,1);}
 // Shoreline
 for(let x=0;x<W;x++){const d=5+3*Math.sin(x/9)+2*Math.sin(x/4),b=H-d;fill("#f3dfa2",x,b-3,1,3);fill("#4f8fd8",x,b,1,d+1);if(x%7<3)fill("#a9d2ff",x,b+2+(x%2),1,1);}
 const clear=(x,y)=>Math.abs(y-mid[1])>13&&spots.every(([a,b])=>Math.abs(a-x)>(narrow()?26:36)||Math.abs(b-y)>(narrow()?30:34))&&spots.every(([a])=>Math.abs(a-x)>12)&&y<H-20;
 const trees=[];
 for(let i=0;i<W*H/170;i++){const x=rnd()*W,y=rnd()*H;if(clear(x,y))trees.push([x,y]);}
 trees.sort((a,b)=>a[1]-b[1]).forEach(([x,y],i)=>{
  if(i%5===0){fill(["#e35b5b","#fff","#ffcd54"][i%3],x,y,2,2);fill("#3f8f63",x,y+2,1,2);return;}
  fill("#3a7d584d",x-6,y+4,12,3);fill("#6b4a2f",x-1,y+1,3,5);
  fill("#2f7a52",x-6,y-7,12,9);fill("#2f7a52",x-4,y-11,8,4);fill("#4ba06f",x-5,y-7,6,4);fill("#4ba06f",x-3,y-10,4,3);
 });
}

/* Drawing */
const step=()=>Math.min(92,$("stage").clientHeight/6);
const attr=(id,open)=>`data-id="${id}" aria-expanded="${open}"`;
function drawRegions(){
 $("tree").innerHTML=sites.map((s,i)=>`<li data-r="${i}"><button class="region" data-go="r${i}" ${attr("r"+i,false)} style="--i:${i}">${house(i)}<span><b>${s.name}</b><span class="q">${regionHook[i]}</span><small></small></span></button><div class="sub"></div></li>`).join("");
}
function draw(level=0){ // level = the depth that has just opened, so only that part moves
 const keep=document.activeElement?.dataset?.id,open=S.r>=0;
 const scrolls=[...document.querySelectorAll(".chapters,.tasks,.detail")].map(e=>[e.className.split(" ")[0],e.scrollTop]);
 $("stage").classList.toggle("open",open);
 $("stage").style.setProperty("--step",step()+"px");
 const tips=suggest(),spots=narrow()?tallSpots:wideSpots;
 document.querySelectorAll("#tree>li").forEach((li,i)=>{
  const b=li.firstChild,list=tasks.filter(t=>t.site===i),late=list.filter(t=>due(t.id)).length;
  b.style.setProperty("--x",spots[i][0]+"%");b.style.setProperty("--y",spots[i][1]+"%");
  b.setAttribute("aria-expanded",S.r===i);b.classList.toggle("tip",!open&&byId.get(tips[0]?.t)?.site===i);
  b.querySelector("small").textContent=late?`↻ ${late} mục nên ôn`:`3 chương · ${count(list)}/12`;
  li.lastChild.innerHTML=S.r===i?chapters(i,level):"";
 });
 for(const [c,y] of scrolls){const e=document.querySelector("."+c);if(e)e.scrollTop=y;}
 $("next").innerHTML=`<h2>Đi tiếp</h2>`+tips.map((s,i)=>`<button class="btn ${i?"":"main"}" data-go="${s.t}" data-leaf="${s.leaf}"><small>${i?"":"Gợi ý · "}${s.why}</small>${esc(s.label)}</button>`).join("");
 if(keep){const e=document.querySelector(`[data-id="${keep}"]`);e?.focus({preventScroll:true});}
 wire();save();
}
function chapters(r,level){
 return `<h2 id="where">${sites[r].name}</h2><ul class="chapters ${level===1?"new":""}">${weeks.filter(w=>w.site===r).map(w=>{
  const open=S.c===w.n,a=S.byName?w.title:hook[w.n-1],b=S.byName?"":w.title;
  return `<li><button class="card" data-go="c${w.n}" ${attr("c"+w.n,open)}><b>${a}</b><small>C${w.n}${b?" · "+b:""}</small><br>${tag(status(w.n))}</button>${open?branch(w,level):""}</li>`;}).join("")}</ul>`;
}
function branch(w,level){
 const lack=missing(w.n);
 return `<ul class="tasks ${level===2?"new":""}">${lack.length?`<li class="note">Nên biết trước ${lack.map(([c,why])=>`<b>${c}</b> (${why})`).join(", ")}. Bạn vẫn vào học được.<br>${lack.map(([c])=>`<button class="btn" data-go="${at(c).id}">Xem ${c}</button>`).join(" ")}</li>`:""}
 ${w.rows.map(t=>{const open=S.t===t.id;return `<li><button class="card" data-go="${t.id}" ${attr(t.id,open)}><b>${esc(t.name)}</b><small>${code(t)}</small> ${tag(taskTag(t))}</button>${open?detail(t,level):""}</li>`;}).join("")}</ul>`;
}
function detail(t,level){
 const R=rec(t.id),done={guess:R.guess,try:R.proof,hint:R.hint>=0,teach:R.recall,deep:R.deep};
 const order=R.sample?["hint","try","teach","guess","deep"]:leaves.map(l=>l[0]);
 return `<div class="detail ${level===3?"new":""}"><div class="sheet"><h2>${esc(t.name)}</h2><small>${sites[t.site].name} › C${t.n} › ${code(t)}</small>
 ${needTask[t.id]&&!proven(at(needTask[t.id][0]).id)?`<p class="note">Nên biết trước <b>${needTask[t.id][0]}</b> (${needTask[t.id][1]}).</p>`:""}
 <div class="way" role="group" aria-label="Cách vào bài"><button class="btn" data-way="0" data-id="w0" aria-pressed="${!R.sample}">Thử trước</button><button class="btn" data-way="1" data-id="w1" aria-pressed="${!!R.sample}">Xem mẫu trước</button></div>
 ${order.map(k=>{const [,name,sub]=leaves.find(l=>l[0]===k),open=S.leaf===k;
  return `<section class="leaf"><button data-leafkey="${k}" ${attr("l-"+k,open)}><i class="${done[k]?"got":""}">${done[k]?"✓":order.indexOf(k)+1}</i><span><b>${name}</b><small>${sub}</small></span></button>${open?`<div class="body">${body[k](t,R)}</div>`:""}</section>`;}).join("")}</div></div>`;
}
const table=rows=>`<div class="scroll"><table><tr>${rows[0].map(c=>`<th>${esc(c)}</th>`).join("")}</tr>${rows.slice(1).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
const list=rows=>`<ol>${rows.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>`;
const field=(key,label,value)=>`<label>${label}<textarea data-field="${key}" id="f-${key}" data-id="f-${key}" maxlength="1000">${esc(value)}</textarea></label>`;
const body={
 guess(t,R){
  const x=special[t.id];
  if(!x)return `<p><b>${esc(PayNotes[t.id].ask)}</b></p>${field("guess","Dự đoán của bạn, một câu là đủ",R.guess)}<p><small>Bỏ qua được. Dự đoán sẽ hiện cạnh kết quả khi bạn chạy xong.</small></p><button class="btn main" data-leafkey="try" data-id="g-next">Sang phần Thử</button>`;
  const i=x.options.indexOf(R.guess);
  return `<p><b>${x.ask}</b></p><small>${x.when}</small>${x.options.map((o,j)=>`<button class="btn" data-guess="${j}" data-id="o${j}" aria-pressed="${i===j}">${i>=0&&j===x.right?"✓ ":""}${o}</button>`).join("")}${i>=0?`<p class="box" role="status">${i===x.right?"<b>Đoán đúng.</b> ":"<b>Chưa đúng.</b> "}${x.told}</p><button class="btn main" data-leafkey="try" data-id="g-next">Tự kiểm chứng ở phần Thử</button>`:""}`;
 },
 try(t,R){
  const x=special[t.id];
  return `${R.guess?`<p class="box">Bạn đã đoán: “${esc(R.guess)}”</p>`:""}${x?list(x.steps)+`<pre>${esc(x.sql)}</pre><p><b>Đạt khi:</b> ${x.pass}</p>`:`<p><b>Xây</b><br>${esc(t.build)}</p><p><b>Kiểm chứng</b><br>${esc(t.verify)}</p>`}
  ${field("draft","Lệnh đã chạy và kết quả bạn thấy",R.draft)}<button class="btn main" data-do="proof" data-id="proof">${R.proof?"Cập nhật kết quả chạy":"Lưu kết quả chạy"}</button><p role="status">${R.warn?"Dán lệnh kèm kết quả, ít nhất 10 ký tự.":R.proof?'<span class="good">✓ Đã lưu. Còn phần Giảng lại để tự kiểm xong.</span>':""}</p>`;
 },
 hint(t,R){
  const x=special[t.id],n=PayNotes[t.id],h=R.hint??-1,names=["Gợi hướng","Khoanh vùng","Gợi cách làm","Lời giải"];
  const text=x?x.hints.map(v=>`<p>${v}</p>`):[`<p>${esc(n.tip)}</p>`,`<p>${esc(n.why)}</p>`,list(n.steps),`<pre>${esc(n.code)}</pre>${table(n.rows)}`];
  if(x)text[3]+=table(n.rows.slice(0,3));
  return text.slice(0,h+1).map((v,i)=>`<div class="box"><b>${names[i]}</b>${v}</div>`).join("")+(h<3?`<button class="btn main" data-do="hint" data-id="hint">Mở bậc ${h+2} · ${names[h+1]}</button>`:"")+`<p><small>Mở gợi ý không bị trừ gì. Thử vài phút rồi hãy mở bậc kế.</small></p>`;
 },
 teach(t,R){
  const x=special[t.id]||PayNotes[t.id],late=due(t.id),fresh=R.recall&&!late&&!R.show;
  if(fresh)return `<p class="good">✓ ${R.proof?`Đã nhớ được. App sẽ mời ôn sau ${R.due-S.day} ngày.`:"Đã nhớ được. Còn kết quả chạy ở phần Thử."}</p>`;
  return `${late?'<p class="tag due">↻ Đến lúc ôn. Nhớ lại trước, đừng mở bài đọc.</p>':""}<p><b>${esc(x.quiz)}</b></p>${field("say","Trả lời bằng lời của bạn",R.say)}
  <p>Bạn chắc đến đâu?</p><div class="row">${["Đoán","Khá chắc","Chắc chắn"].map((v,i)=>`<button class="btn" data-sure="${i}" data-id="s${i}" aria-pressed="${R.sure===i}">${v}</button>`).join("")}</div>
  ${R.show?`<div class="box"><b>Đáp án</b><p>${esc(x.answer)}</p></div><div class="row"><button class="btn main" data-do="yes" data-id="yes">Nhớ đúng</button><button class="btn" data-do="no" data-id="no">Chưa đúng</button></div>`:`<button class="btn main" data-do="show" data-id="show" ${R.sure===undefined?"disabled":""}>${R.sure===undefined?"Chọn mức chắc để xem đáp án":"Xem đáp án"}</button>`}<p role="status">${R.miss?"Không sao. Câu này sẽ quay lại sau 1 ngày. Mở Gỡ bí để xem lại.":""}</p>`;
 },
 deep(t){
  const x=special[t.id],nodes=PayLibrary.related(t).slice(0,5);
  const rows=x?x.deep.map(([a,b,u])=>[a,b,u,[]]):nodes.map(n=>[n.title,n.note+" "+n.practice,n.url,n.tasks.filter(o=>o.n!==t.n).slice(0,2)]);
  return rows.map(([a,b,u,go])=>`<div class="box"><b>${esc(a)}</b><p>${esc(b)}</p><p><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">Tài liệu gốc ↗</a></p>${go.length?`<div class="row">${go.map(o=>`<button class="btn" data-go="${o.id}">Cũng dùng ở ${code(o)} · ${esc(o.name)}</button>`).join("")}</div>`:""}</div>`).join("")+"<p><small>Không tính vào điều kiện hoàn thành.</small></p>";
 }
};
function wire(){
 const svg=$("wires");svg.innerHTML="";
 if(S.r<0||small.matches)return;
 const o=$("stage").getBoundingClientRect(),box=e=>{const r=e.getBoundingClientRect();return {l:r.left-o.left,r:r.right-o.left,y:r.top-o.top+r.height/2};};
 const join=(a,b,on)=>{const m=(a.r+b.l)/2;return `<path pathLength="1" class="${on?"on":""}" d="M${a.r} ${a.y}C${m} ${a.y} ${m} ${b.y} ${b.l} ${b.y}"/>`;};
 const gap=parseFloat(getComputedStyle($("stage")).getPropertyValue("--gap"))||0;
 const ch=[...document.querySelectorAll(".chapters>li>.card")],ts=[...document.querySelectorAll(".tasks>li>.card")],sheet=document.querySelector(".sheet");
 // The region button may still be gliding, so use the place where it will stop.
 const g=Math.min(56,Math.max(20,innerWidth*.036)),from={r:g+208,y:o.height/2+(S.r-2.5)*step()};
 const on=e=>e.getAttribute("aria-expanded")==="true";
 let out="";
 const still=e=>{const b=box(e),n=e.closest(".new");if(n){const m=new DOMMatrix(getComputedStyle(n).transform),t=parseFloat(getComputedStyle(n).translate)||0;b.l-=t+m.e;b.r-=t+m.e;}return b;};
 for(const e of ch)out+=join(from,still(e),on(e));
 const c=ch.find(on);if(c)for(const e of ts)out+=join(still(c),still(e),on(e));
 const t=ts.find(on);if(t&&sheet){const b=still(sheet);b.y=Math.max(40,Math.min(o.height-40,still(t).y));out+=join(still(t),b,true);}
 svg.innerHTML=out;
}

/* Actions */
function goTask(id,leaf){
 const t=byId.get(id);S.r=t.site;S.c=t.n;S.t=id;S.recent=[id,...S.recent.filter(x=>x!==id)];
 const R=rec(id);R.sample??=setup.has(code(t));
 S.leaf=leaf||(R.sample?"hint":"guess");if(R.sample)R.hint??=3;
 draw(3);
 $("say").textContent="Đã mở "+t.name;
}
function show(id,focus=true){
 const e=document.querySelector(`[data-id="${id}"]`);if(!e)return;
 if(focus)e.focus({preventScroll:true});
 if(small.matches){const top=e.getBoundingClientRect().top;if(top<70||top>innerHeight*.6)scrollTo({top:scrollY+top-80,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});}
 else e.scrollIntoView({block:"nearest"});
}
function back(){ // closes the deepest open level
 let id;
 if(S.leaf){id="l-"+S.leaf;S.leaf="";}
 else if(S.t){id=S.t;S.t="";}
 else if(S.c){id="c"+S.c;S.c=0;}
 else if(S.r>=0){id="r"+S.r;S.r=-1;}
 else return;
 draw();show(id);
}
function review(ok){
 const R=rec(S.t);
 R.show=false;R.miss=!ok;
 if(!ok){R.step=0;if(R.proof&&R.recall)R.due=S.day+1;}
 else{
  // Only a review that has fallen due moves up a step.
  if(R.recall&&R.due<=S.day)R.step=Math.min(R.step+1,3);
  R.recall=true;R.step??=0;R.due=S.day+gaps[R.step];
  if(R.proof&&S.day-(R.first??=S.day)>=7)R.firm=true;
 }
 R.sure=undefined;R.say="";
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");
 if(!e.target.closest(".find"))$("hits").hidden=true;
 if(!b)return;
 const d=b.dataset,R=S.t&&rec(S.t);
 if(d.go){
  $("hits").hidden=true;$("box").open&&$("box").close();
  if(d.go[0]==="r"){const i=+d.go[1];S.r=S.r===i?-1:i;S.c=0;S.t=S.leaf="";draw(1);show(d.go);}
  else if(d.go[0]==="c"){const n=+d.go.slice(1);S.c=S.c===n?0:n;S.t=S.leaf="";draw(2);show(d.go);}
  else if(S.t===d.go&&b.classList.contains("card")){S.t=S.leaf="";draw();show(d.go);}
  else{goTask(d.go,d.leaf);show(d.go);}
 }
 else if(d.leafkey){S.leaf=S.leaf===d.leafkey?"":d.leafkey;if(S.leaf==="deep")R.deep=true;draw();show("l-"+d.leafkey);}
 else if(d.way){R.sample=d.way==="1";S.leaf=R.sample?"hint":"guess";if(R.sample)R.hint=3;draw();}
 else if(d.guess){R.guess=special[S.t].options[d.guess];draw();}
 else if(d.sure){R.sure=+d.sure;draw();}
 else if(d.do){
  if(d.do==="proof"){R.warn=(R.draft||"").trim().length<10;if(!R.warn){R.proof=R.draft.trim();R.first??=S.day;R.due??=S.day+1;}}
  if(d.do==="hint")R.hint=(R.hint??-1)+1;
  if(d.do==="show"){R.show=true;R.miss=false;}
  if(d.do==="yes"||d.do==="no")review(d.do==="yes");
  draw();show("l-"+S.leaf,!document.activeElement?.dataset?.id);
 }
 else if(d.tool)tool(d.tool);
 else if(b.id==="log")notebook();
 else if(d.close)$("box").close();
});
document.addEventListener("input",e=>{
 if(e.target.id==="q")return find();
 const f=e.target.dataset.field;if(f){rec(S.t)[f]=e.target.value;save();}
});
document.addEventListener("keydown",e=>{
 if($("box").open||e.ctrlKey||e.metaKey||e.altKey)return;
 const typing=/INPUT|TEXTAREA/.test(e.target.tagName);
 if(e.key==="Escape"){
  if(!$("hits").hidden){$("hits").hidden=true;$("q").focus();}else back();
  return;
 }
 const id=e.target.dataset?.id;
 if(typing||!id||!/^(r\d|c\d+|pay-)/.test(id))return;
 const li=e.target.closest("li"),peers=[...li.parentElement.children].map(x=>x.querySelector(":scope>button[data-id]")).filter(Boolean),i=peers.indexOf(e.target),open=e.target.getAttribute("aria-expanded")==="true";
 let to;
 if(e.key==="ArrowDown")to=peers[i+1];
 else if(e.key==="ArrowUp")to=peers[i-1];
 else if(e.key==="Home")to=peers[0];
 else if(e.key==="End")to=peers.at(-1);
 else if(e.key==="ArrowRight")open?to=li.querySelector(":scope>.sub button[data-id],:scope>ul button[data-id],:scope .leaf button"):e.target.click();
 else if(e.key==="ArrowLeft")open?e.target.click():to=li.parentElement.closest("li")?.querySelector("button[data-id]");
 else return;
 e.preventDefault();if(to)show(to.dataset.id);
});
const plain=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
const index=tasks.map(t=>[t,plain([code(t),t.name,weeks[t.n-1].title,hook[t.n-1],PayNotes[t.id].ask,t.build,...PayLibrary.related(t).map(n=>n.title)].join(" ")),plain(t.name+" "+PayNotes[t.id].ask+" "+hook[t.n-1])]);
function find(){
 const words=plain($("q").value).split(/\s+/).filter(Boolean),h=$("hits");
 h.hidden=!words.length;if(!words.length)return;
 const score=(all,top)=>words.reduce((s,w)=>s+(top.includes(w)?2:all.includes(w)?1:0),0);
 const rows=index.map(([t,a,b])=>[t,score(a,b)]).filter(([,s])=>s>=words.length).sort((a,b)=>b[1]-a[1]).slice(0,6);
 h.innerHTML=rows.map(([t])=>`<button data-go="${t.id}"><b>${esc(t.name)}</b><br><small>${sites[t.site].name} · ${code(t)} · ${weeks[t.n-1].title}</small></button>`).join("")||"<p>Chưa thấy nhánh nào khớp. Thử một từ khác.</p>";
}
function notebook(){
 const seen=S.recent.filter(id=>S.rec[id]);
 $("box").innerHTML=`<div class="top"><h2>Sổ manh mối</h2><button class="btn" data-close="1">Đóng</button></div><p>Những câu bạn đã mở, điều bạn đoán và kết quả bạn thấy.</p>${seen.map(id=>{const t=byId.get(id),R=S.rec[id];return `<article><b>${esc((special[id]||PayNotes[id]).ask)}</b><p><small>Đoán</small> ${esc(R.guess)||"Chưa ghi"}</p><p><small>Kết quả chạy</small> ${esc(R.proof)||"Chưa có"}</p>${tag(taskTag(t))}<br><button class="btn" data-go="${id}">Quay lại ${code(t)}</button></article>`;}).join("")||"<article>Chưa có gì. Bấm một tòa nhà để bắt đầu.</article>"}`;
 $("box").showModal();
}
function preset(n){
 const keep=S.byName;S=blank();S.byName=keep;
 tasks.slice(0,n*4).forEach(t=>S.rec[t.id]={guess:"Dữ liệu mẫu",proof:"Dữ liệu mẫu của bản demo",recall:true,step:1,first:0,due:3+t.n%5});
}
function tool(k){
 if(k==="name")S.byName=!S.byName;
 else if(k[0]==="p")preset(+k.slice(1));
 else if(k[0]==="d")S.day+=+k.slice(1);
 draw();tools();
}
function tools(){
 $("tools").innerHTML=`<small>Đã học:</small>${[[0,"Mới bắt đầu"],[2,"Xong C1–C2"],[6,"Xong C1–C6"]].map(([n,v])=>`<button class="btn" data-tool="p${n}">${v}</button>`).join("")}<small>Tua (đang ở ngày ${S.day}):</small>${[1,7,30].map(n=>`<button class="btn" data-tool="d${n}">+${n} ngày</button>`).join("")}<button class="btn" data-tool="name" aria-pressed="${S.byName}">Nhãn chỉ có tên chủ đề</button>`;
}
drawRegions();land();draw();tools();
let wait;addEventListener("resize",()=>{clearTimeout(wait);wait=setTimeout(()=>{land();draw();},120);});
}
