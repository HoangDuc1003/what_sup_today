"use strict";
// Each form shares the starter's EXP. Unlocks are derived from distinct learning events.
const Forge=(()=>{
 const id=10004,names=["Charcadet","Armarouge","Ceruledge","Caverdant","Cung Hồng"];
 const skills=[
  "Chọn đi cùng để ghi dấu nhiệm vụ, bài đọc và quiz ở mọi vùng.",
  "Giáp lửa · Chặn lần mất HP đầu tiên mỗi trận.",
  "Song kiếm · Câu đúng đầu tiên đánh thêm một đòn nếu đối thủ còn trên 2 HP.",
  "Khiên xanh · Hồi 1 HP khi trả lời đúng lúc bị thương, một lần mỗi trận.",
  "Tâm ngắm · Ẩn hai đáp án sai ở một lượt tùy chọn mỗi trận."
 ];
 function goals(b){
  return ["",b.built.length?"":"Xong 1 nhiệm vụ",b.read.length>=2?"":"Xem 2 bài thư viện",
   b.built.length&&b.read.length?"":"Xong 1 nhiệm vụ và xem 1 bài",b.quiz.length?"":"Đúng 1 quiz nhiệm vụ"];
 }
 function restore(raw){
  const list=(key,map)=>[...new Set((Array.isArray(raw?.[key])?raw[key]:[]).filter(v=>map.has(v)))];
  const b={built:list("built",PayStudy.tasks),read:list("read",PayLibrary.nodes),quiz:list("quiz",PayStudy.tasks),form:0};
  if(Number.isInteger(raw?.form)&&goals(b)[raw.form]==="")b.form=raw.form;
  return b;
 }
 function record(key,isQuiz=false){
  if(S.lead!==id)return;
  const b=S.forge,before=goals(b);
  const rows=PayStudy.tasks.has(key)?isQuiz?b.quiz:b.built:PayLibrary.nodes.has(key)?b.read:null;
  if(!rows||rows.includes(key))return;
  rows.push(key);
  const unlocked=goals(b).flatMap((goal,i)=>!goal&&before[i]?[names[i]]:[]);
  if(unlocked.length)sound("power-up");
 }
 const progress=()=>`${S.forge.built.length} nhiệm vụ · ${S.forge.read.length} bài đọc · ${S.forge.quiz.length} quiz`;
 function badge(){
  const locks=goals(S.forge),unlocked=names.filter((_,i)=>i&&!locks[i]);
  return button(`${icon("mini"+evolved())}<span><b>${species[evolved()]}</b> · ${progress()}<small>${unlocked.length?"Đã mở · "+unlocked.join(", "):"Đổi dạng tại lò giáp"} ›</small></span>`,"forge","list buddy");
 }
 function show(focus){
  const locks=goals(S.forge);
  panel("Lò giáp · Charcadet",`<p>Chọn Charcadet rồi học cùng nhau. Mỗi bài chỉ tính một lần. Đổi giáp giữ nguyên EXP.</p>
   <p class="kicker">${progress()}</p><div class="forms">${names.map((name,i)=>{
    const active=S.lead===id&&S.forge.form===i;
    return button(`${icon("mon"+(id+i))}<span><b>${name} · ${active?"Đang đi cùng":locks[i]||"Chọn"}</b><small>${skills[i]}</small></span>`,"armor:"+i,"list buddy "+(active?"selected ":"")+(focus===i?"encounter":""),!!locks[i]);
   }).join("")}</div>
   <div class="menu">${button("Nhiệm vụ","current")}${button("Thư viện","library")}${button("Đấu luyện","fight")}${button("Đội hình","team")}${button("Chuyện trong vùng","stories")}</div>
   <p class="muted">Caverdant và Cung Hồng là hai dạng do fan sáng tạo. Cung Hồng là tên dùng trong PayAI.</p>
   ${ForgeArt.settings()}`,"buddyPanel");
  ForgeArt.bind();
  modal.querySelector(".encounter")?.scrollIntoView({block:"nearest"});
 }
 function change(n){
  if(goals(S.forge)[n]!=="")return;
  S.forge.form=n;
  actions("lead","",id);show();
 }
 function powers(n){
  return {shield:n===Companion.id+1||n===id+1,light:n===Companion.id+2||n===id+4,double:n===id+2,heal:n===id+3};
 }
 function turn(f,ok,player){
  if(!ok){
   if(f.shield){f.shield=false;return "Đã chặn đòn!";}
   player.hp--;return "Chưa đúng · Mất 1 HP";
  }
  if(f.double&&f.hp>2){f.hp-=2;f.double=false;return "Song kiếm · 2 sát thương!";}
  f.hp--;
  if(f.heal&&player.hp<player.max){player.hp++;f.heal=false;return "Khiên xanh · Hồi 1 HP!";}
  return "Chính xác!";
 }
 return {id,names,restore,record,badge,show,change,powers,turn};
})();
