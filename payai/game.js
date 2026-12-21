const PayGame=(()=>{
"use strict";
const {tasks,weeks,sites,refs}=PayCourse,W=PayWorld, $=id=>document.getElementById(id);
const idate=()=>isoOf(todayUTC()), fmt=s=>s?s.split("-").reverse().slice(0,2).join("/"):"—";
const two=n=>String(n).padStart(2,"0");
const icon=(name,cls="")=>`<canvas aria-hidden="true" class="sprite ${cls}" data-art="${name}"></canvas>`;
const btn=(label,cmd,cls="",extra="")=>`<button type="button" class="${cls}" data-cmd="${cmd}" ${extra}>${label}</button>`;
const act=(label,cmd)=>btn(label+" <span>▶</span>",cmd,"go");
const ref=k=>`<a href="${refs[k][1]}" rel="noopener noreferrer" target="_blank">${refs[k][0]} ↗</a>`;
const count=list=>list.filter(t=>isDone(t.id)).length;
const studyFocus=()=>PayCourse.focus(t=>isDone(t.id));
const left=()=>tasks.find(t=>!isDone(t.id));
const current=()=>left()?.site??5;
const doneIn=i=>count(tasks.filter(t=>t.site===i));
const points=()=>count(tasks)*100+count(PayQuestions)*10;
const level=()=>Math.floor(points()/400)+1;
const track=p=>`<div class="meter"><i style="width:${p}%"></i></div>`;
const past=id=>data.proof[id]||{};
const calendar=()=>W.plan(idate(),data.done,data.at,data.off,HOLIDAYS);
const title="PayAI · Lộ trình AI Systems";
let hasMap=typeof PayMedia!=="undefined";
const visible=()=>hasMap?location.hash!=="#nvidia":location.hash==="#payai";
const reduced=()=>matchMedia("(prefers-reduced-motion:reduce)").matches||prefs.calm;
const available=()=>visible()&&!document.querySelector("dialog[open]");
const activeTask=()=>{
 const {phase,next}=studyFocus();
 return tasks.filter(t=>past(t.id).started&&!isDone(t.id)&&t.n<=phase?.last)
   .sort((a,b)=>String(past(b.id).updated).localeCompare(String(past(a.id).updated)))[0]||next;
};
let room=null;
let prefs={partner:25,sound:false,calm:false},world,dlg,battle,focusTaskId,ready=false,flashTimer;
try{Object.assign(prefs,JSON.parse(localStorage.getItem("payai-prefs")||"{}"));}catch{}

const starter=()=>[1,4,7].includes(past("pay-begin").starter)?past("pay-begin").starter:0;
const owned=()=>Object.keys(W.species).map(Number).filter(n=>starter()===n||isDone("pay-catch-"+n));
let xpCache=new Map();
function expFor(n){
 if(!n)return 0;
 if(!xpCache.has(n))xpCache.set(n,Object.entries(data.proof).reduce((sum,[id,p])=>sum+(id.startsWith("pay-")&&(isDone(id)||id==="pay-training-"+n)&&p?.trainer===n?Number(p.exp)||0:0),0));
 return xpCache.get(n);
}
const lvl=n=>Math.min(100,5+Math.floor(expFor(n)/60));
const form=n=>W.form(n,lvl(n));
const member=n=>W.species[form(n)];
const evolution=n=>W.lineages[n]?.find(([l])=>l>lvl(n));
const canRide=()=>!!starter()&&count(tasks)>=1;
const riding=()=>canRide()&&!!prefs.bike;
function ride(){
 if(!canRide()){announce("Hoàn thành nhiệm vụ đầu tiên để nhận xe đạp.");return;}
 prefs.bike=!riding();savePrefs();hud(world.scene());world.start();
 announce(riding()?"Đang đạp xe. Nhấn V để xuống.":"Đã xuống xe.");
}
const goal=()=>!starter()?7:activeTask()?.site??5;
const companion=()=>starter()?prefs.partner:0;
const stamp=n=>`<b>${member(n)} · Lv. ${lvl(n)}</b> <small> · ${expFor(n)} EXP</small>`;
let pendingGrowth=null;
function growth(n,old){
 if(!n||old===form(n))return;
 pendingGrowth={n,old,next:form(n)};
}
function showGrowth(){
 if(!pendingGrowth)return;
 const {n,old,next}=pendingGrowth;pendingGrowth=null;
 if(next!==form(n))return;
 panel("Tiến hóa!",`<div class="evo"><div class="shimmer"></div>${icon("mon"+old,"was")}${icon("mon"+next,"now")}</div>
 <div class="congrats"><h3>${W.species[old]} đã tiến hóa thành ${W.species[next]}!</h3>
 <p>Cấp ${lvl(n)} · ${expFor(n)} EXP</p>${act("Tiếp tục hành trình","close")}</div>`,"growth");sound("power-up");world.start();
}
function mother(){
 panel("Mẹ",`<div class="speech">${icon("trainer")}<div><b>Hoàng à!</b><p>${starter()?"Con đã có "+member(prefs.partner)+" đi cùng rồi đấy. Nghỉ một lát trước khi lên đường nhé. Con nhớ cất kết quả từng bài vào sổ.":"Giáo sư An vừa nhắn con sang phòng thí nghiệm. Ra bằng tấm thảm đỏ, rẽ phải, rồi đi lên con đường cạnh tấm biển. Giáo sư sẽ cho con một Pokémon."}</p></div></div>
 ${act("Ra ngoài","outside")}${btn("Ở lại nhà","close","backlink")}`,"intro");
 dlg.querySelector(".go").focus({preventScroll:true});
}
function professor(){
 if(starter()){
   const t=activeTask();
   panel("Giáo sư An",`<div class="speech">${icon("portrait")}<div><b>Chào Hoàng!</b><p>${member(prefs.partner)} đã lên cấp ${lvl(prefs.partner)}. ${t?"Thử thách đang chờ con ở "+sites[t.site].name+".":"Con đã hoàn thành cả 72 nhiệm vụ!"}</p></div></div>${t?act("Xem nhiệm vụ","task:"+t.id):act("Xem hành trình","story")}${btn("Ra khỏi phòng","outside","backlink")}`,"intro");return;
 }
 panel("Giáo sư An",`<div class="speech">${icon("portrait")}<div><b>Hoàng, con đến đúng lúc!</b><p>Hệ thống chuyển tiền của thị trấn vừa mất tín hiệu. Ta cần con đến Xưởng Java tìm nguyên nhân. Trước khi đi, con hãy chọn một người bạn.</p></div></div>
 <div class="choose">${[1,4,7].map((n,i)=>btn(`${icon("mon"+n)}<b>${W.species[n]}</b><small>${["Hệ Cỏ","Hệ Lửa","Hệ Nước"][i]} · Lv. 5</small>`,"choose:"+n)).join("")}</div>
 <p class="instructions">Chọn bằng phím ← → rồi nhấn Z, hoặc chạm vào Pokémon.</p>`,"intro");
 dlg.querySelector(".choose button").focus({preventScroll:true});
}
function choose(n){
 if(starter()||![1,4,7].includes(n))return;
 panel("Chọn bạn đồng hành",`<div class="lineage">${[n,n+1,n+2].map((id,i)=>`<div>${icon("mon"+id)}<b>${W.species[id]}</b><small>Lv. ${[5,16,n===1?32:36][i]}</small></div>`).join("")}</div>
 <p>Con sẽ bắt đầu cuộc hành trình cùng ${W.species[n]} chứ? Khi cùng nhau học tập và chiến đấu, bạn ấy sẽ nhận EXP và tiến hóa.</p>
 ${act("Chọn "+W.species[n],"begin:"+n)}${btn("Chọn lại","professor","backlink")}`,"intro");
 dlg.querySelector(".go").focus({preventScroll:true});
}
function begin(n){
 if(starter()||![1,4,7].includes(n)||world.scene()!=="prof")return;
 prefs.partner=n;savePrefs();
 for(const id of Object.keys(data.proof))if(id.startsWith("pay-pick-")&&!past(id).trainer)proof(id,{trainer:n,exp:30});
 proof("pay-begin",{starter:n,at:idate()});mark("pay-begin",true);
 const t=activeTask();
 if(t)proof(t.id,{started:true});
 commit();sound("power-up");world.start();
 panel("Giáo sư An",`<div class="speech">${icon("mon"+n)}<div><b>${W.species[n]} đã gia nhập đội!</b><p>Hoàng, cầm theo sổ nhiệm vụ này. Ra khỏi phòng rồi đi về phía bắc. Kỹ sư ở Xưởng Java sẽ hướng dẫn con.</p></div></div>
 ${t?`<div class="qbox"><div class="kicker">Đã nhận · Chương ${two(t.n)} · ${sites[t.site].name}</div><h3>${t.name}</h3><p>${t.build}</p><b>+100 XP · +90 EXP cho bạn đồng hành</b></div>`:""}
 ${act("Ra ngoài","outside")}${t?btn("Đọc nội dung bài","task:"+t.id,"backlink"):""}`,"intro");
 dlg.querySelector(".go").focus({preventScroll:true});
}
function openMap(){
 const at=world.position();
 panel("Bản đồ hành trình",`<canvas id="region" aria-label="Toàn vùng. Chấm đỏ là vị trí của bạn."></canvas>
 <p>Chấm đỏ là vị trí của bạn. Mái nhà được đánh dấu là điểm đến tiếp theo.</p>
 ${world.scene()!=="field"?btn("Đi ra ngoài","outside","sub"):""}
 <div class="stops">${[6,7,0,1,2,3,4,5].map(i=>btn(`${icon("house"+i)}<span>${W.names[i]}<small>${i<6?doneIn(i)+"/12 bài":i===7?"Gặp giáo sư An":"Nghỉ chân"}</small></span>`,"go:"+i,i===goal()?"highlight":"",world.scene()!=="field"||(!starter()&&i<6)?"disabled":"")).join("")}</div>`,"atlas");
 W.atlas($("region"),at,goal());
}
function zone(name,scene){
 $("where").textContent=name;
 $("pay").dataset.scene=scene;
 hud(scene);
}
function hud(scene){
 if(!scene)return;
 const t=activeTask(),n=goal(),hero=companion();
 const line=scene==="bed"?["Mẹ","Hoàng ơi, dậy nào! Giáo sư An đang đợi con. Xuống cầu thang ở góc phải nhé.","Xuống tầng"]:
 scene==="hall"?["Nhà của Hoàng","Đi qua tấm thảm đỏ để ra ngoài. Phòng giáo sư ở phía đông bắc làng.","Ra ngoài"]:
 scene==="prof"?(starter()?["Giáo sư An","Con có thể đi về phía bắc để đến Xưởng Java. Hẹn gặp lại!","Ra ngoài"]:["Phòng giáo sư","Đi lên qua hai kệ sách rồi nói chuyện với giáo sư An để chọn bạn đồng hành.","Gặp giáo sư"]):
 !starter()?["Làng Bình Minh","Đi sang phải theo đường đất rồi rẽ lên. Tìm căn nhà mái tím có dấu chấm than.","Tới giáo sư"]:
 t?["Chương "+two(t.n)+" · "+sites[n].name,t.name,"Đến "+sites[n].name]:
 ["PayAI","Hoàn tất 72 nhiệm vụ. Hãy xem những huy hiệu bạn đã đạt được.","Hành trình"];
 const cmd=scene==="prof"&&starter()?"outside":scene==="field"&&starter()&&!t?"story":"advance";
 $("missionBar").innerHTML=`<div><b>${line[0]}</b><p>${line[1]}</p></div>${btn(line[2]+" ▶",cmd,"sub")}`;
 $("steps").innerHTML=hero?btn(`${icon("mon"+form(hero))}<div>${stamp(hero)}${track(lvl(hero)===100?100:(expFor(hero)%60)/.6)}</div>`,"team","palcard"):btn(icon("ball")+" Chưa có Pokémon","hint","palcard");
 $("quick").innerHTML=hero&&scene==="field"?icon("grass")+" Vào cỏ":icon("map")+" Bản đồ";
 $("quick").dataset.cmd=hero&&scene==="field"?"grass":"atlas";
 $("cycle").hidden=scene!=="field"||!hero;
 $("cycle").innerHTML=icon("bike")+(riding()?"Xuống xe":"Xe đạp");
 $("cycle").setAttribute("aria-pressed",String(riding()));
 W.fill($("cycle"));W.fill($("quick"));W.fill($("steps"));
}
function direction(px,py){
 const m=$("beacon"),inside=px>=5&&px<=235&&py>=10&&py<=157;
 m.style.left=Math.max(9,Math.min(231,px))/240*100+"%";
 $("where").style.left=px<98&&py<33?"auto":"1.5%";$("where").style.right=px<98&&py<33?"1.5%":"auto";
 m.style.top=Math.max(13,Math.min(154,py))/160*100+"%";
 m.classList.toggle("off",!inside);
 m.textContent=inside?"!":Math.abs(px-120)>Math.abs(py-80)*1.5?(px>120?"▶":"◀"):(py>80?"▼":"▲");
 if(!inside&&py<10&&px>=5&&px<=235)m.textContent="▲";
 if(!inside&&py>157&&px>=5&&px<=235)m.textContent="▼";
}
function pickup(i){
 const id="pay-pick-"+i,n=companion(),old=form(n);
 proof(id,{trainer:n||0,exp:n?30:0,at:idate()});mark(id,true);commit();growth(n,old);
 sound("gold-1");announce(n?`${member(n)} tìm được 30 EXP!`:"Nhặt được một viên kẹo! +30 EXP khi chọn bạn.");
 if(pendingGrowth)showGrowth();
}


function savePrefs(){
 try{localStorage.setItem("payai-prefs",JSON.stringify(prefs));}catch{}
 $("pay").classList.toggle("calm",reduced());
}
function sound(name){
 if(!prefs.sound||typeof PayAudio==="undefined")return;
 const a=new Audio(PayAudio[name+".ogg"]);a.volume=.28;a.play().catch(()=>{});
}
function announce(message){
 const e=dlg.open?$("payStatus"):$("mapStatus");e.textContent=message;
 clearTimeout(flashTimer);flashTimer=setTimeout(()=>{e.textContent="";},3200);
}
function mark(id,done,detail={}){
 if(done){data.done[id]=1;data.at[id]=idate();}else delete data.done[id];
 recordActivity(done?"task.completed":"task.reopened","task",id,"payai",detail);
}
function proof(id,extra){data.proof[id]={...past(id),...extra,updated:new Date().toISOString()};}
function commit(){saveData();refresh();}
function panel(title,content,cls=""){
 if(room){room.destroy();room=null;}
 dlg.className="pq "+cls;dlg.classList.toggle("calm",reduced());
 dlg.innerHTML=`<div class="dhead"><h2 id="payTitle">${title}</h2>${btn("×","close","close",'aria-label="Đóng"')}</div><div class="dcontent">${content}</div><div id="payStatus" role="status"></div>`;
 if(hasMap)W.fill(dlg);
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;dlg.querySelector(".dcontent").scrollTop=0;
 dlg.querySelector(".close").focus({preventScroll:true});
}
// The public build omits the optional personal map assets. Keep the same
// task dialog, evidence and calendar available at #payai on that build.
function studyHome(){
 const active=activeTask(),dates=calendar(),today=idate(),done=t=>isDone(t.id);
 const opened=new Set(Array.from($("pay").querySelectorAll("details.week[open]"),el=>el.dataset.week));
 const light=W.lightLinks(today,left());
 const link=(t,ok)=>btn(`<span>C${t.n}.${t.i+1} · ${t.name}<small>${ok?"Đã xong":"Dự kiến"} · ${fmt(dates[t.id])}</small></span>`,"task:"+t.id,"taskline"+(t===active?" highlight":""));
 $("pay").innerHTML=`<main class="pay-study">
 <header><strong>Pay<span>AI</span></strong><b>${count(tasks)}/${tasks.length} bài</b><a href="./payai/play.html">Vào game</a><a href="#nvidia">Lịch NVIDIA ↗</a></header>
 <div class="study-grid">
 <section class="study-current">${light}
 ${active?`<div class="kicker">${PayCourse.phaseFor(active.n).title} · C${active.n}.${active.i+1}</div>
 <h1>${active.name}</h1><p>${active.build}</p>
 ${active.core?`<strong>Câu hỏi nghiên cứu</strong><p>${active.core.question}</p>`:""}
 ${act((light?"Xem bài dự án":past(active.id).started?"Tiếp tục":"Mở bài")+" · "+fmt(dates[active.id]),"task:"+active.id)}`:
 "<h1>Đã hoàn thành 72 bài</h1><p>Mở từng bài trong lịch để xem lại kết quả.</p>"}
 <p class="study-hint">Hai buổi dự án vào T2, T4, T5 và T7. T3 và T6 dành cho DSA C++ và tiếng Anh.</p>
 </section>
 <section class="study-weeks"><h2>Lịch 10 tuần · 270 giờ</h2>
 <p class="study-hint">Lịch mẫu từ 28/12/2026 đến 07/03/2027. Ngày dự kiến trên từng bài tự dời nếu bạn học trễ.</p>
 ${W.scheduleHTML(today,done,link)}
 </section></div></main>`;
 if(opened.size)for(const d of $("pay").querySelectorAll("details.week")){
   if(opened.has(d.dataset.week))d.open=true;
 }
}
function refresh(){
 if(!ready)return;
 if(!hasMap){if(visible())studyHome();return;}
 xpCache.clear();
 const active=activeTask(),n=active?.site??5,xp=points(),total=count(tasks);
 if(!owned().includes(prefs.partner))prefs.partner=starter()||0;
 $("payProfile").innerHTML=`${icon("trainer","trainer")}<div><div class="spread"><b>Hoàng</b><em>Lv. ${two(level())}</em></div><div class="xptext"><b>XP</b> ${xp%400} / 400</div>${track(xp%400/4)}</div>${btn(icon(prefs.partner?"mon"+form(prefs.partner):"ball","pal"),"team","partner",'aria-label="Đổi bạn đồng hành"')}`;
 $("payMission").innerHTML=`<div class="qtitle">${icon("note")}<b>Nhiệm vụ chính</b></div>
 <div class="qbody">${active?`<div class="kicker">Chương ${two(active.n)} &nbsp; · &nbsp; ${sites[n].name}</div>
 ${W.lightLinks(idate(),active)||`<h2>${active.name}</h2><p>${active.build}</p>`}<div class="reward"><span>${icon("star")} +100 XP</span><span>${icon("clock")} 3 giờ</span></div>
 ${act(past(active.id).started?"Tiếp tục nhiệm vụ":"Đến "+sites[n].name,past(active.id).started?"task:"+active.id:"go:"+n)}`:
 `<h2>Hoàn tất PayAI!</h2><p>Bạn đã hoàn thành 72 nhiệm vụ. ${badgeCount()===6?"Mở bảng vàng để xem lại thành tích.":"Gặp Minh để hoàn tất các thử thách còn lại."}</p>${act(badgeCount()===6?"Bảng vàng":"Gặp Minh","story")}`}</div>`;
 $("payBadges").innerHTML=`<div class="spread"><b>Huy hiệu</b><strong>${badgeCount()} / 6</strong></div>
 <div class="badges">${sites.map(s=>btn(icon("badge"+s.i),"site:"+s.i,wonBadge(s.i)?"won":"",`title="${s.name} · ${doneIn(s.i)}/12" aria-label="${s.name}, ${doneIn(s.i)} trên 12 nhiệm vụ"`)).join("")}</div>
 <div class="spread progressdesc"><span>${total}/72 nhiệm vụ</span><span>${Math.round(total/72*100)}%</span></div>${track(total/72*100)}`;

 $("payAudio").setAttribute("aria-pressed",String(!!prefs.sound));
 $("payAudio").title=prefs.sound?"Tắt âm thanh":"Bật âm thanh";
 $("payAudio").setAttribute("aria-label",$("payAudio").title);
 $("payAudio").innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="${prefs.sound?"M16 8q4 4 0 8 M19 5q7 7 0 14":"M16 9l6 6m0-6-6 6"}" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`;
 W.fill($("payAside"));hud(world?.scene());
}
function home(){
 $("pay").innerHTML=`<header class="gheader"><div class="gwrap gbar">
 ${btn(icon("ball")+"<b>Pay<span>AI</span></b>","home","logo",'aria-label="PayAI • Trang chủ"')}
 <nav>${[["map","Bản đồ","atlas"],["book","Nhiệm vụ","plan"],["fight","Đấu luyện","arena"],["bag","Đội hình","team"]].map(([ic,text,c])=>btn(icon(ic)+text,c,c==="home"?"selected":"")).join("")}</nav>
 <div class="optbar">${btn("","audio","mini",'id="payAudio"')}${btn('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2.8"/></svg>',"options","mini",'title="Cài đặt và sao lưu" aria-label="Cài đặt và sao lưu"')}</div></div></header>
 <main class="gwrap gamegrid"><div class="overworld"><div class="mapframe frame">
 <div class="place"><canvas id="village" tabindex="0" aria-label="Bản đồ PayAI. Dùng phím mũi tên hoặc WASD để di chuyển và E để tương tác."></canvas><span id="where"></span><button type="button" id="beacon" data-cmd="advance" aria-label="Theo hướng chỉ đường">!</button><div id="mapStatus" role="status"></div></div>
 <div id="missionBar"></div><div class="keys"><span><kbd>W A S D</kbd> Di chuyển</span><span class="sprint"><kbd>Shift</kbd> Chạy</span><span><kbd>E</kbd> Tương tác</span>${btn("Xe đạp","ride","cycle",'id="cycle" hidden title="Xe đạp (V)"')}${btn(icon("grass")+"Vào cỏ đấu quái","grass","quick",'id="quick"')}${btn('<svg viewBox="0 0 24 24"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" stroke="currentColor" fill="none" stroke-width="2.5"/></svg>',"expand","expand",'title="Phóng to bản đồ" aria-label="Phóng to bản đồ"')}</div></div>
 <div class="mobilepad"><div class="cross">${["left","up","down","right"].map((dir,i)=>btn(["◀","▲","▼","▶"][i],"dir:"+dir,"",`aria-label="${["Trái","Lên","Xuống","Phải"][i]}" data-dir="${dir}"`)).join("")}</div>${btn("Chạy","sprint","dash",`aria-pressed="${!!prefs.sprint}"`)}<div class="ab">${btn("<b>B</b>Bản đồ","atlas")}${btn("<b>A</b>Tương tác","interact")}</div></div>
 </div><aside id="payAside" hidden><section class="frame profile" id="payProfile"></section><section class="frame mission" id="payMission"></section><section class="frame awards" id="payBadges"></section></aside></main>
 <footer class="gwrap"><div id="steps"></div>${btn("Hồ sơ","profile")}${btn("Hành trình","story")}${btn("Sổ minh chứng","journal")}${btn("Hướng dẫn","guide")}${btn("Lịch NVIDIA ↗","nv")}</footer>`;
 W.fill($("pay"));
}


const mentors=["Kỹ sư Java","Kế toán trưởng","Nhà nghiên cứu AI","Kỹ sư triển khai","Kỹ sư hiệu năng","Trưởng nhóm"];

function lab(epochs=0,k=20){
 const r=PayCourse.coach(epochs,k);
 const line=(title,n)=>`<div class="spread"><b>${title}</b><small>${n} / ${r.positives} · ${Math.round(n/r.positives*100)}%</small></div>${track(100*n/r.positives)}`;
 const loss=r.losses.at(-1).toFixed(3);
 panel("Phòng AI · Bàn thực nghiệm",`
 <div class="speech">${icon("mon137","computing")}<div><b>Porygon · Mô hình cảnh báo</b><p>Chỉ được kiểm tra ${k} giao dịch mỗi ngày. Dùng số tiền và số lần chuyển trong giờ trước có tìm được nhiều trường hợp hơn chỉ nhìn số tiền?</p></div></div>
 <div class="qbox lab"><div class="spread"><b>Vòng ${epochs}/80</b><span>Loss ${loss}</span></div>
 ${track(epochs*1.25)}
 <div class="rowbtn">${btn(epochs>=80?"Huấn luyện lại":"Huấn luyện 10 vòng","train:"+(epochs>=80?0:epochs+10)+"-"+k,"sub")}${btn("Chạy đủ 80 vòng","train:80-"+k,"sub")}</div>
 <p><b>Số cảnh báo mỗi ngày</b></p>
 <div class="rowbtn">${[5,10,20,40].map(b=>btn(String(b),"train:"+epochs+"-"+b,"sub",`aria-pressed="${b===k}"`)).join("")}</div>
 <p><b>Tỷ lệ phát hiện trên hai ngày tiếp theo</b></p>
 ${line("Theo số tiền",r.rule)}
 ${epochs?line("Hồi quy logistic",r.hits):"<p>Chọn Huấn luyện để đối chiếu.</p>"}
 ${epochs?`<p>Trong ${2*k} cảnh báo, mô hình tìm được ${r.hits} ca đúng và bỏ sót ${r.positives-r.hits} ca. Độ chính xác trong số cảnh báo là ${(r.hits*50/k).toFixed(1)}%.</p>`:""}
 </div>
 <details class="week"><summary>Dữ liệu, cách tính và giới hạn</summary><p>1.920 giao dịch giả lập, cách nhau 6 phút. Tập huấn luyện gồm 6 ngày đầu. Hai ngày sau dùng để so sánh, mỗi ngày xếp hạng riêng. Kết quả cộng trên cả hai ngày. Không dùng dữ liệu thật.</p><p>Hồi quy logistic chạy ngay trên CPU bằng JavaScript. Trọng số hiện tại gồm hệ số chặn, số tiền chuẩn hóa và tần suất chuẩn hóa.</p><pre>${r.weights.map(v=>v.toFixed(4)).join("  ")}</pre><p>Loss là sai số cross-entropy trung bình trên tập huấn luyện. Hãy thử đổi K khi giữ nguyên trọng số. Bài minh họa không cộng XP.</p></details>
 <div class="rowbtn">${btn("Bài chương 8","week:8","sub")}${btn("Về phòng","room:2","sub")}</div>`,"training");
}


function inside(i){
 const s=sites[i];
 const meet=()=>{
  const job=tasks.find(t=>t.site===i&&!isDone(t.id)&&past(t.id).started)||tasks.find(t=>t.site===i&&!isDone(t.id));
  const quote=[
   "Hoàng, dịch vụ chuyển tiền chỉ được nhận lệnh của đúng chủ tài khoản. Cho mình xem cách bạn kiểm tra nhé.",
   "Nếu khách bấm chuyển tiền hai lần vì mạng yếu, sổ cái của mình sẽ ghi mấy lần?",
   "Bạn có thể phát hiện giao dịch đáng ngờ trước khi biết chuyện gì xảy ra ngày mai không?",
   "Mình có một mô hình chạy bằng Python. Hãy kiểm tra xem Java có cho ra cùng điểm không.",
   "Khách hàng phàn nàn hệ thống chậm. Bạn sẽ đo chỗ nào trước khi sửa?",
   "Đến lúc bảo vệ dự án rồi. Mở bản chạy thử và dùng kết quả đo để giải thích các quyết định của bạn."
  ][i];
  panel(s.name,`<div class="speech">${icon("house"+i)}<div><b>${mentors[i]}</b><p>${job?quote:s.exam}</p></div></div>
    ${job?act((past(job.id).started?"Tiếp tục · ":"Chương "+two(job.n)+" · ")+job.name,"task:"+job.id):""}
    <div class="rowbtn">${btn("Xem 12 nhiệm vụ","meet:"+i,"sub")}${btn("Về phòng","room:"+i,"sub")}</div>`,"talking");
  sound("menu-1");
 };
 panel(s.name,`<div class="indoor"><div class="roomview"><canvas id="floor" aria-label="Đi trong phòng bằng các phím mũi tên hoặc chạm người hướng dẫn"></canvas><span class="marker">!</span></div></div>
 <div class="roomfoot"><div class="spread"><b>${mentors[i]}</b><small>${doneIn(i)}/12 bài</small></div>
 <p>${s.goal}</p><div class="rowbtn">${btn("Nói chuyện · Z","talk","sub")}${i===2?btn(icon("mon137")+" Huấn luyện AI","lab","sub"):""}${btn("Nhiệm vụ","meet:"+i,"sub")}${btn("Ra ngoài","close","backlink")}</div>
 <div class="walkpad">${["left","up","down","right"].map((d,n)=>btn(["◀","▲","▼","▶"][n],"walk:"+d,"sub")).join("")}</div></div>`,"visit");
 room=W.classroom($("floor"),i,meet,()=>dlg.close(),reduced);
 const m=dlg.querySelector(".marker");
 m.style.left=(room.mx+.5)*16/room.w*100+"%";m.style.top=(room.my-.65)*16/room.h*100+"%";
 dlg.querySelector('[data-cmd="talk"]').focus({preventScroll:true});
}
function site(i,week){
 const s=sites[i],dates=calendar(),list=weeks.filter(w=>w.site===i),first=list.find(w=>count(w.rows)<4)||list[0];
 const a=activeTask(),selected=week||first.n;
 const row=t=>btn(`<i>${isDone(t.id)?"✓":t.i+1}</i><span>${t.name}<small>${isDone(t.id)?"Hoàn thành":past(t.id).started?"Đã nhận":a===t?"Tiếp theo":"3 giờ"} · ${fmt(dates[t.id])}</small></span>›`,"task:"+t.id,"taskline "+(isDone(t.id)?"finished":a===t?"highlight":""));
 panel(`${icon("house"+i)} ${s.name}`,`
 <div class="room"><div class="interior">${icon(["pc","gym","lab","store","power","garden"][i])}${i===2?icon("assistant","atDesk")+icon("guide","prof"):""}</div><div><div class="kicker">Chặng ${two(i+1)} · ${doneIn(i)}/12</div><h3>${s.title}</h3><p>${s.goal}</p></div></div>
 ${i===2?btn(icon("mon137")+" Thử huấn luyện AI","lab","sub"):""}
 ${a?.site===i&&a.n===selected?btn((past(a.id).started?"Tiếp tục · ":"Nhiệm vụ · ")+a.name+" ›","task:"+a.id,"go"):""}
 ${doneIn(i)===12?act(wonBadge(i)?"Đấu lại với Minh":"Đấu lấy huy hiệu","exam:"+i):""}
 ${list.map(w=>`<details class="week" ${w.n===selected?"open":""}><summary>Chương ${two(w.n)} · ${w.title} <small>${count(w.rows)}/4</small></summary>
 <p>${w.out}</p>${w.rows.map(row).join("")}</details>`).join("")}
 <div class="qbox"><b>Minh · ${rivals[i][0]}</b><p>${rivals[i][wonBadge(i)?2:1]}</p>${doneIn(i)===12?"":"<small>Hoàn thành 12 bài để mở trận phản biện.</small>"}</div>
 <div class="qbox"><b>Nghiệm thu chặng ${i+1}</b><p>${s.exam}</p>${btn("Đấu luyện","battle:"+i,"sub")}</div>
 <details class="week"><summary>Ôn nền tảng từ Java/NAB</summary><p>Giữ minh chứng cũ. Chỉ ôn khi gặp vướng mắc.</p>${s.legacy.filter(id=>itemFor(id)).map(id=>`<div class="old">${isDone(id)?"✓":"○"} ${esc(itemFor(id).text)} ${isDone(id)&&past(id).url?`<p>${esc(past(id).url)}</p>`:""}</div>`).join("")}</details>`);
}
function plan(){
 const dates=calendar(),next=left(),last=tasks.filter(t=>!isDone(t.id)).at(-1);
 const row=w=>btn(`<i>${two(w.n)}</i><span>${w.title}<small>${fmt(dates[w.rows[0].id])} – ${fmt(dates[w.rows[3].id])} · ${count(w.rows)}/4</small></span>›`,"week:"+w.n,"taskline"+(next?.n===w.n?" highlight":""));
 panel("Lộ trình PayAI",`<div class="qbox"><div class="kicker">Payment Core → ML → AI Systems</div><h3>10 tuần · 72 nhiệm vụ · 270 giờ</h3>
 <p>28/12/2026 – 07/03/2027 · Nghỉ 01/01 và 04–10/02. Hai buổi dự án vào T2, T4, T5 và T7. T3 và T6 chỉ ôn nhẹ. Ngày thực tế bên cạnh tên bài tự dời khi nghỉ hoặc trễ.</p>
 <b>${next?`Buổi tiếp theo ${fmt(dates[next.id])} · Dự kiến xong ${dates[last.id].split("-").reverse().join("/")}`:"Đã hoàn thành toàn bộ nhiệm vụ"}</b>
 ${next&&dates[last.id]>PayCourse.schedule.end?"<p>Lịch cuộn đã vượt 10 tuần. Giữ đủ các buổi còn lại và dời ngày hoàn tất.</p>":""}</div>
 ${W.lightLinks(idate(),next)}
 ${W.scheduleHTML(idate(),t=>isDone(t.id),(t,ok)=>btn(`<i>${ok?"✓":"›"}</i><span>C${t.n}.${t.i+1} · ${t.name}<small>${ok?"Đã xong":"Dự kiến"} · ${fmt(dates[t.id])} · 3 giờ</small></span>`,"task:"+t.id,"taskline"+(next===t?" highlight":"")))}
 <h3>Tra cứu theo chương</h3>
 ${sites.map((s,i)=>`<section class="planrow"><div class="spread"><b>${i+1}. ${s.title}</b><small>${doneIn(i)}/12</small></div>${weeks.filter(w=>w.site===i).map(row).join("")}</section>`).join("")}
 <div class="rowbtn">${btn("Chiến lược 80/20","guide","sub")}${btn("Sổ minh chứng","journal","sub")}</div>`);
}
const drafts={};
function task(t){
 focusTaskId=t.id;
 const w=weeks[t.n-1],p=past(t.id),done=isDone(t.id),a=activeTask();
 const {phase,next}=studyFocus(),preview=!done&&phase&&t.n>phase.last;
 panel(`Chương ${two(t.n)} · Buổi ${t.i+1}/4`,`
 ${hasMap?btn("‹ "+sites[t.site].name,"week:"+t.n,"backlink"):btn("‹ Lịch 10 tuần","close","backlink")}
 <h3>${t.name}</h3>
 <div class="kicker">Tuần ${PayCourse.schedule.byId[t.id].week} · ${fmt(calendar()[t.id])} · 2 × 90 phút · 100 XP</div>
 ${!done&&a!==t?`<p class="warn">Đang ưu tiên ${esc(a.name)}. ${preview?"Xem trước · Hoàn thành "+phase.title+" trước khi chuyển giai đoạn.":"Bạn có thể xem trước hoặc chọn nhận bài này."}</p>`:""}
 ${W.studyCard(t)}
 <div class="qbox"><b>01 &nbsp; Thực hành · 90 phút</b><p>${t.build}</p>
 <b>02 &nbsp; Kiểm chứng · 90 phút</b><p>${t.verify}</p></div>
 <details class="week"><summary>Tài liệu gốc và mục tiêu chương</summary><p>${w.out}</p>${w.refs.map(ref).join("")}<p><b>DSA C++17 · ${w.topic}</b> · 45 phút</p>${w.drills.map(([name,url],j)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${j?"Dự phòng":"Bài chính"} · ${name} ↗</a>`).join("")}<p><b>Biến thể · 45 phút</b> ${w.transfer}</p><p>Tự dự đoán, viết test, sửa và giải thích chi phí. Thử trước khi hỏi AI.</p>${w.gate?`<p><b>Nghiệm thu</b> ${w.gate}</p>`:""}<p><b>Tiếng Anh · 3 × 30 phút</b></p><p lang="en">${w.english}</p><p>Hỏi rõ yêu cầu, viết PR dưới 120 từ, demo 90 giây và trả lời câu hỏi mới bằng một test hoặc số đo.</p></details>
 ${t.n===1&&t.i===0?`<details class="week"><summary>Bắt đầu trên Windows</summary><p>Tải khung Maven từ <a href="https://start.spring.io/" target="_blank" rel="noopener">Spring Initializr ↗</a> với Java 21, Spring Web và Validation. Sau khi giải nén, mở PowerShell tại thư mục có pom.xml.</p><pre>java -version\n.\\mvnw.cmd test\n.\\mvnw.cmd spring-boot:run</pre><p>Sau khi viết controller, mở cửa sổ thứ hai và chạy</p><pre>Invoke-RestMethod http://localhost:8080/api/status</pre></details>`:""}
 ${done?`<div class="qbox"><b>✓ Đã ghi nhận · ${esc(p.at||"")}</b><p>${esc(p.reason||p.url||"")}</p>${p.url&&/^https?:\/\//i.test(p.url)?`<a href="${esc(p.url)}" rel="noopener noreferrer" target="_blank">Mở minh chứng ↗</a>`:""}</div>
 ${hasMap&&doneIn(t.site)===12&&!wonBadge(t.site)?act("Đấu lấy huy hiệu","exam:"+t.site):""}<div class="rowbtn">${btn("Mở lại bài","undo:"+t.id,"sub")}${left()?btn("Bài tiếp theo ›","task:"+left().id,"sub"):btn(hasMap?"Xem hồ sơ":"Về lịch",hasMap?"journal":"close","sub")}</div>`:
 preview?act("Về C"+next.n+"."+(next.i+1)+" · "+next.name,"task:"+next.id):!p.started?act("Nhận nhiệm vụ","accept:"+t.id):`<form id="proofPay">
 <label>Kết quả tự kiểm hoặc link commit / PR<textarea maxlength="2400" required placeholder="Ghi lệnh đã chạy, kết quả mong đợi và kết quả thực tế…" id="payProof">${esc(drafts[t.id]??p.reason??p.url??"")}</textarea></label>
 <label class="confirm"><input type="checkbox" required> Tôi đã tự kiểm tra các tiêu chí ở bước 02.</label>
 <button class="go" type="submit">Hoàn thành +100 XP <span>▶</span></button></form>`}`);
}


function journal(){
 const log=tasks.filter(t=>isDone(t.id)),weak=PayQuestions.filter(q=>past(q.id).wrong);
 panel("Sổ minh chứng",`<div class="qbox"><b>${log.length}/72 nhiệm vụ · ${count(PayQuestions)}/54 câu đúng · ${points()} XP</b>
 <p>Minh chứng do người học tự ghi. Hãy kiểm tra lại trên mã nguồn.</p>
 <div class="rowbtn">${btn("Xuất hồ sơ .md","report","sub")}${btn("Sao lưu .json","backup","sub")}</div></div>
 ${weak.length?`<div class="qbox"><b>${weak.length} câu cần ôn</b><p>${esc(weak[0].q)}</p>${btn("Ôn lại lỗi","battle:review","sub")}</div>`:""}
 ${log.length?log.slice().reverse().map(t=>btn(`<i>✓</i><span>${t.name}<small>${esc(past(t.id).at)} · Chương ${two(t.n)}</small></span>›`,"task:"+t.id,"taskline finished")).join(""):`<p>Sổ sẽ lưu kết quả thực hành đầu tiên ở đây.</p>${act("Xem bài đầu tiên","task:"+tasks[0].id)}`}`);
}
function report(){
 const content=["# PayAI · Nhật ký thực hành",idate(),`${count(tasks)}/72 nhiệm vụ · ${count(PayQuestions)}/54 câu đã đúng · ${points()} XP`,
 "Minh chứng do người học tự ghi. Chỉ chia sẻ sau khi đã kiểm tra thông tin riêng tư.",
 ...tasks.filter(t=>isDone(t.id)).map(t=>`## Chương ${t.n} · ${t.name}\n\n${past(t.id).at}\n\n${t.verify}\n\n${past(t.id).reason||past(t.id).url}`)].join("\n\n");
 const url=URL.createObjectURL(new Blob([content],{type:"text/markdown;charset=utf-8"})),a=document.createElement("a");
 a.href=url;a.download="PayAI-"+idate()+".md";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function guide(){
 panel("Cách chơi và học",`<div class="qbox"><b>Đi đến nơi học</b><p>Bắt đầu ở phòng ngủ. Đi xuống cầu thang, bước lên thảm đỏ rồi tìm giáo sư An ở phía đông bắc. Chọn một Pokémon và nhận bài đầu tiên. Phím B mở bản đồ toàn vùng. Sau nhiệm vụ đầu tiên, nhấn V hoặc chọn Xe đạp để đi nhanh hơn ngoài trời. Đứng sát biển chỉ đường rồi nhấn E để đọc. Chạm tên điểm đến khi đang ngoài trời để Red tự đi. Dùng WASD, phím mũi tên hoặc chạm đường để di chuyển. Giữ Shift hoặc X để chạy. Vào cửa, đến gần người hướng dẫn và nhấn E hoặc Z để nói chuyện. Phím M mở cài đặt, H mở hướng dẫn, X để quay lại. Sau khi chốt Payment Core ở chương 6, vào Phòng AI để thử điều chỉnh ngân sách cảnh báo. Chọn chương, nhận nhiệm vụ và lưu kết quả sau khi tự kiểm.</p>
 <b>Bước vào cỏ để đấu</b><p>Khi đi trong cỏ, mỗi bước có thể gặp Pokémon. Chọn Trả lời rồi bấm 1–4 hoặc dùng mũi tên và Z. Bạn khởi đầu với 2 HP, đối thủ có 3. Cấp 16 và 32 cho bạn thêm 1 HP mỗi mốc. Giảm còn 1 HP để ném bóng hoặc trả lời thêm để hạ đối thủ. Mỗi trận thường được dùng một bình hồi 1 HP và đổi bạn một lần. Rút lui để dừng trận.</p>
 <b>Thử thách của Minh</b><p>Hoàn thành 12 bài thực hành tại một địa điểm, sau đó trả lời đúng cả 3 câu của Minh để nhận huy hiệu. Trận này không dùng vật phẩm. Hãy mở Hành trình để xem cốt truyện và bảng vàng. Mở Đội hình để xem EXP, cấp tiến hóa và Pokédex. Mỗi lần thắng hoặc thu phục, Pokémon đang chiến đấu nhận thêm 15 EXP. Trong Pokédex, chọn tên một loài để xem cách tìm và số huy hiệu cần có. Mở Hồ sơ để xem huy hiệu và XP học tập.</p></div>
 <h3>Học theo quy tắc 80/20</h3><p>10 tuần, 270 giờ. Mỗi chương có bốn bài 180 phút, một bài DSA và một biến thể 45 phút mỗi bài, ba buổi tiếng Anh 30 phút. Học hai bài vào T2, T4, T5 và T7. T3 và T6 ôn C++17 và tiếng Anh. Xem ngày ôn ở Lộ trình.</p>
 <p>Giữ một ứng dụng Spring Boot, một PostgreSQL, một worker và một mô hình CPU. Chỉ thêm Kafka, Kubernetes, GPU hoặc cloud sau khi đo được nhu cầu. Chạy local với tiền và dữ liệu giả lập.</p>
 <h3>Chuẩn bị OJT</h3><p>Ưu tiên giao dịch đúng khi có lỗi, huấn luyện không rò rỉ, suy luận có đối chứng và phát hành có thể phục hồi. Ghi lại một quyết định bị bác bỏ ở mỗi chặng.</p>
 <p>Đề xuất cho AiTA là chọn mẫu cảnh báo cần gán nhãn khi ngân sách có hạn. Hướng lab thứ hai cần xác nhận với giảng viên về CPU/GPU và đề tài. Dùng N-Body để đối chiếu kỹ năng profiling. Chưa có cam kết nhận đề tài.</p>
 <p>Đối chiếu yêu cầu NVIDIA về PyTorch và profiling ở giai đoạn cuối. Dự án này chưa bao phủ đầy đủ attention, CUDA hay mô hình sinh.</p>
 ${["lab","nv","paper","review"].map(ref).join("")}
 <details class="week"><summary>Danh mục nguồn kỹ thuật</summary>${Object.keys(refs).map(ref).join("")}</details>
 <p>Hình ảnh lấy từ các PNG FireRed / LeafGreen bạn cung cấp. <a href="https://github.com/pret/pokefirered" target="_blank" rel="noopener noreferrer">Tham khảo cơ chế và diễn tiến câu chuyện ↗</a> Bảng hiệu ứng đòn đánh do wormintheworks trích xuất. Hiệu ứng âm thanh từ Ninja Adventure, CC0. Bản học cá nhân trên máy.</p>`);
}

// The collection records every stage a leveled partner has reached.
function collection(){
 const set=new Set(owned());
 for(const n of owned())for(const [min,id] of W.lineages[n]||[])if(lvl(n)>=min)set.add(id);
 return set;
}
function canKeep(n){return !collection().has(n);}
const wildLevel=n=>Math.min(100,Math.max(3,(W.sourceRegion(n)+1)*4+Math.floor(n%4)));
const reserveHP=n=>2+Number(lvl(n)>=16)+Number(lvl(n)>=32);
function rehearse(n,amount){
 const key="pay-training-"+n,bank=past(key);
 const add=Math.max(0,Math.min(amount,5700-expFor(n)));
 proof(key,{exp:(Number(bank.exp)||0)+add,trainer:n,at:idate(),wins:(Number(bank.wins)||0)+1});
 return add;
}
function expLabel(n){
 const target=evolution(n);
 return lvl(n)===100?"Cấp tối đa":`${60-expFor(n)%60} EXP đến cấp ${lvl(n)+1}${target?" · "+W.species[target[1]]+" ở cấp "+target[0]:""}`;
}
function team(){
 if(!starter()){announce("Hãy đến gặp giáo sư An để chọn Pokémon đầu tiên.");return;}
 const set=owned(),lead=companion(),all=collection();
 panel("Đội hình",`<div class="leadcard">${icon("mon"+form(lead))}<div>
 <div class="kicker">Đang đi cùng Hoàng</div><h3>${member(lead)} · Lv. ${lvl(lead)}</h3>
 <div class="spread"><b>${reserveHP(lead)} HP</b><b>${expFor(lead)} EXP</b></div>${track(lvl(lead)===100?100:(expFor(lead)%60)/.6)}
 <small>${expLabel(lead)}</small></div></div>
 <div class="spread"><b>${set.length} bạn đồng hành</b>${btn(icon("dex")+" Pokédex · "+all.size+"/151","dex","sub")}</div>
 <div class="team">${set.map(n=>btn(`${icon("mon"+form(n))}${stamp(n)}${track(lvl(n)===100?100:(expFor(n)%60)/.6)}<small>${evolution(n)?"Tiến hóa ở cấp "+evolution(n)[0]:"Dạng cuối"}</small>${prefs.partner===n?"✓":""}`,"partner:"+n,prefs.partner===n?"chosen":"",`aria-pressed="${prefs.partner===n}"`)).join("")}</div>
 <details class="week"><summary>EXP, cấp độ và tiến hóa</summary><p>Hoàn thành bài +90 EXP. Đúng câu mới +20 EXP. Nhặt kẹo +30 EXP. Mỗi lần thắng hoặc thu phục thành công +15 EXP cho bạn đang chiến đấu, kể cả khi ôn lại.</p><p>Mỗi 60 EXP tăng một cấp. Cấp 16 và 32 mỗi mốc thêm 1 HP từ trận tiếp theo. Trong PayAI, tiến hóa diễn ra tự động theo cấp. Các nhánh hiếm có thể gặp riêng trong cỏ. Mọi bạn đồng hành đều bắt đầu ở cấp 5 khi gia nhập.</p></details>
 ${btn("Sổ minh chứng","journal","sub")} ${btn("Đấu luyện","arena","sub")}`);
}
let dexRegion=-1,dexPage=0,dexFilter="all",dexQuery="";
function dex(){
 const caught=collection(),numbers=Object.keys(W.species).map(Number);
 const seen=n=>caught.has(n)||!!past("pay-seen-"+n).at;
 const tabs=["Tất cả","Java","Ngân hàng","AI","ONNX","Hiệu năng","Học viện"];
 const filters=[["all","Tất cả"],["owned","Đã có"],["seen","Đã gặp"],["new","Chưa có"]];
 panel("Pokédex · Sổ khám phá",`
 <div class="spread"><b>${caught.size}/151 đã có</b><small>${numbers.filter(seen).length} loài từng gặp</small></div>${track(100*caught.size/151)}
 <div class="dexbar"><input id="lookup" type="search" autocomplete="off" aria-label="Tìm Pokémon" placeholder="Tên hoặc số thứ tự…" value="${esc(dexQuery)}">
 <select aria-label="Lọc theo nơi gặp" id="dexRegion">${tabs.map((t,i)=>`<option value="${i-1}" ${dexRegion===i-1?"selected":""}>${t}</option>`).join("")}</select></div>
 <div class="dexfilters">${filters.map(([name,label])=>btn(label,"filter:"+name,"",`aria-pressed="${dexFilter===name}"`)).join("")}</div><div id="dexGrid"></div>
 ${btn("‹ Đội hình","team","backlink")}`,"fieldguide");
 const display=()=>{
   const list=numbers.filter(n=>(dexRegion===-1||W.sourceRegion(n)===dexRegion)&&
     (dexFilter==="all"||(dexFilter==="seen"?seen(n):dexFilter==="owned"?caught.has(n):!caught.has(n)))&&
     (`${String(n).padStart(3,"0")} ${W.species[n]}`).toLowerCase().includes(dexQuery.toLowerCase().trim().replace(/^#/,"")));
   const pages=Math.max(1,Math.ceil(list.length/12));dexPage=Math.max(0,Math.min(pages-1,dexPage));
   $("dexGrid").innerHTML=`<div class="dexgrid">${list.slice(12*dexPage,12*dexPage+12).map(n=>btn(`<small>#${String(n).padStart(3,"0")} ${caught.has(n)?"✓":seen(n)?"◉":""}</small>${icon("mon"+n)}<b>${W.species[n]}</b>`,"species:"+n,caught.has(n)?"have":seen(n)?"met":"unknown")).join("")}</div>
    ${list.length?`<div class="spread">${btn("‹ Trước","dexpage:-1","sub",dexPage?"":"disabled")}<b>${dexPage+1} / ${pages}</b>${btn("Sau ›","dexpage:1","sub",dexPage===pages-1?"disabled":"")}</div>`:"<p>Chưa tìm thấy. Thử tên khác hoặc chọn tất cả các vùng.</p>"}`;
   W.fill($("dexGrid"));
 };
 $("lookup").oninput=e=>{dexQuery=e.target.value;dexPage=0;display();};
 $("dexRegion").onchange=e=>{dexRegion=Number(e.target.value);dexPage=0;display();};
 display();
}
function entry(n){
 const all=collection(),region=W.sourceRegion(n),base=W.rootFor(n),seen=past("pay-seen-"+n).at;
 const family=[{id:base,min:5},...(W.lineages[base]||[]).map(([min,id])=>({min,id}))];
 const inGrass=W.wild[region].includes(n),needs=W.unlockAt[inGrass?n:base]||0;
 const lineage=family.find(f=>f.id===n);
 const field=sites[region].name;
 const grassAt=W.wild.findIndex(pool=>pool.includes(n));
 const how=[n!==base?`Đưa ${W.species[base]} lên cấp ${lineage.min} để tiến hóa.`:"",grassAt>=0?`Có thể gặp ${W.species[n]} trong cỏ gần ${sites[grassAt].name}.`:`Tìm ${W.species[base]} gần ${field}.`].filter(Boolean).join(" ");
 panel(`#${String(n).padStart(3,"0")} · ${W.species[n]}`,`
 <div class="leadcard">${icon("mon"+n)}<div><b>${all.has(n)?"Đã có trong bộ sưu tập":seen?"Đã gặp ngày "+fmt(seen):"Chưa gặp"}</b><p>${how}</p>
 ${needs&&badgeCount()<needs?`<b>Cần ${needs} huy hiệu để gặp ${W.species[inGrass?n:base]} trong cỏ.</b>`:""}</div></div>
 ${family.length>1?`<h3>Tiến hóa trong PayAI</h3><div class="lineage">${family.map(f=>`<div>${icon("mon"+f.id)}<b>${W.species[f.id]}</b><small>Cấp ${f.min}</small></div>`).join("")}</div>`:""}
 <div class="rowbtn">${btn("‹ Pokédex","dex","sub")}${btn("Luyện tại "+field,"battle:"+region,"sub")}${grassAt>=0&&grassAt!==region?btn("Luyện tại "+sites[grassAt].name,"battle:"+grassAt,"sub"):""}</div>`);
}


// The game shares v2 learning records. Travel preferences are optional and
// travel only in a deliberately exported JSON backup, not in cloud activity.
function travelBackup(){
 if(!ready||!world)return null;
 return {schema:1,location:world.checkpoint(),partner:companion(),bike:riding()};
}
function restoreTravel(saved){
 if(!ready||!world||!saved||saved.schema!==1)return;
 const pos=saved.location;
 if(!pos||!["bed","hall","prof","field"].includes(pos.scene)||![pos.x,pos.y].every(Number.isInteger)||!W.walkable(pos.scene,pos.x,pos.y))return;
 prefs.partner=owned().includes(saved.partner)?saved.partner:starter();
 prefs.bike=Boolean(saved.bike&&canRide());
 world.restore(pos);savePrefs();refresh();
}
function backup(){
 downloadJSON({app:"hoang-backend-tracker",version:2,exportedAt:new Date().toISOString(),data,payai:travelBackup()},"tien-do-PayAI-"+idate()+".json");
 announce("Đã xuất tiến độ và vị trí hiện tại");
}


function options(){
 panel("Cài đặt và dữ liệu",`<div class="qbox"><b>${storageOK?"Tự lưu trên trình duyệt này":"Trình duyệt đang chặn lưu trữ"}</b>
 <p>PayAI dùng chung kho tiến độ Java/NAB và NVIDIA. Bản sao JSON xuất từ đây có cả vị trí, đội hình và EXP. Nhập bản v2 để gộp tiến độ khi chuyển máy hoặc đổi địa chỉ mở game.</p>
 <div class="rowbtn">${btn("Xuất JSON","backup","sub")}${btn("Nhập JSON","restore","sub")}${btn("Thiết bị","devices","sub")}</div></div>
 <div class="rowbtn">${btn((prefs.sound?"Tắt":"Bật")+" âm thanh","audio","sub")}${btn(prefs.calm?"Bật chuyển động":"Giảm chuyển động","calm","sub")}</div>
 <p>Thanh XP tăng 100 điểm mỗi bài và 10 điểm mỗi câu đúng mới. Cứ 400 XP tăng một cấp. Mở lại bài sẽ trừ điểm tương ứng cho tới khi hoàn thành lại.</p>
 ${btn("Lịch và bài luyện NVIDIA ↗","nv","sub")} ${btn("Hướng dẫn","guide","sub")}`);
}
function arena(){
 const weak=PayQuestions.filter(q=>past(q.id).wrong);
 panel("Đấu luyện",`<div class="room">${icon("garden")}<div><b>${count(PayQuestions)} / ${PayQuestions.length} câu từng trả lời đúng</b><p>Hai đáp án đúng để bắt, ba để hạ đối thủ. Mỗi câu mới +10 XP. Ưu tiên câu sai, sau đó đến các câu cần ôn sau 1, 3 và 7 ngày.</p></div></div>
 ${weak.length?btn("Ôn lại "+weak.length+" câu sai","battle:review","sub"):""}
 ${sites.map((s,i)=>btn(`<i>${i+1}</i><span>${s.name}<small>${count(PayQuestions.filter(q=>q.site===i))} / 9 câu · ${s.title}</small></span>${icon("mon"+W.wild[i][0],"wild")}`,"battle:"+i,"taskline")).join("")}`);
}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

const rivals=[
 ["Một lệnh chuyển tiền lạ","Minh gửi một yêu cầu bằng tài khoản của người khác. Máy chủ có nhận ra sai chủ lệnh không?","Máy chủ đã chặn yêu cầu sai chủ. Nhưng Minh vừa bấm gửi hai lần khi mạng chập chờn."],
 ["Hai lần ghi nợ","Hóa đơn chỉ có một, nhật ký lại ghi hai yêu cầu. Hãy cứu sổ cái trước giờ đối soát.","Sổ cái đã cân. Giờ có hàng nghìn giao dịch cần kiểm tra, mỗi ngày chỉ đủ người xem 20 cảnh báo."],
 ["Điểm số hoàn hảo","Mô hình của Minh có điểm cao bất thường. Liệu nó có vô tình nhìn thấy dữ liệu ngày mai?","Bạn đã tách lại dữ liệu. Minh thử đem kết quả sang Java và phát hiện hai điểm rủi ro khác nhau."],
 ["Hai phiên bản của sự thật","Cùng một giao dịch, Python và Java đưa ra kết quả khác nhau. Chỉ có một lần phát hành thử.","Kết quả đã khớp. Bài chạy tải tiếp theo cho thấy vài giao dịch phải đợi quá lâu."],
 ["Phút cao điểm","Minh đề nghị mua thêm máy. Hãy tìm điểm nghẽn và chứng minh thay đổi nào đáng tiền.","Đã có số đo. Còn một thử thách cuối trước buổi bàn giao cho nhóm mới."],
 ["Buổi bàn giao","Minh tắt tiến trình chấm điểm giữa buổi demo. Bạn có khôi phục được dữ liệu và giải thích ảnh hưởng không?","Nhóm mới đã nhận bản chạy thử. Sáu lần phản biện của Minh trở thành sáu bài học trong hồ sơ PayAI."]
];
const wonBadge=i=>doneIn(i)===12&&isDone("pay-exam-"+i);
const badgeCount=()=>sites.filter(s=>wonBadge(s.i)).length;
function story(){
 const n=badgeCount(),i=sites.findIndex(s=>!wonBadge(s.i));
 panel(n===6?"Bảng vàng PayAI":"Hành trình PayAI",`
 <div class="speech">${icon("trainer")}<div><b>${n===6?"Hoàng · Hoàn thành 6 chặng":"Hoàng và dự án chuyển tiền"}</b><p>${n===6?rivals[5][2]:"Ngày đầu thực tập, bạn nhận một hệ thống chuyển tiền chưa qua kiểm thử. Minh, đồng đội phụ trách kiểm thử, sẽ cố tìm lỗi trước mỗi lần bàn giao."}</p></div></div>
 <p>${count(tasks)}/72 bài · ${n}/6 huy hiệu · ${points()} XP · ${owned().length} bạn đồng hành</p>
 ${n===6?act("Xuất hồ sơ thực hành","report"):btn("Chọn bạn đồng hành","team","sub")}
 ${sites.map(s=>`<section class="chapter"><div class="spread"><b>${icon("badge"+s.i,wonBadge(s.i)?"":"dim")} ${s.i+1}. ${rivals[s.i][0]}</b><small>${doneIn(s.i)}/12</small></div>
 ${s.i===i||doneIn(s.i)||wonBadge(s.i)?`<p>${rivals[s.i][wonBadge(s.i)?2:1]}</p>`:""}
 ${btn(s.name,"site:"+s.i,"backlink")}
 ${doneIn(s.i)===12?btn(wonBadge(s.i)?"Đấu lại với Minh":"Thử thách của Minh","exam:"+s.i,"sub"):""}</section>`).join("")}`);
}
function startBattle(area){
 if(!starter()){announce("Cần nhận Pokémon từ giáo sư An trước.");return;}
 const review=area==="review",exam=String(area).startsWith("exam-"),i=review?current():Number(exam?area.slice(5):area),pool=W.accessible(i,badgeCount());
 if(exam&&doneIn(i)!==12){site(i);return;}
 const found=collection(),foes=pool.filter(x=>!found.has(x));
 const q=shuffle(PayQuestions.filter(q=>review||q.site===i));
 const score=q=>past(q.id).wrong?0:past(q.id).due<=idate()?1:!isDone(q.id)?2:3;
 q.sort((a,b)=>score(a)-score(b)||(!review&&score(a)===2?a.week-b.week:0));
 const queue=exam?shuffle(weeks.filter(w=>w.site===i).map(w=>q.find(e=>e.week===w.n))):q;
 battle={i,area,exam,enemy:exam?pool.at(-1):shuffle(foes.length?foes:pool)[0],player:prefs.partner,hp:reserveHP(prefs.partner),maxHP:reserveHP(prefs.partner),foeHP:3,queue,idx:0,gain:0,potion:1,swapped:false,phase:"menu"};
 if(!past("pay-seen-"+battle.enemy).at){proof("pay-seen-"+battle.enemy,{at:idate()});saveData();}
 sound("alert");duelMenu(exam?rivals[i][1]:review?"Cùng ôn lại những câu đã sai.":`Gặp ${W.species[battle.enemy]} trong cỏ! Trả lời đúng để giảm HP của đối thủ.`);
}
function scene(content,phase){
 const b=battle;b.phase=phase;
 const hp=(name,id,now,max)=>`<div class="hp ${id}"><b>${name}</b><div>HP ${track(now*100/max)} <span>${now}/${max}</span></div>${id==="allyHP"?`<div class="allyEXP">EXP ${track(lvl(b.player)===100?100:(expFor(b.player)%60)/.6)}</div>`:""}</div>`;
 panel(`${b.exam?"Minh":"Đấu luyện"} · ${sites[b.i].name}`,`<div class="stage">${icon(b.exam?"summit":W.battleWorld[b.i],"bg")}${hp(W.species[b.enemy]+" Lv. "+wildLevel(b.enemy),"enemyHP",b.foeHP,3)}${icon("mon"+b.enemy,"enemy")}${icon("back"+form(b.player),"ally")}${hp(member(b.player)+" Lv. "+lvl(b.player),"allyHP",b.hp,b.maxHP)}</div>
 <div class="qa">${content}</div>`,"duel");
 dlg.querySelector(".qa button:enabled")?.focus({preventScroll:true});
}
function duelMenu(line){
 const b=battle;
 scene(`<div class="spread"><b>${member(b.player)} sẽ làm gì?</b><small>+${b.gain} XP</small></div>
 <p>${line||(b.exam?`Minh · Câu ${b.idx+1}/3 · Cần đúng cả ba`:(b.foeHP===1?(canKeep(b.enemy)?"Có thể dùng bóng để thu phục hoặc đánh tiếp.":"Loài này đã có trong Pokédex. Trả lời đúng thêm một câu để thắng."):`Lượt ${b.idx+1} · Giảm còn 1 HP để dùng bóng.`))}</p>
 <div class="answers orders">${btn(icon("fight")+" Trả lời","strike")}${btn(icon("bag")+" Túi đồ","items","",b.exam?"disabled":"")}${btn(icon("ball")+" Đổi bạn","swap","",b.swapped||b.exam||owned().length<2?"disabled":"")}${btn("↩ Rút lui","flee")}</div>`,"menu");
}
function items(){
 const b=battle,canCatch=b.foeHP===1&&canKeep(b.enemy);
 scene(`<b>Vật phẩm của trận này</b>
 ${btn(icon("ball")+" Ném bóng · "+(!canKeep(b.enemy)?"Đã sở hữu":canCatch?"Thu phục ngay":"Cần còn 1 HP"),"catch","taskline",canCatch?"":"disabled")}
 ${btn(icon("potion")+" Bình hồi 1 HP × "+b.potion,"heal","taskline",b.potion&&b.hp<b.maxHP?"":"disabled")}
 ${btn("Quay lại","menu","sub")}`,"items");
}
function swap(){
 const b=battle;
 scene(`<b>Chọn bạn ra sân · 1 lần mỗi trận</b><div class="team">${owned().filter(x=>x!==b.player).map(n=>btn(`${icon("mon"+form(n))}${member(n)}`,"switch:"+n)).join("")}</div>${btn("Quay lại","menu","sub")}`,"swap");
}
function finish(message,caught=false){
 const b=battle;
 scene(`<h3>${message}</h3><p>+${b.gain} XP · +${b.bonus||0} EXP cho ${member(b.player)} · ${b.idx+1} lượt trả lời</p><div class="rowbtn">${btn("Về bản đồ","close","sub")}${btn("Đấu tiếp","battle:"+b.area,"sub")}${caught?btn("Đội hình","team","sub"):""}${b.exam?btn("Hành trình","story","sub"):""}</div>`,"end");
 if(caught){
   const enemy=dlg.querySelector(".enemy");enemy.classList.add("caught");
   enemy.insertAdjacentHTML("afterend",icon("ball","throwing"));W.fill(dlg.querySelector(".stage"));
 }
 sound(caught?"power-up":"menu-1");
}
function tryCatch(){
 const b=battle;
 if(!b||b.exam||b.foeHP!==1||!canKeep(b.enemy))return;
 const old=form(b.player);mark("pay-catch-"+b.enemy,true);b.bonus=rehearse(b.player,15);commit();growth(b.player,old);
 finish("Đã thu phục "+W.species[b.enemy]+"!",true);
}
// A potion and a late party switch can stretch a normal fight past nine questions.
const battleQuestion=b=>b.queue[b.idx%b.queue.length];
function turn(){
 const b=battle,q=battleQuestion(b);
 b.options=shuffle(q.options);
 scene(`<div class="spread"><span>Chương ${two(q.week)} · ${b.exam?"Phản biện":"Lượt"} ${b.idx+1}${b.exam?"/3":""}</span><b>+${b.gain} XP</b></div><h3>${q.q}</h3>
 <div class="answers">${b.options.map((s,i)=>btn(`<b>${i+1}</b> ${s}`,"answer:"+i)).join("")}</div><div id="feedback" role="status"></div>`,"quiz");
}

function attackType(n){
 if([1,2,3,43,44,45,46,47,69,70,71,102,103,114].includes(n))return "leaf";
 if([4,5,6,37,38,58,59,77,78,126,136,146].includes(n))return "flame";
 if([7,8,9,54,55,60,61,62,72,73,79,80,86,87,90,91,98,99,116,117,118,119,120,121,129,130,131,134,138,139,140,141].includes(n))return "bubble";
 return [25,26,81,82,100,101,125,135,145].includes(n)?"spark":"rush";
}
function attack(ok,over){
 const arena=dlg.querySelector(".stage"),from=arena.querySelector(ok?".ally":".enemy"),to=arena.querySelector(ok?".enemy":".ally");
 const reduce=reduced()||typeof from.animate!=="function";
 const start=ok?[.25,.74]:[.74,.31],end=ok?[.74,.31]:[.25,.74];
 if(!reduce)from.animate([{transform:"translate(0,0)"},{transform:`translate(${ok?11:-11}%,${ok?-9:9}%)`},{transform:"translate(0,0)"}],{duration:320,easing:"steps(6)"});
 to.classList.add("hit");
 const type=attackType(ok?form(battle.player):battle.enemy);
 if(reduce)return;
 function effect(name,src,dst,delay,duration,size){
   const c=document.createElement("canvas");
   c.dataset.art=name;c.className="skillfx";c.setAttribute("aria-hidden","true");
   c.style.width=size+"%";arena.append(c);
   const f=W.art(name);c.width=f.width;c.height=f.height;c.getContext("2d").drawImage(f,0,0);
   const spot=v=>({left:v[0]*100+"%",top:v[1]*100+"%"});
   const anim=c.animate([{...spot(src),transform:"translate(-50%,-50%) scale(.56)",opacity:1},{...spot(dst),transform:"translate(-50%,-50%) scale(1.18)",opacity:1}],{duration,delay,easing:"steps(8)"});
   anim.onfinish=()=>c.remove();
 }
 effect(type,start,end,0,300,12);
 effect("impact",end,end,260,220,16);
 if(over&&!battle.exam&&(!battle.hp||!battle.foeHP))to.animate([{opacity:1},{opacity:0,transform:"translateY(60%)"}],{delay:560,duration:360,fill:"forwards",easing:"steps(6)"});
}


function answer(i){
 const b=battle;
 if(!b||b.phase!=="quiz"||!dlg.open||!dlg.classList.contains("duel"))return;
 b.phase="result";
 const q=battleQuestion(b),ok=b.options[i]===q.answer,novel=!isDone(q.id),old=past(q.id);
 const streak=ok?Math.min((Number(old.streak)||0)+1,3):0;
 proof(q.id,{at:idate(),wrong:!ok,streak,due:isoOf(todayUTC()+[0,1,3,7][streak]*DAY)});
 const prevForm=form(b.player),prevLevel=lvl(b.player);
 if(ok){b.foeHP--;if(novel){proof(q.id,{trainer:b.player,exp:20});b.gain+=10;mark(q.id,true);}}else b.hp--;
 const won=b.foeHP===0,over=won||!b.hp||b.exam&&!ok;
 if(won)b.bonus=rehearse(b.player,15);
 if(won&&b.exam&&doneIn(b.i)===12)mark("pay-exam-"+b.i,true);
 commit();growth(b.player,prevForm);
 for(const [id,hp,max] of [["allyHP",b.hp,b.maxHP],["enemyHP",b.foeHP,3]]){
  dlg.querySelector(`.${id} i`).style.width=hp*100/max+"%";
  dlg.querySelector(`.${id} span`).textContent=hp+"/"+max;
 }
 dlg.querySelector(".allyEXP i").style.width=(lvl(b.player)===100?100:(expFor(b.player)%60)/.6)+"%";
 dlg.querySelector(".allyHP>b").textContent=member(b.player)+" Lv. "+lvl(b.player);
 dlg.querySelector(".qa .spread b").textContent="+"+b.gain+" XP";sound(won?"power-up":over?"game-over":ok?"gold-1":"sword");
 attack(ok,over);
 dlg.querySelectorAll(".answers button").forEach((el,j)=>{
    el.disabled=true;el.classList.toggle("right",b.options[j]===q.answer);el.classList.toggle("wrong",j===i&&!ok);
 });
 const catchable=!b.exam&&b.foeHP===1&&canKeep(b.enemy);
 const title=b.exam?(won?"Đã nhận huy hiệu "+sites[b.i].name:"Minh đã tìm ra lỗi. Hãy thử lại!"):won?"Chiến thắng!":"Hết HP, hãy thử lại!";
 $("feedback").innerHTML=`<b>${ok?"Chính xác"+(novel?" · +10 XP · +20 EXP":" · Đã nhận XP"):"Chưa đúng · Mất 1 HP"}</b><p>${q.why}</p>${lvl(b.player)>prevLevel?`<p><b>${member(b.player)} đã lên cấp ${lvl(b.player)}!</b></p>`:""}
 ${over?`<h3>${title} · +${b.gain} XP</h3>${won&&b.bonus?`<p>Thắng trận · +${b.bonus} EXP cho ${member(b.player)}</p>`:""}${b.exam&&won?`<p>${rivals[b.i][2]}</p>`:""}<div class="rowbtn">${b.exam?btn(badgeCount()===6?"Bảng vàng":"Hành trình","story","sub"):""}${btn("Về bản đồ","close","sub")}${btn("Đấu tiếp","battle:"+b.area,"sub")}</div>`:
 `<div class="rowbtn">${catchable?btn(icon("ball")+" Thu phục","catch","sub"):""}${btn("Tiếp lượt ›","next","sub")}</div>`}`;
 $("feedback").querySelector("button").focus({preventScroll:true});$("feedback").scrollIntoView({block:"nearest"});
}

function commands(e){
 const el=e.target.closest("[data-cmd]");if(!el)return;
 const [cmd,arg]=el.dataset.cmd.split(":");
 if(hasMap&&!starter()&&["accept","arena","battle","exam","team","grass","partner"].includes(cmd)){
   announce("Gặp giáo sư An để chọn bạn đồng hành trước nhé.");return;
 }
 if(cmd!=="expand"&&cmd!=="dir"&&cmd!=="grass"&&cmd!=="go")world?.stop();
 const t=tasks.find(t=>t.id===arg);
 if(cmd!=="answer"&&cmd!=="dir"&&cmd!=="audio")sound("menu-1");
 switch(cmd){
 case "home":case "close":dlg.close();break;
 case "expand":$("pay").classList.toggle("expanded");break;
 case "options":options();break;
 case "guide":guide();break;
 case "site":site(+arg);break;
 case "week":site(weeks[+arg-1].site,+arg);break;
 case "task":task(t);break;
 case "accept":
   if(t.n>studyFocus().phase?.last){task(t);break;}
   for(const other of tasks)if(past(other.id).started&&!isDone(other.id))proof(other.id,{started:false});
   proof(t.id,{started:true});commit();task(t);announce("Đã nhận nhiệm vụ");break;
 case "undo":if(wonBadge(t.site))mark("pay-exam-"+t.site,false);mark(t.id,false);proof(t.id,{started:false});commit();task(t);break;
 case "journal":journal();break;
 case "report":report();break;
 case "plan":plan();break;
 case "partner":prefs.partner=+arg;savePrefs();refresh();team();world.start();break;
 case "team":team();break;
 case "dex":dex();break;
 case "dexpage":dexPage+=Number(arg);dex();break;
 case "filter":dexFilter=arg;dexPage=0;dex();break;
 case "species":entry(+arg);break;
 case "arena":arena();break;
 case "battle":startBattle(arg);break;
 case "answer":answer(+arg);break;
 case "story":story();break;
 case "lab":lab();break;
 case "train":lab(...arg.split("-").map(Number));break;
 case "exam":startBattle("exam-"+arg);break;
 case "menu":duelMenu();break;
 case "strike":turn();break;
 case "flee":dlg.close();break;
 case "swap":if(!battle.exam&&!battle.swapped)swap();break;
 case "switch":
   if(battle.swapped||battle.exam||!owned().includes(+arg))break;
   battle.player=+arg;battle.maxHP=reserveHP(battle.player);battle.hp=battle.maxHP;battle.swapped=true;duelMenu("Đã đổi sang "+member(+arg)+".");break;
 case "items":if(!battle.exam)items();break;
 case "heal":if(!battle.exam&&battle.potion&&battle.hp<battle.maxHP){battle.hp++;battle.potion=0;duelMenu("Hồi 1 HP cho "+member(battle.player)+".");}break;
 case "catch":tryCatch();break;
 case "next":battle.idx++;duelMenu();break;
 case "go":dlg.close();world.go(+arg);break;
 case "profile":$("payAside").hidden=!$("payAside").hidden;$("pay").classList.toggle("stats",!$("payAside").hidden);if(!$("payAside").hidden)$("payAside").scrollIntoView({block:"nearest"});break;
 case "advance":world.advance();break;
 case "ride":ride();break;
 case "sprint":prefs.sprint=!prefs.sprint;savePrefs();el.setAttribute("aria-pressed",String(prefs.sprint));break;
 case "outside":dlg.close();world.leave();break;
 case "hint":world.advance();break;
 case "atlas":openMap();break;
 case "choose":choose(+arg);break;
 case "begin":begin(+arg);break;
 case "professor":professor();break;
 case "talk":room?.talk();break;
 case "walk":room?.move(arg);break;
 case "meet":site(+arg,activeTask()?.site===+arg?activeTask().n:null);break;
 case "room":inside(+arg);break;
 case "grass":world.grass();break;
 case "interact":world.interact();break;
 case "dir":if(e.detail===0){world.hold(arg);world.release();}break;
 case "calm":prefs.calm=!prefs.calm;savePrefs();options();break;
 case "audio":prefs.sound=!prefs.sound;savePrefs();sound("gold-1");refresh();if(dlg.open)options();break;
 case "nv":dlg.close();location.hash="nvidia";break;
 case "backup":backup();break;
 case "restore":dlg.close();$("importBtn").click();break;
 case "devices":dlg.close();$("deviceBtn").click();break;
 }
}
function switchPage(){
 const show=visible();
 document.documentElement.classList.toggle("pay-view",show);
 window.scrollTo({top:0,left:0,behavior:"instant"});
 document.title=show?title:"Hôm nay làm gì – NVIDIA · Hardcore";
 if(!show){dlg.close();world?.stop();return;}
 world?.start();refresh();
}
async function init(){
 // The classic pack is generated locally and never included in a public deploy.
 if(!hasMap&&(location.protocol==="file:"||["localhost","127.0.0.1","[::1]"].includes(location.hostname))){
  await new Promise(resolve=>{
   const script=document.createElement("script");
   script.onload=script.onerror=resolve;
   script.src="./payai/media.local.js";
   document.head.append(script);
  });
  hasMap=typeof PayMedia!=="undefined";
 }
 dlg=$("payDialog");switchPage();window.addEventListener("hashchange",switchPage);
 for(const node of [dlg,$("pay")])node.addEventListener("click",commands);
 if(!hasMap)PayHandbook.bind($("pay"),plan);
 dlg.addEventListener("input",e=>{if(e.target.id==="payProof")drafts[focusTaskId]=e.target.value;});
 dlg.addEventListener("close",()=>{if(!dlg.open){battle=null;room?.destroy();room=null;if(pendingGrowth)showGrowth();}world?.start();});
 dlg.addEventListener("submit",e=>{
   e.preventDefault();const taskId=focusTaskId,txt=$("payProof").value.trim(),url=/^https?:\/\/[^\s/]+\/\S+$/i.test(txt);
   if(!url&&txt.length<16){announce("Ghi kết quả cụ thể hơn hoặc dán link minh chứng.");$("payProof").focus();return;}
   if(isDone(taskId)){announce("Nhiệm vụ đã xong trên thiết bị khác.");return;}
   const pending=tasks.find(t=>t.id===taskId);
   if(pending.n>studyFocus().phase?.last){task(pending);return;}
   if(!hasMap){
     proof(taskId,{started:false,url:url?txt:"",reason:url?"":txt,at:idate()});
     mark(taskId,true,{proof:true});delete drafts[taskId];
     commit();task(pending);announce("Đã lưu kết quả");return;
   }
   const last=level(),trainer=past(taskId).trainer||companion(),old=form(trainer),wasLvl=lvl(trainer);proof(taskId,{trainer:past(taskId).trainer||trainer,exp:90,started:false,url:url?txt:"",reason:url?"":txt,q:[],at:idate()});mark(taskId,true,{proof:true});delete drafts[taskId];
   commit();growth(trainer,old);task(tasks.find(t=>t.id===taskId));sound("power-up");announce("+100 XP · +90 EXP"+(lvl(trainer)>wasLvl?" · "+member(trainer)+" Lv. "+lvl(trainer):"")+(level()>last?" · Hoàng Lv. "+level():""));
 });
 if(!hasMap){
  document.querySelector('a.brand[href="#payai"]').href="#nvidia";
  ready=true;refresh();return;
 }
 try{
  await W.load();
  home();ready=true;savePrefs();refresh();
  world=W.mount($("village"),{spawn:prefs.location,save:s=>{prefs.location=s;savePrefs();},active:available,visible,reduced,partner:()=>form(companion()),current:goal,bike:riding,sprint:()=>!!prefs.sprint,zone,marker:direction,professor,mother,
   note:announce,taken:i=>isDone("pay-pick-"+i),pickup,door:()=>sound("menu-1"),
   enter:i=>{sound("menu-1");inside(i);},fight:i=>startBattle(i<6?i:0)});
  if(visible())world.start();
 }catch(e){
  console.error(e);$("pay").innerHTML="<p>Thiếu dữ liệu hình ảnh PayAI. Mở bản HTML đã đóng gói hoặc <a href='#nvidia'>xem lịch NVIDIA</a>.</p>";return;
 }
 $("pay").addEventListener("pointerdown",e=>{
   const b=e.target.closest("[data-dir]");if(!b)return;
   b.setPointerCapture(e.pointerId);b.classList.add("held");world.hold(b.dataset.dir);
 });
 for(const name of ["pointerup","pointercancel","lostpointercapture"])$("pay").addEventListener(name,e=>{const b=e.target.closest("[data-dir]");if(b){b.classList.remove("held");world.release();}});
 document.addEventListener("keydown",e=>{
   if(e.defaultPrevented||!visible()||e.ctrlKey||e.altKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
   const code=e.key.toLowerCase();
   if(dlg.open&&dlg.classList.contains("intro")){
     const items=[...dlg.querySelectorAll(".dcontent button")],idx=items.indexOf(document.activeElement);
     if(["arrowleft","arrowright","arrowup","arrowdown"].includes(code)){
       e.preventDefault();items[(Math.max(0,idx)+(code==="arrowleft"||code==="arrowup"?-1:1)+items.length)%items.length]?.focus();return;
     }
     if(["z","e"].includes(code)&&!e.repeat){e.preventDefault();(items[idx]||items[0])?.click();return;}
   }
   if(room&&dlg.open){
    const dir={arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",w:"up",s:"down",a:"left",d:"right"}[code];
    if(dir){e.preventDefault();room.move(dir);return;}
    if(["e","z"].includes(code)&&!e.repeat){e.preventDefault();room.talk();return;}
   }
   if(e.repeat)return;
   if(available()&&code==="v"&&world.scene()==="field"){e.preventDefault();ride();return;}
   if(available()&&code==="b"){e.preventDefault();world.stop();openMap();return;}
   if(available()&&code==="m"){e.preventDefault();world.stop();options();return;}
   if(available()&&code==="h"){e.preventDefault();world.stop();guide();return;}
   if(dlg.open&&dlg.classList.contains("duel")){
    const items=[...dlg.querySelectorAll(".qa button:enabled")],k=items.indexOf(document.activeElement);
    if(code==="x"||code==="escape"){
     if(["items","swap","quiz"].includes(battle.phase)){e.preventDefault();duelMenu();return;}
     if(code==="x"&&battle.phase==="menu"){e.preventDefault();dlg.querySelector('[data-cmd="flee"]').focus();return;}
    }
    if(code==="z"){e.preventDefault();(items[k]||items[0])?.click();return;}
    if(code.startsWith("arrow")){
      e.preventDefault();const step=code==="arrowright"?1:code==="arrowleft"?-1:(code==="arrowup"?-1:1)*(items.length===4&&items[0].offsetTop===items[1].offsetTop?2:1);
      items[(Math.max(0,k)+step+items.length)%items.length]?.focus();return;
    }
   }
   if(dlg.open&&code==="x"){e.preventDefault();const back=dlg.querySelector(".backlink[data-cmd^='week:'],[data-cmd^='room:']");if(back)back.click();else dlg.close();return;}
   if(dlg.open&&dlg.classList.contains("talking")&&code==="z"){e.preventDefault();dlg.querySelector("button.go,.rowbtn button").click();return;}
   if(dlg.open&&dlg.classList.contains("duel")&&/^[1-4]$/.test(e.key)){if(battle.phase==="menu")dlg.querySelectorAll(".orders button")[Number(e.key)-1]?.click();else answer(Number(e.key)-1);}
   if(available()&&e.key==="Escape")$("pay").classList.remove("expanded");
 });
 if(!storageOK)announce("Chưa lưu được tự động. Hãy xuất JSON trước khi đóng.");
}
return {init,refresh,visible,restoreTravel,title};
})();
