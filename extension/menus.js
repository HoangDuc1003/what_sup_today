
const ui={
 plus:'<path d="M3 9a6 6 0 1 0 12 0 6 6 0 1 0-12 0M14 14l6 6M6 9h6M9 6v6"/>',
 minus:'<path d="M3 9a6 6 0 1 0 12 0 6 6 0 1 0-12 0M14 14l6 6M6 9h6"/>',
 full:'<path d="M3 8V3h5m8 0h5v5m0 8v5h-5M8 21H3v-5"/>',
 hide:'<path d="m2 3 20 18M9 5q7-1 13 7l-3 4M5 7l-3 5q5 8 14 6M9 10q-1 5 4 5"/>',
 show:'<path d="M2 12Q12-2 22 12Q12 26 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 back:'<path d="M15 4l-8 8 8 8"/>',forward:'<path d="M9 4l8 8-8 8"/>',close:'<path d="M5 5l14 14M5 19 19 5"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q6 7 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3Zm13 1 5 5m-5 0 5-5"/>'
};
const svg=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ui[k]}</svg>`;
const button=(title,key,cls="",disabled=false)=>`<button type="button" class="${cls}" data-action="${key}" ${disabled?"disabled":""}>${title}</button>`;
const tool=(shape,key,name)=>`<button type="button" class="tool" data-action="${key}" aria-label="${name}" title="${name}">${svg(shape)}</button>`;
const bar=(now,max,cls="")=>`<span class="track ${cls}"><i style="width:${Math.max(0,Math.min(100,now/max*100))}%"></i></span>`;
const zoneNum=n=>String(n+1).padStart(2,"0");
const rank=i=>`<span class="rank r${i}">${locations[i].rank}</span>`;
const leadInfo=()=>`<span class="face pal">${icon("mini"+evolved())}</span><span class="info"><span class="pair"><b>${species[evolved()]}</b><em>Lv. ${palLevel()}</em></span><span class="line">HP ${bar(S.hp,S.max,"life")}<small>${S.hp}/${S.max}</small></span><span class="line">EXP ${bar((S.exp[S.lead]||0)%60,60)}</span></span>`;
const stageName=()=>loc().name;
function updateTools(){
 $("tools").innerHTML=tool(zoom?"minus":"plus","zoom",zoom?"Xem cả vùng (−)":"Theo nhân vật (+)")+tool("full","full","Toàn màn hình (F)")+tool(S.sound?"sound":"mute","audio","Âm thanh")+tool("hide","toggle","Ẩn giao diện (H)")+tool("menu","settings","Tùy chọn và hướng dẫn (M)");
 $("show").innerHTML=svg("show");
}
function mapCanvas(c){
 if(!withArt){c.parentElement.hidden=true;return;}
 const m=c.getContext("2d");m.imageSmoothingEnabled=false;m.drawImage(graphic("land-0"),0,0,192,144);
 m.setLineDash([2,2]);m.strokeStyle="#fffebb";m.lineWidth=1.5;m.beginPath();
 for(const [i,r] of locations.entries()){
  const [x,y]=r.node;if(i)m.lineTo(x,y);else m.moveTo(x,y);
 }
 m.stroke();
}
function minimap(){
 mapCanvas($("minimap"));
 $("pins").innerHTML=locations.map((l,i)=>`<button data-action="region:${i}" class="pin ${i===S.area?"current":""}" style="left:${l.node[0]*100/192}%;top:${l.node[1]*100/144}%" title="${i+1} · ${l.name}" aria-label="Đến ${l.name}">${i+1}</button>`).join("");
 $("mini").querySelector(".mapline").innerHTML=`${icon("map")}<b>Sáu vùng</b><span>B</span>`;
}
function hud(){
 saveState();if(!withArt){desk();return;}
 const a=S.area,t=current(),pending=S.claim.size,clear=step()>=12;
 const {next,phase}=studyFocus(),preview=phase&&t.n>phase.last;
 $("hero").innerHTML=`<span class="face">${icon("avatar")}</span><span class="info"><span class="pair"><b>Hoàng</b><em>Lv. ${1+Math.floor(S.xp/400)}</em></span><span class="line">XP ${bar(S.xp%400,400)}</span><small>${S.xp%400} / 400 XP</small></span>`;
 $("funds").innerHTML=button(`${icon("coin")} <b>${S.coins.toLocaleString("vi-VN")}</b>`,"shop","cash")+button(`${icon("badge"+a)} <b>${S.done.size}/72</b>`,"profile","cash");
 $("centerTop").innerHTML=tool("back","prev","Vùng trước [")+button(`<small>VÙNG ${zoneNum(a)} / 06</small><b>${stageName()}</b>`,"atlas","place")+tool("forward","next","Vùng tiếp theo ]");
 if(inLobby){
  $("centerTop").innerHTML=button(`${icon("map")}<span><small>PAYAI · 06 KHU</small><b>Sảnh trung tâm</b></span>`,"atlas","lobbyTitle");
 }else{
  $("centerTop").insertAdjacentHTML("beforeend",button("⌂ Sảnh","lobby","backLobby"));
 }
 const light=!pending&&PayCourse.schedule.lightDay(today(),next);
 $("objective").dataset.action=light?"schedule":"current";
 $("objective").innerHTML=light?
  `${rank(a)}<span><small>ÔN NHẸ · 75 PHÚT</small><b>DSA C++ và tiếng Anh</b></span>${svg("forward")}`:
  `${rank(a)}<span><small>${pending?"CÓ THỂ NHẬN THƯỞNG":preview?"ĐANG HỌC · "+phase.title:clear?"ĐÃ XONG KHU VỰC":"NHIỆM VỤ • TUẦN "+String(PayCourse.schedule.byId[t.id].week).padStart(2,"0")}</small><b>${pending?"Nhận thưởng × "+pending:preview?next.name:clear?"Sang vùng tiếp":t.name}</b></span>${svg("forward")}`;
 $("objective").classList.toggle("claim",pending>0);
 $("partner").innerHTML=leadInfo();
 $("hint").innerHTML=`<kbd>WASD</kbd> Đi &nbsp; <kbd>E</kbd> ${inLobby?"Vào khu":"Tương tác"} &nbsp; <kbd>G</kbd> Sảnh`;
 $("dock").innerHTML=[["book","Nhiệm vụ","quests"],["ball","Đội hình","team"],["bag","Túi đồ","bag"],["fight","Đấu luyện","grass"],["ribbon","Nhận quà","rewards"]].map(([im,text,key])=>button(`${icon(im)}<span>${text}</span>${key==="rewards"&&(pending||S.gift)?`<i>${pending+Number(S.gift)}</i>`:""}`,key,"shortcut")).join("");
 $("pad").innerHTML=`<div class="cross">${[["u","▲"],["l","◀"],["r","▶"],["d","▼"]].map(([k,label])=>`<button class="${k}" data-walk="${k}" aria-label="${{u:"Lên",d:"Xuống",l:"Trái",r:"Phải"}[k]}">${label}</button>`).join("")}</div><div class="ab">${button("B","atlas")}${button("A","interact")}</div>`;
 updateTools();minimap();paintImages($("hud"));setTags();
}
const items={ball:{title:"Poké Ball",price:35,detail:"Ném khi đối thủ còn 1 HP."},potion:{title:"Bình hồi sức",price:40,detail:"Hồi 2 HP cho bạn đồng hành."},candy:{title:"Kẹo hiếm",price:90,detail:"Cộng 30 EXP cho Pokémon đang đi cùng."}};
function closePanel(){if(modal.open)modal.close();canvas.focus({preventScroll:true});}
function panel(title,body,kind=""){
 stopWalk();
 modal.className=kind;
 modal.innerHTML=`<div class="cap"><h2 id="title">${title}</h2>${tool("close","close","Đóng (Esc)")}</div><div class="inside">${body}</div>`;
 paintImages(modal);if(!modal.open)modal.showModal();modal.querySelector(".inside").scrollTop=0;
 modal.querySelector(".cap button").focus({preventScroll:true});
}
function atlas(){
 panel("Bản đồ sáu vùng",`<div class="mapview"><canvas id="maplarge" width="192" height="144" aria-label="Các khu và đường nối"></canvas>${locations.map((r,i)=>`<button class="bigpin ${S.area===i?"here":""}" style="left:${r.node[0]/1.92}%;top:${r.node[1]/1.44}%" data-action="region:${i}"><b>${i+1}</b><span>${r.short}</span></button>`).join("")}</div><div class="reglist">${locations.map((r,i)=>button(`${rank(i)}<span><b>${r.name}</b><small>Chương ${i*3+1}–${i*3+3} · ${S.zoneStep[i]}/12 bài</small></span>${i===S.area?"●":svg("forward")}`,"region:"+i,"list "+(i===S.area?"selected":""))).join("")}</div><p class="muted">Cả 6 vùng đều mở. Chạm vào một điểm hoặc nhấn phím 1–6 để đến đó.</p>`,"atlas");
 mapCanvas($("maplarge"));
}
function settings(){
 if(!withArt){dataPanel();return;}
 panel("Điều khiển",`<p class="soft">Mỗi tab tiếp tục tiến độ học trên máy. Sao lưu trước khi xóa tiện ích hoặc đổi máy.</p>
 <div class="menu">${button("Xuất tiến độ","export")}${button("Nhập tiến độ","import")}${button(zoom?"Toàn cảnh vùng":"Theo nhân vật","zoom")}${button("Toàn màn hình","full")}${button("Tên nhà "+(S.labels?"✓":"○"),"names")}${button("Âm thanh "+(S.sound?"✓":"○"),"audio")}${button("Giảm chuyển động "+(S.calm?"✓":"○"),"calm")}${button("Chọn Pokémon đầu","prof")}${button("Đến nhà của Hoàng","home")}${button("Ẩn nút","toggle")}</div>
 ${typeof PayWeb!=="undefined"?PayWeb.links():""}
 <h3>Chơi nhanh</h3><p>Chạm vào nhà hoặc đường đi để tự di chuyển. Dùng WASD hoặc phím mũi tên, giữ Shift để chạy. E hoặc Z để tương tác. Vào bãi cỏ để đấu. Nút A trên điện thoại tương đương phím E.</p>
 <p>B mở bản đồ nhỏ thành bản đồ lớn. Dùng 1–6 chuyển vùng, + và − để đổi góc nhìn. H ẩn hoặc hiện nút, F bật toàn màn hình. M mở bảng này. Esc quay lại.</p>
 <details><summary>Nguồn hình ảnh và âm thanh</summary><p>PayAI dùng ảnh gốc FireRed / LeafGreen từ bộ tệp bạn cung cấp. Tên người trích xuất được lưu trong bảng ảnh. Hiệu ứng đòn đánh của wormintheworks. Âm thanh CC0 từ Ninja Adventure. Mỗi khu, bài tập và quy tắc thưởng được thiết kế cho PayAI.</p></details>`,"settings");
}


const rewardsFor=index=>({coins:50+25*Math.floor(index/12),xp:100,exp:90,item:["ball","potion","candy","candy"][index%4]});
const rewardText=r=>`<div class="loot"><span>${icon("coin")} +${r.coins}</span><span>${icon(r.item)} ${items[r.item].title} × 1</span><span>+${r.xp} XP</span><span>+${r.exp} EXP</span></div>`;
const taskIndex=t=>(t.n-1)*4+t.i;
const studyFocus=()=>PayCourse.focus(t=>S.done.has(taskIndex(t)));
function goalIndex(){return S.area*12+Math.min(11,step());}
function schedulePanel(){
 panel("Lịch 10 tuần · 270 giờ",`<p>28/12/2026 – 07/03/2027 · Mỗi ngày dự án có hai buổi 3 giờ vào T2, T4, T5, T7. T3 và T6 chỉ ôn nhẹ. Ngày trên lịch là dự kiến, hãy theo bài còn thiếu.</p>
 ${PayWorld.lightLinks(today(),studyFocus().next,"./learn")}
 ${PayWorld.scheduleHTML(today(),t=>S.done.has(taskIndex(t)),
   (t,ok)=>button(`${ok?"✓ ":""}C${t.n}.${t.i+1} · ${t.name}`,"study:"+taskIndex(t),"list"),
   e=>button(e.label,"recall:"+e.n),"./learn")}
 <div class="menu">${button("Sổ nhiệm vụ","quests")}</div>`);
}
function quests(){
 panel(`Sổ nhiệm vụ · ${stageName()}`,`<div class="card">${rank(S.area)}<div><b>${loc().sub}</b><small>${step()}/12 bài · Hạng ${loc().rank}</small></div></div>${loc().weeks.map((title,w)=>{
  const index=S.area*3+w,week=PayCourse.weeks[index],done=Math.min(4,Math.max(0,step()-w*4));
  return button(`${icon(done===4?"badge"+S.area:"book")}<span><small>Chương ${index+1} · ${done}/4 bài</small><b>${title}</b><small>${week.title}</small></span>${svg("forward")}`,"chapter:"+w,"list "+(targetLesson()===w?"selected":""));
 }).join("")}<div class="menu">${button("Lịch 10 tuần","schedule")}${button("Nghiệm thu","reviews")}${button("Bản đồ","atlas")}${button(S.claim.size?"Nhận thưởng":step()===12?"Qua vùng tiếp":"Đến nhiệm vụ","current","primary")}</div>`);
}
function chapter(w){
 const start=S.area*12+w*4,week=PayCourse.weeks[S.area*3+w];
 panel(loc().weeks[w],`<div class="kicker">Chương ${week.n} · Hạng ${loc().rank}</div><h3>${week.title}</h3><p>${week.out}</p>${week.gate?`<div class="paper"><b>Nghiệm thu chương ${week.n}</b><p>${week.gate}</p>${button("Ghi minh chứng chương "+week.n,"review:"+week.n)}</div>`:""}${week.rows.map((t,j)=>{
  const index=start+j;
  return button(`<i class="num">${zoneNum(j)}</i><span><b>${t.name}</b><small>${PayCourse.schedule.byId[t.id].date} · ${S.done.has(index)?S.claim.has(index)?"Chờ nhận thưởng":"Đã xong":index===goalIndex()?"Nhiệm vụ hiện tại":"Xem trước"} · 100 XP</small></span>${svg("forward")}`,"task:"+index,"list "+(index===goalIndex()&&!S.done.has(index)?"selected":""));
 }).join("")}<div class="menu">${button("Ôn biến thể · 45 phút","recall:"+week.n)}${button("Sổ nhiệm vụ","quests")}${button("Đi tới cửa","door:"+w,"primary")}</div>`);
}
function taskPanel(index){
 const task=PayCourse.tasks[index],a=task.site,week=Math.floor(index%12/4),r=rewardsFor(index);
 const {phase,next}=studyFocus(),ok=S.done.has(index);
 const preview=!ok&&phase&&task.n>phase.last;
 const inOrder=!preview&&S.zoneStep[a]===index%12;
 panel(locations[a].weeks[week],`<div class="spread"><span class="kicker">Tuần ${PayCourse.schedule.byId[task.id].week} · ${PayCourse.schedule.byId[task.id].date} · Chương ${task.n} · Buổi ${task.i+1}/4 · Hạng ${locations[a].rank}</span>${rank(a)}</div><h3>${task.name}</h3>
 ${preview?`<p>Xem trước · Hoàn thành ${phase.title} trước khi chuyển giai đoạn.</p>`:""}
 ${PayWorld.studyCard(task,"./learn")}
 <div class="paper"><b>Thực hành · 90 phút</b><p>${task.build}</p><b>Tự kiểm · 90 phút</b><p>${task.verify}</p></div>
 ${rewardText(r)}
 ${proofBox(index,ok,inOrder)}
 <div class="menu">${button("Bốn bài trong chương","chapter:"+week)}${S.claim.has(index)?button("Nhận thưởng","claim:"+index,"primary"):ok?button("Về bản đồ","close","primary"):inOrder?button("Nộp và trả lời","test:"+index,"primary"):preview?button("Về C"+next.n+"."+(next.i+1),"study:"+taskIndex(next),"primary"):button("Bài hiện tại","task:"+goalIndex(),"primary")}</div>`,"task");
}
let quiz=null;
function ask(index){
 const t=PayCourse.tasks[index],q=PayQuestions[(t.n-1)*3+t.i%3];
 quiz={index,q,options:shuffle(q.options)};
 panel("Thử nhiệm vụ · Hạng "+locations[t.site].rank,`<div class="kicker">${t.name}</div><h3>${q.q}</h3>${answers(quiz.options,"pick")}<p class="muted">Chọn đáp án hoặc nhấn 1–4.</p>`,"test");
}
function pick(i){
 if(!quiz)return;
 const {index,q,options}=quiz;quiz=null;
 const ok=q.answer===options[i],t=PayCourse.tasks[index],a=t.site;
 if(ok&&!S.done.has(index)&&t.n<=studyFocus().phase?.last&&S.zoneStep[a]===index%12&&draftEvidence[index]){
  S.proof[index]={reason:draftEvidence[index],at:today(),trainer:S.lead};delete draftEvidence[index];
  S.done.add(index);S.claim.add(index);advanceProgress();hud();sound("power-up");
 }
 panel(ok?"Nhiệm vụ hoàn thành":"Thử lại nhé",`<h3>${q.answer}</h3><p>${q.why}</p>${ok?rewardText(rewardsFor(index)):""}<div class="menu">${button(ok?"Nhận sau":"Đọc lại bài",ok?"close":"task:"+index)}${button(ok?"Nhận thưởng":"Thử lại",ok?"claim:"+index:"test:"+index,"primary")}</div>`,"result");
}
function claim(index){
 const gift=index===-1;
 if(gift?!S.gift:!S.claim.has(index)){rewards();return;}
 if(gift)S.gift=false;else {S.claim.delete(index);S.proof[index].trainer=S.lead;}
 const r=gift?{coins:50,xp:0,exp:0,item:"candy"}:rewardsFor(index),before=evolved();
 S.coins+=r.coins;S.xp+=r.xp;S.exp[S.lead]=(S.exp[S.lead]||0)+r.exp;S.bag[r.item]++;
 sound("power-up");hud();
 const title=gift?"Quà khởi hành":PayCourse.tasks[index].name;
 panel("Đã nhận thưởng",`<div class="collect">${icon(gift?"candy":"badge"+Math.floor(index/12),"trophy")}<h3>${title}</h3>
 ${gift?`<div class="loot"><span>${icon("coin")} +50 xu</span><span>${icon("candy")} Kẹo hiếm × 1</span></div>`:rewardText(r)}
 <p>${before!==evolved()?species[before]+" đã tiến hóa thành "+species[evolved()]+"!":`${species[evolved()]} · Lv. ${palLevel()} · ${S.exp[S.lead]} EXP`}</p>
 <div class="menu">${button("Túi đồ","bag")}${button("Về bản đồ","close","primary")}</div></div>`,"claimed");
}
function rewards(){
 panel("Quà và phần thưởng",`<p class="muted">Xu dùng ở cửa hàng. Vật phẩm nhận được sẽ nằm trong túi.</p>
 ${S.gift?button(`${icon("candy")}<span>Quà khởi hành<small>50 xu · 1 kẹo hiếm</small></span>Nhận`,"claim:-1","list selected"):""}
 ${[...S.claim].map(index=>button(`${icon("badge"+Math.floor(index/12))}<span>${PayCourse.tasks[index].name}<small>100 XP · 90 EXP · ${rewardsFor(index).coins} xu</small></span>Nhận`,"claim:"+index,"list")).join("")}
 ${!S.claim.size&&!S.gift?`<p class="soft">Bạn đã nhận hết quà. Hoàn thành nhiệm vụ tiếp theo để có thêm vật phẩm.</p>`:""}<div class="menu">${button("Túi đồ","bag")}${button("Nhiệm vụ","quests","primary")}</div>`);
}
function bag(shop=false,note=""){
 panel(shop?"Cửa hàng":"Túi đồ",`<div class="spread"><b class="inline">${icon("coin")} ${S.coins} xu</b><small>${species[evolved()]} · ${S.hp}/${S.max} HP</small></div><p>${note||"Chọn một vật phẩm bên dưới."}</p>
 ${Object.entries(items).map(([key,item])=>{
 const disabled=shop?S.coins<item.price:S.bag[key]<=0||key==="potion"&&S.hp===S.max;
 return button(`${icon(key)}<span><b>${item.title} × ${S.bag[key]}</b><small>${item.detail}</small></span><b>${shop?item.price+" xu":key==="ball"?"Đến bãi đấu":key==="potion"&&S.hp===S.max?"Đầy HP":"Dùng"}</b>`,(shop?"buy:":"use:")+key,"list",disabled);
 }).join("")}
 <div class="menu">${button(shop?"Túi đồ":"Cửa hàng",shop?"bag":"shop")}${button("Về bản đồ","close","primary")}</div>`,"inventory");
}
function itemAction(k,buy){
 const item=items[k];if(!item)return;
 if(buy){
  if(S.coins<item.price)return;S.coins-=item.price;S.bag[k]++;hud();sound("gold-1");bag(true,"Đã mua "+item.title+".");return;
 }
 if(!S.bag[k])return;
 if(k==="ball"){toGrass();return;}
 if(k==="potion"&&S.hp>=S.max)return;
 const before=evolved(),last=palLevel();S.bag[k]--;
 if(k==="potion")S.hp=Math.min(S.max,S.hp+2);else S.exp[S.lead]=(S.exp[S.lead]||0)+30;
 hud();sound("gold-1");
 bag(false,k==="potion"?"Đã hồi sức.":`${species[evolved()]} +30 EXP.${last<palLevel()?" Lên cấp "+palLevel()+"!":""}${before!==evolved()?" Đã tiến hóa!":""}`);
}
function team(prof=false){
 const list=prof?[1,4,7]:S.owned;
 panel(prof?"Giáo sư An":"Đội hình",`${prof?`<div class="card">${icon("portrait","portrait")}<div><b>Chọn bạn đồng hành</b><p>Hoàng, con hãy chọn một Pokémon rồi đến Xưởng Java. Con có thể quay lại để thử bạn khác.</p></div></div>`:`<div class="card">${leadInfo()}</div>`}
 <div class="teamgrid">${list.map(n=>button(`${icon("mon"+evolved(n))}<b>${species[evolved(n)]}</b><small>${n===S.lead?"Đang đi cùng":`Lv. ${palLevel(n)}`}</small>`,"lead:"+n,n===S.lead?"selected":"")).join("")}</div>
 <p class="muted">Cứ 60 EXP lên một cấp. Ba Pokémon đầu tiên tiến hóa lần đầu ở cấp 16.</p>
 <div class="menu">${button(prof?"Về bản đồ":"Giáo sư An",prof?"close":"prof")}${button(prof?"Đến Xưởng Java":"Túi đồ",prof?"first":"bag","primary")}</div>`);
}
function profile(){
 panel("Hồ sơ của Hoàng",`<div class="card">${icon("trainer","portrait")}<div><h3>Hoàng · Lv. ${1+Math.floor(S.xp/400)}</h3><p>${S.xp} XP · ${S.done.size} / 72 bài</p>${bar(S.done.size,72)}<p>${S.seen.size}/6 vùng đã đi qua · ${S.owned.length} Pokémon</p></div></div>
 <p>10 tuần, mỗi vùng ba chương, mỗi chương bốn bài. Hạng tăng từ E đến S. Các trận đấu về sau đòi hỏi nhiều câu đúng hơn.</p>
 ${locations.map((r,i)=>button(`${rank(i)}<span>${r.name}<small>${r.sub}</small></span>${S.zoneStep[i]}/12`,"region:"+i,"list")).join("")}`);
}


const shuffle=values=>{const a=[...values];for(let j=a.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[a[k],a[j]]=[a[j],a[k]];}return a;};
function answers(options,key){return `<div class="answers">${options.map((v,i)=>button(`<b>${i+1}</b> ${v}`,key+":"+i)).join("")}</div>`;}
let fight;
function startFight(){
 stepCount=0;
 if(!S.hp){heal();return;}
 const pool=loc().wild.filter(n=>!S.owned.includes(n)),max=3+Math.floor(S.area/2);
 const enemy=shuffle(pool.length?pool:loc().wild)[0];
 fight={n:enemy,max,hp:max,idx:0,bank:shuffle(PayQuestions.filter(q=>q.site===S.area)),gain:0};
 sound("alert");battleMenu();
}
function combat(content){
 const f=fight;
 const health=(n,now,max,us)=>`<div class="lifeBox ${us?"us":""}"><b>${species[n]} · Lv. ${us?palLevel():5+S.area*4}</b><span class="line">HP ${bar(now,max,"life")} ${now}/${max}</span></div>`;
 panel(`Đấu luyện · Hạng ${loc().rank}`,`<div class="match">${icon(loc().bg,"bg")}${icon("mon"+f.n,"foe")}${icon("back"+evolved(),"ally")}${health(f.n,f.hp,f.max,false)}${health(evolved(),S.hp,S.max,true)}</div>${content}`,"battle");
}
function battleMenu(){
 const f=fight,canCatch=f.hp===1&&!S.owned.includes(f.n);
 combat(`<h3>Gặp ${species[f.n]} hoang dã!</h3><p>${canCatch?"Đối thủ còn 1 HP. Ném bóng để thu phục.":"Trả lời đúng để tấn công. Khi đối thủ còn 1 HP, bạn có thể ném bóng."}</p><div class="menu">${button("Trả lời","strike","primary")}${button("Ném bóng × "+S.bag.ball,"catch","",!canCatch||!S.bag.ball)}${button("Hồi sức × "+S.bag.potion,"potion","",!S.bag.potion||S.hp===S.max)}${button("Rút lui","close")}</div>`);
}
function strike(){
 const f=fight,q=f.bank[f.idx%f.bank.length];f.question=q;f.options=shuffle(q.options);
 combat(`<span class="kicker">Chương ${q.week} · Lượt ${f.idx+1}</span><h3>${q.q}</h3>${answers(f.options,"hit")}`);
}
function hit(i){
 const f=fight,q=f.question;if(!q)return;f.question=null;
 const ok=f.options[i]===q.answer;f.idx++;if(ok)f.hp--;else S.hp--;
 const end=!S.hp||!f.hp,catchable=f.hp===1&&S.hp>0&&!S.owned.includes(f.n);
 if(!f.hp){S.exp[S.lead]+=15;S.coins+=5+S.area*5;}
 sound(!f.hp?"power-up":!S.hp?"game-over":ok?"gold-1":"sword");hud();
 combat(`<h3>${!S.hp?"Cần hồi sức":!f.hp?"Thắng trận! +15 EXP":ok?"Chính xác!":"Chưa đúng · Mất 1 HP"}</h3><p><b>${q.answer}.</b> ${q.why}</p>
 <div class="menu">${button(end?"Về bản đồ":"Tiếp lượt",end?"close":"combat",!catchable?"primary":"")}${!S.hp?button("Hồi sức","heal","primary"):!f.hp?button("Đấu nữa","fight"):catchable?button("Thu phục","catch","primary",!S.bag.ball):button("Rút lui","close")}</div>`);
 if(withArt&&!S.calm){
  const c=document.createElement("canvas"),im=art(ok?S.lead===7?"bubble":S.lead===1?"leaf":"flame":"spark");
  c.width=im.width;c.height=im.height;c.className="shot";c.getContext("2d").drawImage(im,0,0);
  if(!ok)c.style.animationDirection="reverse";modal.querySelector(".match").append(c);c.onanimationend=()=>c.remove();
  modal.querySelector(ok?".foe":".ally").animate([{opacity:1},{opacity:.15},{opacity:1}],{duration:310,delay:280,iterations:2});
 }
}
function capture(){
 const n=fight.n;
 if(!S.hp||!S.bag.ball||fight.hp!==1||S.owned.includes(n))return;
 S.bag.ball--;S.owned.push(n);S.exp[n]=0;S.exp[S.lead]+=15;hud();sound("power-up");
 combat(`<h3>Đã thu phục ${species[n]}!</h3><p>+15 EXP cho ${species[evolved()]}. Bạn có thể chọn thành viên mới trong đội hình.</p><div class="menu">${button("Về bản đồ","close")}${button("Đội hình","team","primary")}</div>`);
 if(withArt&&!S.calm){
  const el=modal.querySelector(".match");el.insertAdjacentHTML("beforeend",icon("ball","shot"));paintImages(el);
  el.querySelector(".foe").animate([{opacity:1},{opacity:0,scale:.1}],{duration:250,delay:350,fill:"forwards"});
 }
}
function heal(){S.hp=S.max;hud();sound("power-up");panel("Trạm hồi sức",`<div class="card">${leadInfo()}</div><p>${species[evolved()]} đã hồi phục toàn bộ HP và có thể tiếp tục hành trình.</p><div class="menu">${button("Về bản đồ","close")}${button("Đến bãi đấu","grass","primary")}</div>`);}
function npc(j){
 const msgs=[inLobby?"Chọn biển tên màu vàng để tiếp tục khu đang học.":"Bấm vào nhà có dấu chấm than để đến nơi nhận nhiệm vụ.","Mỗi khu có ba nhà học. Cứ bốn bài, bạn sẽ chuyển sang nhà tiếp theo.","Vào bãi cỏ để thử một câu hỏi. Đối thủ còn 1 HP thì dùng Poké Ball.","Bấm vào bản đồ nhỏ dưới góc phải để thăm một vùng khác.","Kẹo trong túi giúp bạn đồng hành tăng 30 EXP. Bạn có thể nhặt thêm trên đường."];
 panel("Người dân · "+loc().name,`<div class="card">${icon("guide","portrait")}<p>${msgs[j%msgs.length]}</p></div><div class="menu">${button("Đã hiểu","close")}${button("Xem các vùng","atlas","primary")}</div>`);
}
function homeRoom(hall=false){
 if(!withArt){quests();return;}
 panel(hall?"Nhà của Hoàng":"Phòng của Hoàng",`<canvas id="homepic" class="pic"></canvas><p>${hall?"Mẹ dặn Hoàng tìm giáo sư An ở dãy nhà mái cam phía bắc cảng.":"Một ngày mới ở cảng Java. Xuống tầng trệt để lên đường gặp giáo sư An."}</p><div class="menu">${button("Ra cảng","outside")}${button(hall?"Đi gặp giáo sư":"Xuống tầng",hall?"toProf":"stairs","primary")}</div>`);
 const c=$("homepic"),f=hall?frame("oak",416,24,192,144,false):frame("oak",632,24,176,144,false);
 c.width=f.width;c.height=f.height;const g=c.getContext("2d");g.drawImage(f,0,0);g.drawImage(frame("p",25,42,16,32,"orange"),hall?96:32,hall?96:79);if(hall)g.drawImage(frame("npc",9,342,16,24,"orange"),32,71);
}
function visit(j){
 const d=loc().doors[j],kind=d[2];face=1;sound("menu-1");
 if(typeof kind==="number"){if(kind===targetLesson()&&step()<12)taskPanel(goalIndex());else chapter(kind);return;}
 if(kind==="travel")atlas();
 else if(kind==="home")homeRoom();
 else if(kind==="arena")startFight();
 else if(kind==="prof")team(true);
 else if(kind==="gift")rewards();
 else if(kind==="journal")quests();
 else if(kind==="bike"){autoRun=!autoRun;notify(autoRun?"Đã bật chạy nhanh.":"Đã tắt chạy nhanh.");}
 else control(kind);
}
function actions(key,value,n){
 switch(key){
 case "lobby":enterLobby(!inLobby);return;
 case "campus":goCampus(n);return;
 case "current":{
  if(S.claim.size){rewards();return;}
  const {phase,next}=studyFocus();
  if(!next){atlas();return;}
  if(step()>=12||current().n>phase.last)changeRegion(next.site);
  goDoor(targetLesson());return;
 }
 case "quests":quests();return;
 case "schedule":schedulePanel();return;
 case "study":{
  const t=PayCourse.tasks[n];
  if(!t)return;
  if(inLobby||S.area!==t.site)changeRegion(t.site);
  taskPanel(n);return;
 }
 case "reviews":reviewsPanel();return;
 case "review":reviewForm(n);return;
 case "review-save":saveReview(n);return;
 case "review-export":exportReview();return;
 case "chapter":chapter(n);return;
 case "source":{
  const w=PayCourse.weeks[n-1];
  if(!w)return;
  if(inLobby||S.area!==w.site)changeRegion(w.site);
  chapter((n-1)%3);return;
 }
 case "recall":recallPanel(n);return;
 case "mark-recall":{
  if(!PayCourse.weeks[n-1])return;
  const mask=[0,1,2].reduce((m,i)=>m+($("skill"+i).checked?1<<i:0),0);
  S.recall??={};S.recall[n]={mask,at:today()};saveState();recallPanel(n);return;
 }
 case "task":taskPanel(n);return;
 case "test":if(PayCourse.tasks[n].n<=studyFocus().phase?.last&&readEvidence(n))ask(n);return;
 case "pick":pick(n);return;
 case "claim":claim(n);return;
 case "rewards":rewards();return;
 case "profile":profile();return;
 case "team":team();return;
 case "prof":team(true);return;
 case "first":if(S.area!==0)changeRegion(0);goDoor(0);return;
 case "lead":{
  const firstPick=!S.chosen;
  if(![1,4,7,...S.owned].includes(n))return;
  if(!S.chosen&&!S.done.size&&S.owned.length===1)S.owned=[n];
  if(!S.owned.includes(n))S.owned.push(n);S.exp[n]??=0;S.lead=n;S.chosen=true;hud();sound("power-up");closePanel();if(firstPick&&withArt)enterLobby();notify(`${species[evolved()]} đi cùng Hoàng!`);return;
 }
 case "bag":bag();return;
 case "shop":bag(true);return;
 case "buy":case "use":itemAction(value,key==="buy");return;
 case "heal":heal();return;
 case "home":if(S.area!==0)changeRegion(0);goDoor(loc().doors.findIndex(d=>d[2]==="home"));return;
 case "stairs":homeRoom(true);return;
 case "outside":closePanel();return;
 case "toProf":if(inLobby||S.area!==0)changeRegion(0);goDoor(loc().doors.findIndex(d=>d[2]==="prof"));return;
 case "fight":startFight();return;
 case "strike":strike();return;
 case "hit":hit(n);return;
 case "combat":battleMenu();return;
 case "catch":capture();return;
 case "potion":if(S.bag.potion&&S.hp<S.max){S.bag.potion--;S.hp=Math.min(S.max,S.hp+2);hud();battleMenu();}return;
 }
}
