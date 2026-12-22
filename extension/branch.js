"use strict";
// The branch map: region, chapter, lesson, then six steps from easy to hard. With the picture pack the
// branches lie on the six original maps. Without it a drawn tree stands in. Which branch is open lives
// only in this tab. What the learner writes goes to the shared save.
const PayTree=(()=>{
 const B=PayBranches,{tasks,weeks}=PayCourse,byId=PayStudy.tasks;
 const V={r:-1,c:0,t:"",leaf:"",hint:{},deep:{}};
 const leaves=[["guess","Đoán thử","Ghi dự đoán trước khi xem gì",1],["hint","Xem mẫu","Mở từng gợi ý hoặc cả bài mẫu",1],["build","Tự làm","Dựng trên máy của bạn",2],["verify","Kiểm chứng","Thử làm hỏng, lưu kết quả chạy",3],["teach","Giảng lại","Tự trả lời rồi mới xem đáp án",3],["deep","Đào sâu","Rẽ sang kiến thức liên quan",4]];
 const level=n=>`<span class="lv d${n}"><svg viewBox="0 0 15 3" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${[0,1,2,3].map(i=>`<path class="${i<n?"on":""}" d="M${4*i} 0h3v3h-3z"/>`).join("")}</svg> ${["Dễ","Vừa","Khó","Nâng cao"][n-1]}</span>`;
 const opened=()=>modal.open&&modal.classList.contains("branch");
 const small=matchMedia("(max-width:1239px),(max-height:530px)");
 const esc=escapeText,part=s=>modal.querySelector(s);
 const row=t=>S.learning.records[t.id]||{};
 const days=t=>Math.round((Date.parse(PayStudy.dueOn(B.rep(S,t)))-Date.parse(today()))/864e5);
 const act=(id,open,cls,text)=>`<button type="button" class="${cls}" data-action="branch:${id}" data-id="${id}" aria-expanded="${open}">${text}</button>`;
 const key=(label,action,cls="btn",more="")=>`<button type="button" class="${cls}" data-action="${action}" data-id="${action}" ${more}>${label}</button>`;
 const mark=([text,cls=""])=>`<span class="mark ${cls}">${text}</span>`;

 function chapterState(n){
  const rows=weeks[n-1].rows,k=rows.filter(t=>B.known(S,t)).length,late=rows.filter(t=>B.due(S,t,today())).length;
  if(late)return [`↻ ${late} mục đến lúc ôn`,"due"];
  if(rows.every(t=>B.firm(S,t)))return ["★ Vững"];
  if(rows.every(t=>B.proven(S,t)))return ["✓ Làm được"];
  if(k===4)return ["✓ Đã xong 4/4"];
  if(k||rows.some(t=>S.learning.records[t.id]))return [`◆ Đang khám phá · ${k}/4`];
  const lack=B.missing(S,n);
  return lack.length?["○ Nên biết trước "+lack.map(([c])=>c).join(", "),"pre"]:["◇ Sẵn sàng"];
 }
 function lessonState(t){
  if(B.due(S,t,today()))return ["↻ Đến lúc ôn","due"];
  const i=taskIndex(t);
  if(S.claim.has(i))return ["✓ Chờ nhận thưởng"];
  if(B.proven(S,t))return [(B.firm(S,t)?"★ Vững":"✓ Đã tự kiểm")+` · ôn sau ${days(t)} ngày`];
  if(S.done.has(i))return ["✓ Đã xong"];
  return S.learning.records[t.id]?["◆ Đang khám phá"]:["◇ Chưa mở","pre"];
 }

 /* Lessons and steps are pixel sprites, lit from the top left like those of the maps.
    A letter is a colour, a dot stays empty, equal letters side by side become one rectangle. */
 const tint={K:"#182038",W:"#f8f8f8",Y:"#f8d848",y:"#fff0a0",O:"#d89020",G:"#b8c4d0",g:"#788ca0",B:"#4080d0",b:"#285098",P:"#f07090",p:"#ffc0d0",R:"#e84838",r:"#a02030",M:"#90f0c8",m:"#48b890",L:"#e8fcff",U:"#70d0f8",u:"#3080c8",T:"#b87840",t:"#805028",Z:"#0a152659",
  1:"var(--l)",2:"var(--c)",3:"var(--d)",4:"var(--el)",5:"var(--e)",6:"var(--ed)",7:"var(--fl)",8:"var(--f)",9:"var(--fd)"};
 function pixels(rows,cls){
  const runs={};
  rows.forEach((row,y)=>{for(const {0:run,index:x} of row.matchAll(/([^.])\1*/g))runs[run[0]]=(runs[run[0]]||"")+`M${x} ${y}h${run.length}v1h-${run.length}z`;});
  return `<svg class="px ${cls}" style="--w:${rows[0].length};--h:${rows.length}" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${Object.entries(runs).map(([c,d])=>`<path fill="${tint[c]}" d="${d}"/>`).join("")}</svg>`;
 }
 // A coin with its thickness and shadow. The first p percent of its rim are lit, clockwise from the top.
 function coin(n,rim,p=100){
  const c=(n-1)/2,r=n/2+.1,face=r-1-rim;
  return pixels(Array.from({length:n+4},(_,y)=>Array.from({length:n},(_,x)=>{
   const u=x-c,v=y-c,d=Math.hypot(u,v),low=Math.hypot(u,v-2),slant=(u+v)/n;
   if(d<=face)return d>face-1.6&&Math.abs(slant)>.2?slant<0?"7":"9":"8";
   if(d<=r-1)return ((Math.atan2(u,-v)/Math.PI*50+100)%100<p?"213":"546")[slant<-.38?1:slant>.38?2:0];
   if(v>0&&low<=r-1)return "3";
   return Math.min(d,low,Math.hypot(u,v-1))<=r?"K":Math.hypot(u*1.1,(v-c+1)*2.6)<=c+1?"Z":".";
  }).join("")),"coin");
 }
 const sprites={
  guess:"....KKKK.... ..KKyyYYKK.. .KyWWYYYYOK. .KyWYYYYYOK. KyWYYYYYYYOK KyYYYYYYYYOK KYYYYYYYYOOK .KYYYYYYOOK. ..KOYYYOOK.. ...KGGGgK... ...KWGGgK... ....KKKK....",
  hint:"............ .KKKK..KKKK. KWWWWKKWWWWK KWggWGGWggWK KWWWWGGWWWWK KWggWGGWggWK KWWWWGGWWWWK KWggWGGWggWK KWWWWGGWWWWK KBBBBGGBBBBK .KKKKbbKKKK. .....KK.....",
  build:".KKKKKKKK... KGWWWGGGgKK. KGGGGGGGggGK KgGGGGGggggK .KKKKTTKKKK. ....KTtK.... ....KTtK.... ....KTtK.... ....KTtK.... ....KTtK.... ....KttK.... ....KKKK....",
  verify:"...KKKKKK... ...KWWGGK... ....KWGK.... ....KWGK.... ....KWGK.... ...KWWWGK... ...KWWWGK... ..KPpPPPrK.. ..KpPPPPrK.. .KpPPpPPPrK. .KPPPPPPrrK. .KKKKKKKKKK.",
  teach:"............ .KKKKKKKKKK. KWWWWWWWWWWK KWWWWWWWWWGK KWggWggWggGK KWggWggWggGK KWWWWWWWWWGK KWGGGGGGGGGK .KKKWWKKKKK. ...KWWK..... ...KWK...... ...KK.......",
  deep:"............ ..KKKKKKKK.. .KLWLUUUUuK. KLWLLUUUUuuK KLLLLUUUuuuK KUUUUUUuuuuK .KULUUUuuuK. ..KULUUuuK.. ...KUUUuK... ....KUuK.... .....KK..... ............",
  "✓":"..KKKKK.. .KMMMMMK. KMMMMMKMK KMMMMKKMK KMKMKKMMK KMKKKMMMK KmMKMMMmK .KmmmmmK. ..KKKKK..",
  "★":".....K..... ....KyK.... ....KyK.... KKKKyYYKKKK KyyyYYYYYOK .KyYYYYYOK. ..KYYYYOK.. ..KYYYYOK.. .KYYOKYYOK. .KYOK.KYOK. .KKK...KKK.",
  "↻":"...KKKKK... ..KRRRRRK.. .KRRWWWRRK. KRRWRRRWWWK KRWRRRRWWWK KRWRRRWWWWK KRWRRRRRRrK KRRWRRRWRrK .KRRWWWRrK. ..KrrrrrK.. ...KKKKK...",
  down:"KKKKKKKKKKKKK KyyyYYYYYYYOK .KyYYYYYYYOK. ..KYYYYYYOK.. ...KYYYYOK... ....KYYOK.... .....KOK..... ......K......",
  shine:"..W.. ..W.. WWWWW ..W.. ..W.."};
 const sprite=(name,cls)=>pixels(sprites[name].split(" "),cls);
 // Four corners around the lesson or step that asks for attention, in two frames.
 const corners=n=>`<svg class="px aim" style="--w:${n};--h:${n}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${[2,3].map(o=>`<g>${[0,90,180,270].map(a=>`<path transform="rotate(${a} ${n/2} ${n/2})" d="M-${o} -${o}h6v2h-4v4h-2z"/>`).join("")}</g>`).join("")}</svg>`;
 const disc=(s,lv,done,on)=>`<b class="disc d${lv}">${coin(22,2)}${sprite(s,"icon")}${on?corners(22):""}${done?sprite("✓","badge"):""}</b>`;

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
 function ground(grove){
  const cv=grove.querySelector(".ground"),narrow=grove.clientWidth<800,k=narrow?3:4,W=cv.width=Math.ceil(grove.clientWidth/k),H=cv.height=Math.ceil(grove.clientHeight/k),g=cv.getContext("2d");
  let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  const fill=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h);};
  fill("#74c69a",0,0,W,H);
  for(let i=0;i<W*H/50;i++)fill(rnd()<.5?"#66b98c":"#86d3a8",rnd()*W,rnd()*H,2,1);
  const spots=(narrow?tallSpots:wideSpots).map(([x,y])=>[x*W/100,y*H/100]),mid=[W/2,H*(narrow?.5:.49)];
  const road=(x1,y1,x2,y2,s,c)=>fill(c,Math.min(x1,x2)-s/2,Math.min(y1,y2)-s/2,Math.abs(x1-x2)+s,Math.abs(y1-y2)+s);
  for(const [s,c] of [[15,"#d9b86c"],[12,"#f3dfa2"]])for(const [x,y] of spots){road(x,y,x,mid[1],s,c);road(x,mid[1],mid[0],mid[1],s,c);}
  for(let i=0;i<W*H/900;i++){const x=rnd()*W,y=rnd()*H;if(Math.abs(y-mid[1])<9)fill("#e3c67d",x,y,2,1);}
  // Shoreline
  for(let x=0;x<W;x++){const d=5+3*Math.sin(x/9)+2*Math.sin(x/4),b=H-d;fill("#f3dfa2",x,b-3,1,3);fill("#4f8fd8",x,b,1,d+1);if(x%7<3)fill("#a9d2ff",x,b+2+(x%2),1,1);}
  const clear=(x,y)=>Math.abs(y-mid[1])>13&&spots.every(([a,b])=>Math.abs(a-x)>(narrow?26:36)||Math.abs(b-y)>(narrow?30:34))&&spots.every(([a])=>Math.abs(a-x)>12)&&y<H-20;
  const trees=[];
  for(let i=0;i<W*H/170;i++){const x=rnd()*W,y=rnd()*H;if(clear(x,y))trees.push([x,y]);}
  trees.sort((a,b)=>a[1]-b[1]).forEach(([x,y],i)=>{
   if(i%5===0){fill(["#e35b5b","#fff","#ffcd54"][i%3],x,y,2,2);fill("#3f8f63",x,y+2,1,2);return;}
   fill("#3a7d584d",x-6,y+4,12,3);fill("#6b4a2f",x-1,y+1,3,5);
   fill("#2f7a52",x-6,y-7,12,9);fill("#2f7a52",x-4,y-11,8,4);fill("#4ba06f",x-5,y-7,6,4);fill("#4ba06f",x-3,y-10,4,3);
  });
  return narrow?tallSpots:wideSpots;
 }
 // Buttons shared by the desk and the first column of the drawn tree.
 function regions(){
  return locations.map((l,i)=>{
   const list=tasks.filter(t=>t.site===i),late=list.filter(t=>B.due(S,t,today())).length;
   return `<li style="--i:${i}">${act("r"+i,opened()&&V.r===i,"region",`${house(i)}<span><b>${l.name}</b><span class="q">${B.regionHook[i]}</span><small>${late?`↻ ${late} mục nên ôn`:"3 chương · "+list.filter(t=>B.known(S,t)).length+"/12"}</small></span>`)}<div class="sub"></div></li>`;
  }).join("");
 }
 const map=()=>`<section class="grove" aria-label="Bản đồ sáu vùng"><canvas class="ground" aria-hidden="true"></canvas><ul class="tree">${regions()}</ul></section>`;
 function paint(root){
  for(const grove of root.querySelectorAll(".grove")){
   if(!grove.clientWidth||!grove.querySelector(".ground"))continue;
   const spots=ground(grove);
   grove.querySelectorAll(".region").forEach((b,i)=>{b.style.setProperty("--x",spots[i][0]+"%");b.style.setProperty("--y",spots[i][1]+"%");});
  }
 }

 const step=g=>Math.min(92,g.clientHeight/6);
 function draw(depth=0){ // depth is the level that has just opened, so only that part moves
  if(!opened())return;
  const focus=document.activeElement?.dataset?.id;
  if(withArt)chart(depth);else tree(depth);
  if(focus)part(`[data-id="${CSS.escape(focus)}"]`)?.focus({preventScroll:true});
  if(!withArt)wire();
 }
 const onward=main=>`<h3>Đi tiếp</h3>`+nextSteps().map((r,i)=>button(`<small>${r.why}</small>${esc(r.label)}`,"suggest:"+i,"btn"+(main&&!i?" main":""))).join("");
 function tree(depth){
  const g=part(".grove"),scrolls=[...modal.querySelectorAll(".limbs,.twigs,.spray")].map(e=>[e.className.split(" ")[0],e.scrollTop]);
  g.classList.toggle("open",V.r>=0);
  g.style.setProperty("--step",step(g)+"px");
  g.querySelectorAll(".tree>li").forEach((li,i)=>{
   li.firstElementChild.setAttribute("aria-expanded",V.r===i);
   li.lastElementChild.innerHTML=V.r===i?limbs(i,depth):"";
  });
  for(const [c,y] of scrolls){const e=part("."+c);if(e)e.scrollTop=y;}
  part(".onward").innerHTML=onward(!V.leaf);
 }

 /* The six original maps: a house is the root of a branch, its four lessons stand along the road from its door */
 // The lesson of this region that comes first in the shared list of next steps.
 const goal=()=>nextSteps().map(n=>byId.get(n.action.split(":")[1])).find(t=>t?.site===S.area);
 // What is on record, in percent: a guess, a run and its check, then teaching it back.
 const share=t=>{const R=S.learning.records[t.id];return B.known(S,t)?100:(R?.guess?25:0)+(S.proof[taskIndex(t)]?50:0)+(R?.rep?.step>0?25:0)||(R?8:0);};
 function nodes(r,j,depth){ // depth is given in the dialog only, where the open lesson unfolds
  const next=goal(),all=locations[r].nodes;
  return all.slice(j*4,j*4+4).map(([x,y,name],i)=>{
   const at=j*4+i,t=tasks[r*12+at],open=depth!==undefined&&V.t===t.id,[state,late]=lessonState(t),known=B.known(S,t);
   const gold=B.proven(S,t),due=late==="due",first=t===next&&!open;
   // The arrow needs free ground: it must not cover the lesson above.
   const arrow=first&&!all.some(([a,b])=>b<y&&y-b<5&&Math.abs(a-x)<3);
   return `<button type="button" class="node b${j} ${gold?"gold":known?"done":""} ${due?"due":""} ${first?"next":""}" data-at="${at}" data-id="${t.id}" data-action="branch:${t.id}" title="${B.code(t)} · ${esc(t.name)}" aria-expanded="${open}">${coin(20,3,share(t))}<b>${i+1}</b>${gold?sprite("shine","shine"):""}${open||due||first?corners(20):""}${known||due?sprite(state[0],"badge"):""}${arrow?sprite("down","down"):""}<span>${name}<em>, ${B.code(t)}, ${state.slice(2)}${t===next?", bài gợi ý":""}</em></span></button>${open?fan(t,j,depth):""}`;
  }).join("");
 }
 // Square beads lead from the lesson to a step. Once the step is done they close up into a golden line.
 function ray(x,y,state){
  const n=Math.round(Math.hypot(x,y)/(state==="got"?1.4:6)),box=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h-${w}z`;
  const beads=Array.from({length:n},(_,i)=>{const s=(i+1)/(n+1);return [Math.round(x*s*(.6+.4*s))-1,Math.round(y*s*(2-s))-1];}),fill=list=>list.map(([x,y])=>box(x,y,2,2)).join("");
  return `<g class="${state}"><path d="${beads.map(([x,y])=>box(x-1,y,4,2)+box(x,y-1,2,4)).join("")}"/><path d="${fill(beads)}"/>${state==="next"?[0,1,2].map(j=>`<path style="--j:${j}" d="${fill(beads.filter((_,i)=>i%3===j))}"/>`).join(""):""}</g>`;
 }
 function fan(t,j,depth){
  const v=part(".view").getBoundingClientRect(),got=gained(t),px=v.height<480?2:3,k=22*px,dx=Math.min(168,(v.width-8)/3),dy=Math.min(124,v.height/2-k/2-50);
  const next=leaves.findIndex(([s])=>!got[s]),had=V.had?.[0]===t.id?V.had[1]:got;
  V.had=[t.id,got];V.fan=[dx+62,dy+k/2+50];
  // Places in sprite pixels, so a step never sits between two of them.
  const at=leaves.map((l,i)=>[Math.round((i%3-1)*dx/px),Math.round((i<3?-dy:dy)*(i%3===1?1:.8)/px)]),state=i=>got[leaves[i][0]]?"got":i===next?"next":"";
  return `<div class="fan b${j} ${depth===3?"new":""}" data-at="${taskIndex(t)%12}" role="group" aria-label="Sáu bước từ dễ đến khó" style="--px:${px}px;--room:${Math.floor(dx-4)}px"><svg class="rays" viewBox="0 0 1 1" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${at.map((p,i)=>ray(...p,state(i))).join("")}</svg>${leaves.map(([s,name,,lv],i)=>
   `<button type="button" class="kid ${i<3?"up":""} ${state(i)} ${got[s]&&!had[s]?"won":""}" style="--x:${at[i][0]*px}px;--y:${at[i][1]*px}px;--i:${i}" data-action="leaf:${s}" data-id="l-${s}" aria-expanded="${V.leaf===s}">${disc(s,lv,got[s],i===next||V.leaf===s)}<span><strong>${i+1}. ${name}</strong>${level(lv)}${got[s]?"<em>, đã làm</em>":""}</span></button>`).join("")}</div>`;
 }
 function chart(depth){
  const t=byId.get(V.t),card=part(".slate"),top=card.scrollTop;
  part(".field").innerHTML=[0,1,2].map(j=>{
   const n=V.r*3+j+1,h=loc().doors[j][3];
   return `<button type="button" class="tag ${V.c===n?"active":""} ${h<0?"under":""}" data-door="${j}" data-action="branch:c${n}" data-id="c${n}" aria-expanded="${V.c===n}"><em class="b${j}">C${n}</em>${loc().weeks[j]}</button>`+nodes(V.r,j,depth);
  }).join("");
  card.innerHTML=t?lessonCard(t,depth):chapterCard(weeks[V.c-1]);
  card.scrollTop=depth?0:top;
  look();place();
 }
 const chapterCard=w=>`<h3>${B.hook[w.n-1]}</h3><small>C${w.n} · ${w.title}</small>${mark(chapterState(w.n))}${twigs(w,0)}<div class="onward">${onward(true)}</div>`;
 function lessonCard(t,depth){
  const R=row(t),i=taskIndex(t),got=gained(t),n=leaves.findIndex(([k])=>k===V.leaf),[,name,sub,lv]=leaves[n]||[];
  const go=Math.max(0,leaves.findIndex(([k])=>!got[k]));
  return `${key("‹ Nhánh C"+t.n,"branch:c"+t.n,"btn up")}<h3>${esc(t.name)}</h3><small>${B.code(t)} · ${loc().weeks[(t.n-1)%3]}</small>${mark(lessonState(t))}
  ${n<0?`<p class="ask"><b>${esc((B.special[t.id]||PayNotes[t.id]).ask)}</b></p>${before(t)}
   ${key(`${go?"Học tiếp":"Bắt đầu"} · ${go+1}. ${leaves[go][1]}`,"leaf:"+leaves[go][0],"btn main")}<p class="tip"><small>Số càng lớn càng khó. Không bước nào bị khóa, bạn vào bước nào trước cũng được.</small></p>`
  :`<section class="leaf ${depth===4?"new":""}"><h4>${n+1}. ${name} ${level(lv)}</h4><small>${sub}</small><div class="leafBody">${body[V.leaf](t,R,i)}</div></section>`}
  ${finish(t,i)}${B.proven(S,t)?`<div class="onward">${onward()}</div>`:""}`;
 }
 // Glides the camera so that the open lesson, or the whole branch, fills the screen beside the card.
 function look(){
  const v=part(".view").getBoundingClientRect(),l=loc(),j=(V.c-1)%3,[a,b,,h]=l.doors[j];
  const spots=V.t?[l.nodes[taskIndex(byId.get(V.t))%12]]:[...l.nodes.slice(j*4,j*4+4),[a,b],[a,b-Math.max(h,1)-1]],xs=spots.map(p=>p[0]),ys=spots.map(p=>p[1]);
  const [x0,x1,y0,y1]=[Math.min(...xs)-1.5,Math.max(...xs)+2.5,Math.min(...ys)-1,Math.max(...ys)+2.5];
  const t=V.t?v.height<480?32:48:Math.min(v.width/(x1-x0),v.height/(y1-y0),40); // 32 and 48 keep every map pixel square
  const to={x:Math.round(v.left+v.width/2-(x0+x1)/2*t),y:Math.round(v.top+v.height/2-(V.t?ys[0]+.5:(y0+y1)/2)*t),t},is=[to.x,to.y,t].join();
  if(V.view!==is){V.view=is;aim(to);}
 }
 // Keeps the lessons, the signs in the dialog and the open fan on their tiles while the camera moves.
 function place(){
  const l=loc(),open=opened()&&part(".fan"),off=(x,y,top=8)=>x<8||y<top||x>width-8||y>height-8;
  const put=(e,[x,y])=>{e.style.left=x+"px";e.style.top=y+"px";return [x,y];};
  const [fx,fy]=open?put(open,overhead(...l.nodes[open.dataset.at].slice(0,2).map(v=>v+.5))):[];
  if(opened())part(".grove").style.background=open?`radial-gradient(circle at ${fx}px ${fy}px,#0a193d00 ${Math.round(V.fan[0]*.8)}px,#0a193d99 ${Math.round(V.fan[0]*2)}px)`:"";
  const under=(x,y)=>open&&Math.abs(x-fx)<V.fan[0]+46&&y+46>fy-V.fan[1]&&y-24<fy+V.fan[1];
  for(const e of document.querySelectorAll(".node")){
   const [a,b]=l.nodes[e.dataset.at],at=put(e,overhead(a+.5,b+.5)),mine=e.getAttribute("aria-expanded")==="true";
   e.hidden=!mine&&(e.parentElement.id==="tags"?off(...at):off(...at,64)||under(...at));
   e.classList.toggle("near",nodeAt(x,y)===+e.dataset.at);
  }
  if(opened())for(const e of modal.querySelectorAll(".field .tag")){
   const [a,b,,h,dx=0]=l.doors[e.dataset.door],at=put(e,overhead(a+.5+dx,b-h+.06));
   e.hidden=off(...at,92)||under(at[0],at[1]-34);
  }
  // A sprite pixel is as large as a map pixel, about two on the whole map, and a whole number of screen dots.
  const dots=devicePixelRatio,size=Math.max(1.4,Math.min(cam.t*.09,Math.max(2,cam.t/16))),px=Math.max(1.3,Math.round(size*dots)/dots);
  document.body.style.setProperty("--px",px+"px");
  document.body.classList.toggle("named",cam.t>=17);
  // No room for a lesson's name between two coins three tiles apart: it waits for the pointer or the player.
  document.body.classList.toggle("tight",cam.t*3<px*23+17);
 }

 function limbs(r,depth){
  return `<h3 class="where">${locations[r].name}</h3><ul class="limbs ${depth===1?"new":""}">${weeks.filter(w=>w.site===r).map(w=>
   `<li>${act("c"+w.n,V.c===w.n,"knot",`<b>${B.hook[w.n-1]}</b><small>C${w.n} · ${w.title}</small>${mark(chapterState(w.n))}`)}${V.c===w.n?twigs(w,depth):""}</li>`).join("")}</ul>`;
 }
 function twigs(w,depth){
  const lack=B.missing(S,w.n);
  return `<ul class="twigs ${depth===2?"new":""}">${lack.length?`<li class="aside">Nên biết trước ${lack.map(([c,why])=>`<b>${c}</b> (${why})`).join(", ")}. Bạn vẫn vào học được.<div class="picks">${lack.map(([c])=>key("Xem "+c,"go:"+B.at(c).id)).join("")}</div></li>`:""}
  ${w.rows.map(t=>`<li>${act(t.id,V.t===t.id,"knot",`<b>${esc(t.name)}</b><small>${B.code(t)}</small>${mark(lessonState(t))}`)}${V.t===t.id?spray(t,depth):""}</li>`).join("")}
  <li class="picks">${w.gate?key("Nghiệm thu C"+w.n,"review:"+w.n):""}${key("Tự kiểm chương","recall:"+w.n)}</li></ul>`;
 }
 const bars=t=>V.hint[t.id]??(B.setup.has(B.code(t))?3:0);
 function gained(t){
  const R=row(t),ran=!!S.proof[taskIndex(t)];
  return {guess:!!R.guess,hint:V.hint[t.id]!==undefined,build:ran,verify:ran,teach:R.rep?.step>0,deep:!!V.deep[t.id]};
 }
 function before(t){
  const need=B.needTask[t.id];
  return need&&!B.known(S,B.at(need[0]))?`<p class="aside">Nên biết trước <b>${need[0]}</b> (${need[1]}).</p>`:"";
 }
 const finish=(t,i)=>`<div class="picks last">${key(S.done.has(i)?"Hoàn tác":"Đánh dấu xong",(S.done.has(i)?"undo:":"done:")+i,B.proven(S,t)&&!S.done.has(i)?"btn main":"btn")}${S.claim.has(i)?key("Nhận thưởng","claim:"+i,"btn main"):""}${key("Xem đầy đủ","task:"+i)}</div>`;
 function spray(t,depth){
  const R=row(t),i=taskIndex(t),got=gained(t);
  return `<div class="spray ${depth===3?"new":""}"><div class="sheet"><h3>${esc(t.name)}</h3><small>${locations[t.site].name} › C${t.n} › ${B.code(t)}</small>
  ${before(t)}
  ${leaves.map(([k,name,sub,lv],j)=>{const open=V.leaf===k;
   return `<section class="leaf"><button type="button" class="stem" data-action="leaf:${k}" data-id="l-${k}" aria-expanded="${open}">${disc(k,lv,got[k],open)}<span><b>${j+1}. ${name}</b> ${level(lv)}${got[k]?"<em>, đã làm</em>":""}<small>${sub}</small></span></button>${open?`<div class="leafBody">${body[k](t,R,i)}</div>`:""}</section>`;}).join("")}
  ${finish(t,i)}</div></div>`;
 }
 const table=rows=>`<div class="scroll" tabindex="0" role="group" aria-label="Bảng mẫu"><table><tr>${rows[0].map(c=>`<th>${esc(c)}</th>`).join("")}</tr>${rows.slice(1).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
 const list=rows=>`<ol>${rows.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>`;
 const code=text=>`<pre tabindex="0">${esc(text)}</pre>`;
 const field=(t,name,label,value)=>`<label>${label}<textarea data-note="${t.id}" data-field="${name}" data-id="f-${name}" maxlength="4000">${esc(value)}</textarea></label>`;
 const body={
  guess(t,R){
   const x=B.special[t.id],on=`<div class="picks">${key("Tự làm luôn","leaf:build","btn main")}${key("Xem mẫu trước","leaf:hint")}</div>`;
   if(!x)return `<p><b>${esc(PayNotes[t.id].ask)}</b></p>${field(t,"guess","Dự đoán của bạn, một câu là đủ",R.guess)}<p><small>Bỏ qua được. Dự đoán sẽ hiện cạnh kết quả khi bạn chạy xong.</small></p>${on}`;
   const i=x.options.indexOf(R.guess);
   return `<p><b>${x.ask}</b></p><small>${x.when}</small>${x.options.map((o,j)=>key((i>=0&&j===x.right?"✓ ":"")+o,"guess:"+j,"btn",`aria-pressed="${i===j}"`)).join("")}${i>=0?`<p class="slab" role="status">${i===x.right?"<b>Đoán đúng.</b> ":"<b>Chưa đúng.</b> "}${x.told}</p>${on}`:""}`;
  },
  build(t){
   const x=B.special[t.id];
   return `${x?list(x.steps)+code(x.sql):`<p>${esc(t.build)}</p>`}<div class="picks">${key("Đã làm, sang Kiểm chứng","leaf:verify","btn main")}${key("Đang bí, xem mẫu","leaf:hint")}</div>`;
  },
  verify(t,R,i){
   const p=S.proof[i];
   return `${R.guess?`<p class="slab">Bạn đã đoán: “${esc(R.guess)}”</p>`:""}<p><b>Đạt khi:</b> ${B.special[t.id]?.pass||esc(t.verify)}</p>
   <label>Lệnh đã chạy và kết quả bạn thấy<textarea id="proof" data-proof="${i}" data-id="f-proof" maxlength="4000">${esc(R.draft??p?.reason)}</textarea></label>
   ${key(p?"Cập nhật kết quả chạy":"Lưu kết quả chạy","ran:"+i,"btn main")}<p role="status">${V.warn?"Dán lệnh kèm kết quả, ít nhất 10 ký tự.":p?`<span class="good">✓ Đã lưu ${esc(p.at)}. ${R.rep?.step>0?"Bài này đã tự kiểm xong.":"Còn bước Giảng lại để tự kiểm xong."}</span>`:""}</p>${p&&!(R.rep?.step>0)?key("Sang Giảng lại","leaf:teach"):""}`;
  },
  hint(t){
   const x=B.special[t.id],n=PayNotes[t.id],h=bars(t),names=["Gợi hướng","Khoanh vùng","Gợi cách làm","Lời giải"];
   const text=x?x.hints.map(v=>`<p>${v}</p>`):[`<p>${esc(n.tip)}</p>`,`<p>${esc(n.why)}</p>`,list(n.steps),code(n.code)+table(n.rows)];
   if(x)text[3]+=table(n.rows.slice(0,3));
   return text.slice(0,h+1).map((v,i)=>`<div class="slab"><b>${names[i]}</b>${v}</div>`).join("")+`<div class="picks">${h<3?key(`Mở bậc ${h+2} · ${names[h+1]}`,"hint:next","btn main")+(h<2?key("Mở cả bài mẫu","hint:all"):""):key("Tự làm","leaf:build","btn main")}</div><p><small>Mở gợi ý không bị trừ gì. Thử vài phút rồi hãy mở bậc kế.</small></p>`;
  },
  teach(t,R,i){
   const x=B.special[t.id]||PayNotes[t.id],late=B.due(S,t,today());
   if(R.rep&&!late&&!V.show)return R.rep.step?
    `<p class="good">✓ Đã nhớ được. ${S.proof[i]?`App sẽ mời ôn sau ${days(t)} ngày.`:"Còn kết quả chạy ở bước Kiểm chứng."}</p>`:
    `<p role="status">Không sao. Câu này sẽ quay lại vào ngày mai. Mở Xem mẫu để xem lại.</p>`;
   return `${late?'<p class="mark due">↻ Đến lúc ôn. Nhớ lại trước, đừng mở bài đọc.</p>':""}<p><b>${esc(x.quiz)}</b></p>${field(t,"teach","Trả lời bằng lời của bạn",R.teach)}
   <p>Bạn chắc đến đâu?</p><div class="picks">${["Đoán","Khá chắc","Chắc chắn"].map((v,j)=>key(v,"sure:"+j,"btn",`aria-pressed="${V.sure===j}"`)).join("")}</div>
   ${V.show?`<div class="slab"><b>Đáp án</b><p>${esc(x.answer)}</p></div><div class="picks">${key("Nhớ đúng","recalled:1","btn main")}${key("Chưa đúng","recalled:0")}</div>`:key(V.sure===undefined?"Chọn mức chắc để xem đáp án":"Xem đáp án","reveal","btn main",V.sure===undefined?"disabled":"")}`;
  },
  deep(t){
   const x=B.special[t.id],rows=x?x.deep.map(([a,b,u])=>[a,b,u]):PayLibrary.related(t).slice(0,5).map(n=>[n.title,n.note+" "+n.practice,n.url,n]);
   return rows.map(([a,b,u,n])=>`<div class="slab"><b>${esc(a)}</b><p>${esc(b)}</p><p>${linkOut("Tài liệu gốc",u)}</p>${n?`<div class="picks">${key("Mở bài học","node:"+n.id)}${n.tasks.filter(o=>o.n!==t.n).slice(0,2).map(o=>key(`Cũng dùng ở ${B.code(o)} · ${esc(o.name)}`,"go:"+o.id)).join("")}</div>`:""}</div>`).join("")+"<p><small>Không tính vào điều kiện hoàn thành.</small></p>";
  }
 };
 // Connector pipes of the four-column layout.
 function wire(){
  const svg=part(".wires");svg.innerHTML="";
  if(V.r<0||small.matches)return;
  const g=part(".grove"),o=g.getBoundingClientRect(),on=e=>e.getAttribute("aria-expanded")==="true";
  // A column may still be gliding in. Draw to the place where it stops.
  const still=e=>{const b=e.getBoundingClientRect(),n=e.closest(".new"),dx=n?parseFloat(getComputedStyle(n).translate)||0:0;return {l:b.left-o.left-dx,r:b.right-o.left-dx,y:b.top-o.top+b.height/2};};
  const join=(a,b,lit)=>{const m=Math.round((a.r+b.l)/2);return `<path pathLength="1" class="${lit?"on":""}" d="M${a.r} ${a.y}H${m}V${b.y}H${b.l}"/>`;};
  const knots=s=>[...modal.querySelectorAll(s+">li>.knot")],ch=knots(".limbs"),ts=knots(".twigs"),sheet=part(".sheet");
  const gap=Math.min(56,Math.max(20,innerWidth*.036)),from={r:gap+208,y:o.height/2+(V.r-2.5)*step(g)};
  // Pipes of one column share their first stretch, so the lit one is drawn last.
  const pipes=(a,list)=>[...list].sort((p,q)=>on(p)-on(q)).map(e=>join(a,still(e),on(e))).join("");
  let out=pipes(from,ch);
  const c=ch.find(on),t=ts.find(on);
  if(c)out+=pipes(still(c),ts);
  if(t&&sheet){const b=still(sheet);b.y=Math.max(40,Math.min(o.height-40,still(t).y));out+=join(still(t),b,true);}
  svg.innerHTML=out;
 }

 /* Moving around */
 function show(id,focus=true){
  const e=part(`[data-id="${id}"]`);if(!e)return;
  if(focus)e.focus({preventScroll:true});
  if(withArt)return;
  if(!small.matches){e.scrollIntoView({block:"nearest"});return;}
  const box=part(".inside"),y=e.getBoundingClientRect().top-box.getBoundingClientRect().top;
  if(y<64||y>box.clientHeight*.6)box.scrollTo({top:box.scrollTop+y-72,behavior:S.calm?"auto":"smooth"});
 }
 function ensure(){
  if(opened())return;
  V.view="";
  const field=withArt?`<div class="field"></div><div class="view"></div><section class="sheet slate" aria-label="Nội dung của nhánh"></section></div>`:
   `<canvas class="ground" aria-hidden="true"></canvas><svg class="wires" aria-hidden="true" focusable="false"></svg><nav aria-label="Các nhánh"><ul class="tree">${regions()}</ul></nav></div><section class="onward" aria-label="Gợi ý đi tiếp"></section>`;
  panel("Bản đồ nhánh",`<div class="treeBar"><div class="seek" role="search"><input id="lookup" type="search" placeholder="Tìm: deadlock…" aria-label="Tìm nhánh hoặc kiến thức" autocomplete="off"><div id="hits" hidden></div></div>${key("Sổ manh mối","clues")}</div><div class="grove">`+field,withArt?"branch real":"branch");
  $("lookup").oninput=find;
  paint(modal);
 }
 function reach(site){
  if(withArt){if(inLobby||S.area!==site)changeRegion(site);return;}
  if(S.area===site)return;
  S.area=site;S.seen.add(site);savePlace();hud();
 }
 function openLesson(t,leaf=""){
  PayStudy.visit(S.learning,t.id);hud();
  Object.assign(V,{r:t.site,c:t.n,t:t.id,leaf,show:false,sure:undefined,warn:false});
 }
 // Without an id the tree opens where it was left.
 function open(id="",leaf){
  let depth=0;
  if(id[0]==="r"){Object.assign(V,{r:+id[1],c:0,t:"",leaf:""});depth=1;}
  else if(id[0]==="c"){const n=+id.slice(1);Object.assign(V,{r:weeks[n-1].site,c:n,t:"",leaf:""});depth=2;}
  else if(byId.has(id)){openLesson(byId.get(id),leaf);depth=3;}
  if(withArt&&!V.c){ // the region's own map already shows its branches
   if(id)reach(V.r);
   closePanel();notify(inLobby?"Chọn một vùng để thấy các nhánh.":"Bấm một số trên đường để mở bài.");return;
  }
  if(V.r>=0)reach(V.r);
  ensure();draw(depth);if(id)show(id);
 }
 function close(id){
  if(id[0]==="r")V.r=-1;
  if(id[0]!=="p")V.c=0;
  V.t=V.leaf="";
  if(withArt&&!V.c)closePanel();else{draw();show(id);}
 }
 // On the original map a press on the open lesson folds its step first, and a press on its house folds the lesson.
 const isOpen=id=>withArt?V.t?id===V.t&&!V.leaf:id==="c"+V.c:id==="r"+V.r||id==="c"+V.c||id===V.t;
 function command(name,value){
  const t=byId.get(V.t);
  switch(name){
  case "branch":
   if(opened()&&isOpen(value))close(value);else open(value);
   return true;
  case "go":open(value);$("hits").hidden=true;return true;
  case "again":open(value,"teach");return true;
  case "clues":clues();return true;
  case "leaf":
   V.leaf=V.leaf===value?"":value;V.warn=V.show=false;V.sure=undefined;
   if(value==="deep")V.deep[t.id]=true;
   if(value==="hint")V.hint[t.id]=bars(t);
   draw(4);show("l-"+value);return true;
  case "guess":PayStudy.visit(S.learning,t.id).guess=B.special[t.id].options[+value];hud();draw();return true;
  case "hint":V.hint[t.id]=value==="all"?3:Math.min(3,bars(t)+1);draw();show("l-hint",!document.activeElement?.dataset?.id);return true;
  case "ran":
   V.warn=($("proof")?.value.trim().length||0)<10;
   if(!V.warn){readEvidence(+value);hud();}
   draw();return true;
  case "sure":V.sure=+value;draw();return true;
  case "reveal":V.show=true;draw();part('[data-id="recalled:1"]').focus();return true;
  case "recalled":{
   const r=PayStudy.visit(S.learning,t.id);
   r.rep=PayStudy.grade(r.rep,value==="1",today());
   V.show=false;V.sure=undefined;hud();draw();show("l-teach");return true;
  }
  }
  return false;
 }
 function back(){ // closes the deepest open level
  if(V.leaf){const id="l-"+V.leaf;V.leaf="";draw();show(id);}
  else close(V.t||(V.c?"c"+V.c:"r"+V.r));
 }
 document.addEventListener("keydown",e=>{
  if(!opened()||e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==="Escape"){
   if(!$("hits").hidden){e.preventDefault();$("hits").hidden=true;$("lookup").focus();}
   else if(V.r>=0){e.preventDefault();back();}
   return;
  }
  const id=e.target.dataset?.id;
  if(withArt){
   const kind=[".kid",".node"].find(s=>e.target.matches(s)),down=kind===".kid"?3:1,by={ArrowRight:1,ArrowLeft:-1,ArrowDown:down,ArrowUp:-down}[e.key];
   if(!kind||!by)return;
   const peers=[...modal.querySelectorAll(kind+":not([hidden])")];
   e.preventDefault();peers[peers.indexOf(e.target)+by]?.focus();return;
  }
  if(e.target.tagName!=="BUTTON"||!/^(r\d|c\d+|pay-)/.test(id))return;
  const li=e.target.closest("li"),peers=[...li.parentElement.children].map(x=>x.querySelector(":scope>button[aria-expanded]")).filter(Boolean),i=peers.indexOf(e.target),on=e.target.getAttribute("aria-expanded")==="true";
  let to;
  if(e.key==="ArrowDown")to=peers[i+1];
  else if(e.key==="ArrowUp")to=peers[i-1];
  else if(e.key==="Home")to=peers[0];
  else if(e.key==="End")to=peers.at(-1);
  else if(e.key==="ArrowRight")on?to=li.querySelector(":scope>.sub button[aria-expanded],:scope>ul button[aria-expanded],:scope .leaf button"):e.target.click();
  else if(e.key==="ArrowLeft")on?e.target.click():to=li.parentElement.closest("li")?.querySelector("button[aria-expanded]");
  else return;
  e.preventDefault();if(to)show(to.dataset.id);
 });
 modal.addEventListener("click",e=>{
  if(!opened())return;
  if(!e.target.closest(".seek"))$("hits").hidden=true;
  // The map under the lessons still answers: a chapter's house opens its branch, any other ground leads back to the map.
  if(!e.target.classList.contains("field"))return;
  const j=houseAt((e.clientX-cam.x)/cam.t,(e.clientY-cam.y)/cam.t);
  if(j>=0&&j<3)editState(()=>open("c"+(V.r*3+j+1)));else closePanel();
 });
 modal.addEventListener("close",()=>{if(withArt&&!opened()){V.view="";aim(null);}});

 /* Search and the notebook */
 const plain=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
 let index;
 function find(){
  index??=[...tasks.map(t=>["go:"+t.id,t.name,`${locations[t.site].name} · ${B.code(t)} · ${weeks[t.n-1].title}`,plain([B.code(t),weeks[t.n-1].title,t.build,...PayLibrary.related(t).map(n=>n.title)].join(" ")),plain([t.name,PayNotes[t.id].ask,B.hook[t.n-1]].join(" "))]),
   ...[...PayLibrary.nodes.values()].map(n=>["node:"+n.id,n.title,"Bài đọc trong thư viện",plain(n.note),plain(n.title)])];
  const words=plain($("lookup").value).split(/\s+/).filter(Boolean),h=$("hits");
  h.hidden=!words.length;
  const score=(all,top)=>words.reduce((s,w)=>s+(top.includes(w)?2:all.includes(w)?1:-99),0);
  const rows=index.map(r=>[r,score(r[3],r[4])]).filter(([,s])=>s>0).sort((a,b)=>b[1]-a[1]).map(([r])=>r);
  const pick=(k,n)=>rows.filter(r=>r[0].startsWith(k)).slice(0,n);
  h.innerHTML=[...pick("go",5),...pick("node",3)].map(([action,title,sub])=>`<button type="button" data-action="${action}"><b>${esc(title)}</b><small>${esc(sub)}</small></button>`).join("")||"<p>Chưa thấy nhánh nào khớp. Thử một từ khác.</p>";
 }
 function clues(){
  const seen=S.learning.recent.filter(id=>byId.has(id));
  panel("Sổ manh mối",`<p>Những câu bạn đã mở, điều bạn đoán và kết quả bạn thấy.</p><div class="menu">${button("Bản đồ nhánh","graph","primary")}${button("Đã lưu","saved")}</div>${seen.map(id=>{const t=byId.get(id),R=row(t);
   return `<div class="paper"><b>${esc((B.special[id]||PayNotes[id]).ask)}</b><p>Đoán: ${esc(R.guess)||"chưa ghi"}</p><p>Kết quả chạy: ${esc(S.proof[taskIndex(t)]?.reason)||"chưa có"}</p><p>${lessonState(t)[0]}</p>${button("Quay lại "+B.code(t),"go:"+id)}</div>`;}).join("")||"<p>Chưa có gì. Bấm một tòa nhà để bắt đầu.</p>"}`,"study");
 }
 // After the save changed elsewhere. A field being typed in keeps its caret and its own conflict check.
 function refresh(){if(opened()&&document.activeElement?.tagName!=="TEXTAREA")draw();}
 const writing=()=>!!part("textarea");
 let wait;
 addEventListener("resize",()=>{clearTimeout(wait);wait=setTimeout(()=>{if(!gameReady)return;paint(document);draw();},120);});
 return {open,opened,draw,refresh,writing,map,paint,command,nodes,place,goal,share};
})();
