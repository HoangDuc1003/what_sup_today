
const canvas=$("land"),ctx=canvas.getContext("2d"),modal=$("window");
const species={...PayWorld.species,...Object.fromEntries([Companion,Forge].flatMap(group=>group.names.map((name,i)=>[group.id+i,name])))};
const monster=(n,...args)=>n>=Companion.id?Companion.sprite(n,...args):PayWorld.monster(n,...args);
const icon=(name,cls="")=>!withArt&&!/^(mini|mon|back)1000[1-8]$/.test(name)?"":`<canvas class="pixel ${cls}" aria-hidden="true" data-img="${name}"></canvas>`;
const glyphs={coin:[558,160],shard:[133,135],stone:[158,135],ice:[108,135],gold:[483,185],ribbon:[83,362],mail:[33,244],berries:[8,278],bag2:[8,337],compass:[8,362],glasses:[533,185],case:[108,337],candy:[8,101]};
function graphic(key){
 if(key.startsWith("campus"))return frame("b",...plazaBuildings[+key.slice(6)].slice(2,6));
 if(key.startsWith("villager"))return frame("npc",9,+key.slice(8),16,24,"orange");
 if(key.startsWith("mon"))return monster(+key.slice(3));
 if(key.startsWith("back"))return monster(+key.slice(4),true);
 if(key.startsWith("mini"))return monster(+key.slice(4),false,true);
 if(key in glyphs)return frame("i",...glyphs[key],24,24,"orange");
 if(key.startsWith("land-"))return frame("atlas",32,943,173,130,false);
 return art(key);
}
function paintImages(el){
 for(const e of el.querySelectorAll("canvas[data-img]")){
  const f=graphic(e.dataset.img);e.width=f.width;e.height=f.height;
  e.getContext("2d").drawImage(f,0,0);
 }
}
const playerState=()=>({
 days:[],forge:Forge.restore(),buddy:Companion.restore(),paid:new Set(),completedAt:{},proof:{},reviews:{},recall:{},audit:{},learning:PayStudy.restore(),area:0,coins:180,xp:0,lead:4,hp:3,max:3,bag:{potion:2,candy:1,ball:4},owned:[4],exp:{4:0},done:new Set(),taken:new Set(),claim:new Set(),gift:true,
 zoneStep:[0,0,0,0,0,0],seen:new Set([0]),sound:false,intro:false,chosen:false,calm:matchMedia("(prefers-reduced-motion: reduce)").matches,labels:true,
});
let S=playerState(),gameReady=false;
const loc=()=>locations[S.area],taskFor=(a,k)=>PayCourse.tasks[12*a+k];
const step=()=>S.zoneStep[S.area],targetLesson=()=>Math.floor(taskIndex(PayTree.goal()||current())%12/4);
const current=()=>PayCourse.tasks[goalIndex()];
const palLevel=(n=S.lead)=>Math.min(100,5+Math.floor((S.exp[n]||0)/60));
const evolved=(n=S.lead)=>n===Companion.id?n+S.buddy.form:n===Forge.id?n+S.forge.form:form(n,palLevel(n));
const sound=n=>{if(!S.sound)return;const a=new Audio(SFX[n]);a.volume=.23;a.play().catch(()=>{});};
let flash,cam={x:0,y:0,t:20},lens=20,shot=null,height=0,width=0,zoom=0,desired=1,held="",stepCount=0,fast=false,autoRun=false,walking=null,road=[],dest=null,x=24,y=17,face=0,trail=[23,17],prev=[23,17],direction=0,lastFrame=0,tagsKey="",contextKey="",tipTimer=0;
function notify(message,ms=2200){
 $("message").textContent=message;$("message").classList.add("on");
 clearTimeout(flash);flash=setTimeout(()=>$("message").classList.remove("on"),ms);
}
function stopWalk(){held="";road=[];dest=null;walking=null;syncPos();}
function release(){held="";fast=false;}
function syncPos(){canvas.dataset.zone=inLobby?"lobby":String(S.area);canvas.dataset.tile=`${x},${y}`;}
function resize(){
 lastFrame=0;
 width=canvas.width=innerWidth;height=canvas.height=innerHeight;ctx.imageSmoothingEnabled=false;
 if(!width||!height)return;
 document.body.classList.toggle("short",short());
 if(zoom===0)desired=defaultScale();else desired=focusScale();
 lens=desired;tagsKey="";updateCamera(x,y,true);
}
const narrow=()=>width/height<.95;
// Safari's toolbars leave an iPhone about 660px. The minimap and partner card make room, B and the dock still open them.
const short=()=>width<=680&&height<740&&width<height;
const lift=()=>narrow()&&!zoom&&!short()?Math.min(45,height*.055):0;
function defaultScale(){if(inLobby)return Math.max(5,Math.min(width/(width<850?50:60),height/34));return Math.max(6,Math.min(width/(narrow()?39.5:47.6),height/40.5));}
function focusScale(){return Math.max(defaultScale()*1.72,Math.min(width/16.5,height/14));}
function setZoom(value){
 zoom=value;desired=zoom?focusScale():defaultScale();updateTools();
}
function updateCamera(px,py,snap=false){
 const r=snap||S.calm?1:.24;
 lens=Math.abs(lens-desired)<.05?desired:lens+(desired-lens)*r;
 const t=lens;
 const fit=defaultScale(),f=Math.min(1,Math.max(0,(t/fit-1)/.67));
 const center=inLobby?lobbyCenter():19.4;
 const tx=width/2-t*(24+f*(px+.5-24)),ty=height/2-t*(center+f*(py+.5-center))-lift();
 let goal={x:Math.round(tx),y:Math.round(ty+(inLobby&&!zoom?portraitOffset():0)),t};
 if(shot){
  goal=shot.to||goal;
  const {from}=shot,p=!from||snap||S.calm?1:Math.min(1,(performance.now()-shot.at)/360),k=p*p*(3-2*p);
  if(p<1)goal={x:from.x+(goal.x-from.x)*k,y:from.y+(goal.y-from.y)*k,t:from.t+(goal.t-from.t)*k};
  else shot=shot.to&&{to:shot.to};
 }
 Object.assign(cam,goal);
}
// The branch map borrows the camera to frame the opened branch. Without a target it glides back to the player.
function aim(to){
 if(to||shot)shot={from:{...cam},at:performance.now(),to};
}
// Each branch runs from its chapter's door through its four lessons, along ground the player can walk.
const roads=new Map(),inks=[["#ffa880","#f87850","#b04428"],["#88d4ff","#48a8f8","#2060b0"],["#d0a8ff","#a880f8","#6038b0"]]; // light, body, shade: --l, --c, --d in branch.css
function branchRoad(i,j){ // four stretches, one up to each lesson
 const key=i*3+j;
 if(!roads.has(key)){
  const {doors,nodes}=locations[i];let from=doors[j];
  roads.set(key,nodes.slice(j*4,j*4+4).map(n=>{const way=[from,...route(i,from[0],from[1],n[0],n[1])];from=n;return way;}));
 }
 return roads.get(key);
}
// Stones lead to a lesson still ahead, a paved line to one that has been opened. They are drawn once, at map
// size, so their pixels are the map's own. A phone shrinks the map, there they are twice as thick.
let paths={};
function branchPaths(){
 const q=cam.t<15?2:1,seen=Array.from({length:12},(_,k)=>PayTree.share(taskFor(S.area,k))>0),key=[S.area,q,...seen].join();
 if(paths.key===key)return paths;
 const art=getCanvas(768,640),g=art.getContext("2d"),lines=[];
 for(const [j,[light,body,shade]] of inks.entries()){
  const o=8+(j-1)*3,ways=branchRoad(S.area,j).map(way=>way.map(([a,b])=>[a*16+o,b*16+o])),box=(ink,x,y,w,h)=>{g.fillStyle=ink;g.fillRect(x,y,w*q,h*q);};
  for(const [ink,near,far] of [["#182038",3,3],[shade,2,2],[light,2,1],[body,1,1]])for(const [i,way] of ways.entries())if(seen[j*4+i])
   for(let k=1;k<way.length;k++){const [[x,y],[u,v]]=[way[k-1],way[k]];box(ink,Math.min(x,u)-near*q,Math.min(y,v)-near*q,Math.abs(x-u)/q+near+far,Math.abs(y-v)/q+near+far);}
  const line=ways.flatMap((way,i)=>way.slice(1).flatMap(([x,y],k)=>[...q>1?[]:[[(x+way[k][0])/2,(y+way[k][1])/2]],[x,y]].map(([x,y])=>[x,y,seen[j*4+i]])));
  for(const [x,y,done] of line)if(!done){
   box("#182038",x-3*q,y-2*q,6,4);box("#182038",x-2*q,y-3*q,4,6);box(body,x-2*q,y-2*q,4,4);
   box(light,x-2*q,y-2*q,3,1);box(light,x-2*q,y-2*q,1,3);box(shade,x-q,y+q,3,1);box(shade,x+q,y-q,1,3);
  }
  lines.push(line);
 }
 return paths={key,art,lines,q};
}
// A light hops from the house to the last lesson.
function drawBranches(t){
 const {art,lines,q}=branchPaths();
 ctx.drawImage(art,0,0);
 if(S.calm)return;
 ctx.fillStyle="#fff";
 for(const [j,line] of lines.entries()){
  const at=Math.floor(t/(q*70)+j*14)%(line.length+16);
  for(const k of [0,1,2])if(line[at-k]){ctx.globalAlpha=1-.3*k;ctx.fillRect(line[at-k][0]-2*q,line[at-k][1]-2*q,4*q,4*q);}
 }
 ctx.globalAlpha=1;
}
const nodeAt=(x,y)=>inLobby?-1:loc().nodes.findIndex(([a,b])=>Math.abs(x-a)+Math.abs(y-b)<=1);
function overhead(tx,ty){return [Math.round(cam.x+tx*cam.t),Math.round(cam.y+ty*cam.t)];}
function draw(t){
 requestAnimationFrame(draw);
 if(!width||!height||document.hidden||document.visibilityState!=="visible")return;
 if(!shot?.from&&(modal.open&&lastFrame||!walking&&!held&&!road.length&&lens===desired&&t-lastFrame<75))return;
 lastFrame=t;
 if(!modal.open){
  if(walking&&t>=walking.at+walking.ms){walking=null;land();}
  if(!walking&&!modal.open){
   if(road.length)goStep(...road.shift(),t,true);
   else if(held)manual(held,t);
  }
 }
 const p=walking?Math.min(1,Math.max(0,(t-walking.at)/walking.ms)):1;
 const px=walking?prev[0]+(x-prev[0])*p:x,py=walking?prev[1]+(y-prev[1])*p:y;
 updateCamera(px,py);
 const tempo=S.calm?0:Math.floor(t/220),u=cam.t,scale=u/16;
 ctx.fillStyle="#315ca2";ctx.fillRect(0,0,width,height);
 ctx.save();ctx.translate(cam.x,cam.y);ctx.scale(scale,scale);
 const bg=inLobby?plazaGround():makeLandscape(S.area);
 ctx.drawImage(bg,-PAD*16,-PAD*16);
 if(inLobby)plazaMotion(ctx,tempo);else{drawWeather(t,tempo,false);drawBranches(t);}
 const sprite=(im,b,c,size=1)=>ctx.drawImage(im,Math.round(16*b+8-im.width*size/2),Math.round(16*c+16-im.height*size),Math.round(im.width*size),Math.round(im.height*size));
 for(const [j,[a,b]] of scene().gifts.entries())if(!S.taken.has(S.area+"-"+j)){
  const item=art("ball");sprite(item,a,b-.04-(S.calm?0:Math.sin(t/360+j)*.065),.81);
 }
 const pals=[];
 for(const a of Residents.still())pals.push([monster(a.n,false,true,(tempo+a.n)%2),a.x,a.y+.08,1+tierOf(a.n)/10,a]);
 Residents.draw(t,pals);
 const dx=walking?trail[0]+(prev[0]-trail[0])*p:prev[0],dy=walking?trail[1]+(prev[1]-trail[1])*p:prev[1];
 const followerDir=Object.values(vectors).find(([a,b])=>trail[0]+a===prev[0]&&trail[1]+b===prev[1])?.[2]??face;
 const stride=walking&&!S.calm?Math.min(3,Math.floor(p*4)):0;
 if(S.lead)pals.push([monster(evolved(),false,true,S.lead===Forge.id?stride:tempo%2,walking?followerDir:face),dx,dy+.12,1.15]);
 const step=walking&&p<.83?direction:1;
 const red=frame("p",(walking?.running?68:8)+17*step,42+face*33,16,32,"orange");
 pals.push([red,px,py,cam.t<15?1.7:1.32]);
 pals.sort((a,b)=>a[2]-b[2]);
 for(const [im,a,b,s,resident] of pals){
  ctx.fillStyle="#23333842";ctx.beginPath();ctx.ellipse(a*16+8,b*16+14,8,2.7,0,0,Math.PI*2);ctx.fill();
  if(resident?.guest)Residents.aura(ctx,a,b,resident.n,t);
  sprite(im,a,b,s);if(resident)Residents.marker(ctx,resident,t);
 }
 if(road.length&&dest){
  const end=road[road.length-1];ctx.fillStyle="#fff4bc8a";ctx.fillRect(end[0]*16+1,end[1]*16+8,14,6);
  for(let j=0;j<road.length;j+=2){const [a,b]=road[j];ctx.fillStyle="#fff3bd";ctx.fillRect(a*16+7,b*16+11,3,3);}
 }
 if(!inLobby)drawWeather(t,tempo,true);
 ctx.restore();
 locateTags(px,py);
}
function drawWeather(t,tick,front){
 const type=loc().type;if(S.calm)return;
 if(!front){
  if(type==="port"||type==="isle"||type==="canal"){
   const water=type==="port"?[[-4,4],[2,9],[5,13],[7,6],[1,28],[10,12],[14,13],[18,13],[13,31],[7,35],[19,37],[30,37],[40,34],[44,32],[47,36],[34,25],[-9,17],[53,37]]:type==="isle"?[[4,30],[11,37],[1,8],[22,37],[32,39],[5,36]]:[[3,16],[35,1],[2,17],[42,2]];
   for(let j=0;j<water.length;j++){
    const [a,b]=water[j],n=((tick+j*9)%15);if(n>3)continue;
    ctx.globalAlpha=.76;ctx.fillStyle="#e9ffff";ctx.fillRect(a*16+6-n,b*16+7,n*2+2,1);ctx.fillRect(a*16+6,b*16+7-n,1,n*2+1);ctx.globalAlpha=1;
   }
  }
  return;
 }
 if(type==="ice"||type==="ember"){
  const hot=type==="ember";
  ctx.fillStyle=hot?"#ffe4a2":"#ffffff";ctx.globalAlpha=.87;
  for(let i=0;i<150;i++){
   const a=(i*311+Math.sin(2*i+t/1350)*20)%1420-320;
   const b=(i*43+t/(hot?22:34)*(1+i%4*.2))%822;
   ctx.fillRect(Math.floor(a),Math.floor(hot?712-b:b-79),i%3?2:3,hot?4:2);
  }
  ctx.globalAlpha=1;
 }
}
function setTags(){
 if(inLobby){$("tags").innerHTML=lobbyTags();tagsKey="";locateTags(x,y);return;}
 const goal=step()<12&&targetLesson();
 $("tags").innerHTML=scene().doors.map((d,j)=>{
  const on=d[2]===goal;
  const kind=d[2],eligible=typeof kind==="number"||["prof","shop","travel","heal"].includes(kind);
  return `<button type="button" class="tag ${on?"active":""} ${eligible?"main":""}" aria-label="${j<3?"C"+(S.area*3+j+1)+" ":""}${titleFor(S.area,d)}" data-action="door:${j}">${on?'<b>!</b>':""}${j<3?`<em class="b${j}">C${S.area*3+j+1}</em>`:""}<span>${titleFor(S.area,d)}</span></button>`+(j<3?PayTree.nodes(S.area,j):"");
 }).join("")+`<div id="you" aria-hidden="true"></div>`;
 tagsKey="";locateTags(x,y);
}
function locateTags(px,py){
 const key=[S.area,cam.x,cam.y,cam.t.toFixed(1),x,y,S.labels,zoom,inLobby].join("|");
 if(key!==tagsKey){
  tagsKey=key;
  if(!inLobby)PayTree.place();
  const labels=$("tags").querySelectorAll(".tag");
  const compact=cam.t<13,rows=scene().doors.map(([a,b,type,h,offset=0],j)=>{
   const e=labels[j],[left,top]=overhead(a+.5+offset,b-(compact&&!inLobby?Math.min(h,5):h)+.06),near=Math.abs(a-x)+Math.abs(b-y)<4;
   e.classList.toggle("under",h<0);e.classList.toggle("near",near);
   e.hidden=left<16||left>width-16||top<12||top>height+10||!(e.classList.contains("active")||near||S.labels&&e.classList.contains("main")&&(!compact||typeof type==="number"||type==="shop"||type==="travel"));
   return [e,left,top];
  });
  // A sign beside the app rail or the chips slides clear of them.
  const [rail,chips]=["apps","utilities"].map(id=>$(id).getBoundingClientRect()),half=rows.map(([e])=>e.offsetWidth/2+6);
  rows.forEach(([e,left,top],j)=>{
   const beside=r=>top>r.top&&top-26<r.bottom;
   if(beside(rail))left=Math.max(left,rail.right+half[j]);
   if(chips.left>width*.7&&beside(chips))left=Math.min(left,chips.left-half[j]);
   e.style.left=left+"px";e.style.top=top+"px";
  });
 }
 const mark=$("you");
 if(mark){
  const [a,b]=overhead(px+.5,py-(cam.t<15?1.8:1.18));mark.style.transform=`translate(${a}px,${b}px)`;
 }
 const closest=scene().doors.findIndex(([a,b])=>Math.abs(x-a)+Math.abs(y-b)<=1);
 const node=closest<0?nodeAt(x,y):-1,guest=closest<0&&node<0&&Residents.nearest(x,y,1.6);
 const found=node>=0?loc().nodes[node][2]:guest&&guest.name+(guest.guest?" · "+tiers[tierOf(guest.n)]:""),c=closest>=0?String(closest):found||"";
 if(contextKey!==S.area+"/"+c){contextKey=S.area+"/"+c;
  $("context").innerHTML=found?`<button data-action="interact"><b>E</b> ${found}</button>`:c?`<button data-action="${inLobby?"region":"door"}:${c}"><b>E</b> ${inLobby?"Vào "+plazaLabel(+c):titleFor(S.area,scene().doors[c])}</button>`:"";
 }
}
function goStep(nx,ny,t,auto){
 const diff=Object.values(vectors).find(([dx,dy])=>x+dx===nx&&y+dy===ny);
 if(!diff||!checkFloor(inLobby?-1:S.area,nx,ny)){stopWalk();return;}
 face=diff[2];trail=prev;prev=[x,y];x=nx;y=ny;direction=2-direction;
 const running=fast||auto||autoRun;
 walking={at:t,ms:S.calm?26:running?78:142,running};syncPos();
}
function manual(k,t){
 const [dx,dy,dir]=vectors[k];face=dir;
 if(checkFloor(inLobby?-1:S.area,x+dx,y+dy))goStep(x+dx,y+dy,t,false);
 else if(k==="u"){
  const d=scene().doors.findIndex(([a,b])=>x===a&&y===b);
  if(d>=0){held="";if(inLobby)control("region:"+d);else visit(d);}
 }
}
function walkTo(a,b,action=null,near=false){
 if(modal.open)return;
 const path=route(inLobby?-1:S.area,x,y,a,b,near);
 if(!path){notify("Lối này bị chắn. Hãy chạm vào cửa nhà hoặc phần đường trống.");return;}
 held="";road=path;dest=action;
 if(!walking&&!road.length)land();
}
function land(){
 savePlace();
 if(modal.open)return;
 if(!road.length&&dest){
  const action=dest;dest=null;held="";action();return;
 }
 if(!road.length){
  const j=scene().gifts.findIndex(([a,b])=>x===a&&y===b);
  if(j!==-1&&!S.taken.has(S.area+"-"+j)){pickup(j);return;}
 }
 if(!dest&&patchAt(scene(),x,y)&&++stepCount>=3){stepCount=0;startFight();}
}
function pickup(j){
 const id=S.area+"-"+j;if(S.taken.has(id))return;
 S.taken.add(id);const what=["ball","potion","candy"][j];S.bag[what]++;sound("gold-1");notify(`Đã nhặt ${items[what].title} × 1`);hud();
}
function goDoor(j){
 if(inLobby)changeRegion(S.area);
 // A chapter unfolds at once. Shops and the other houses are still walked to.
 if(!withArt||typeof loc().doors[j][2]==="number"){visit(j);return;}
 closePanel();const [a,b]=scene().doors[j];walkTo(a,b,()=>visit(j));
}
function toGrass(){
 if(!withArt){startFight();return;}
 closePanel();const [a,b,w,h]=scene().grass[0];walkTo(a+Math.floor(w/2),b+Math.floor(h/2),startFight);
}
function interact(){
 if(modal.open||walking)return;
 const j=scene().doors.findIndex(([a,b])=>Math.abs(x-a)+Math.abs(y-b)<2);
 if(j>=0){if(inLobby)goCampus(j);else goDoor(j);return;}
 const node=nodeAt(x,y);
 if(node>=0){control("go:"+taskFor(S.area,node).id);return;}
 const resident=Residents.nearest(x,y,1.6);
 if(resident){Residents.greet(resident);return;}
 if(patchAt(scene(),x,y))startFight();else if(inLobby)atlas();else goDoor(targetLesson());
}
const houseAt=(a,b)=>scene().doors.findIndex(([x,y,k,h,ox=0])=>k==="travel"?Math.abs(a-x-1.5)<2&&Math.abs(b-y)<1.7:a>=x+ox-1.8&&a<=x+ox+2.8&&b>=y-(h<0?(k===2?8:4):h)-.1&&b<=y+.9);
function canvasClick(e){
 const a=(e.clientX-cam.x)/cam.t,b=(e.clientY-cam.y)/cam.t;
 if(Residents.click(a,b))return;
 const d=inLobby?campusHit(a,b):houseAt(a,b);
 if(d>=0){editState(()=>control((inLobby?"campus:":"door:")+d));return;}
 const j=scene().gifts.findIndex(([x,y],j)=>!S.taken.has(S.area+"-"+j)&&Math.abs(a-x-.5)<.72&&Math.abs(b-y-.5)<.85);
 if(j>=0){const [x,y]=scene().gifts[j];walkTo(x,y,()=>pickup(j));return;}
 const tx=Math.floor(a),ty=Math.floor(b);
 if(patchAt(scene(),tx,ty)&&checkFloor(inLobby?-1:S.area,tx,ty))walkTo(tx,ty,startFight);
 else walkTo(tx,ty);
}
function changeRegion(i){
 const saved=inLobby?readPlace():null;
 if(inLobby){inLobby=false;contextKey="";zoom=0;}
 if(!withArt){closePanel();S.area=(i+6)%6;S.seen.add(S.area);savePlace();desk();return;}
 shot=null;stopWalk();closePanel();S.area=(i+6)%6;S.seen.add(S.area);[x,y]=saved?.area===S.area&&checkFloor(S.area,saved.x,saved.y)?[saved.x,saved.y]:loc().spawn;prev=[x-1,y];trail=prev;face=0;stepCount=0;syncPos();
 makeLandscape(S.area);resize();hud();savePlace();$("message").classList.remove("on");
 const legend=Residents.legend();if(legend)notify(`${species[legend]} huyền thoại đang ở ${loc().name}!`);
 if(!S.calm){
  $("wash").animate([{opacity:.88},{opacity:0}],{duration:380});
  for(const e of $("tags").querySelectorAll(".node"))e.animate([{scale:0},{scale:1.25,offset:.7},{scale:1}],{duration:380,delay:200+e.dataset.at%4*90,easing:"steps(7)",fill:"backwards"});
 }
 sound("menu-1");
}
