"use strict";
const Residents=(()=>{
 const zone=()=>inLobby?-1:S.area;
 const tales=i=>VillageTales[i+1][3];
 const code=(i,j)=>10*(i+1)+j;
 const places=i=>i===-1?plaza:locations[i];
 // Wild Pokémon, drawn again on every visit. A region shows its own kind. The plaza mixes all 151,
 // and the one beside each door comes from the region behind it.
 const guests=[
  [[11,17],[17,14],[30,17],[17,27],[35,27]],
  [[35,30],[24,29],[32,7]],[[19,25],[40,33],[40,23]],[[29,6],[7,32],[40,28]],[[18,6],[19,31],[25,22]],[[40,9],[31,26],[31,9]],[[39,33],[39,6],[10,5]]
 ];
 const seats=[[6,13],[27,13],[42,12],[6,26],[26,27],[42,27]];
 let dex=[],resting=[];
 // The middle of the tall grass, or the nearest tile that no lesson coin or its label covers.
 function bed([a,b,w,h],nodes){
  let best=[-99];
  for(let u=a;u<a+w;u++)for(let v=b;v<b+h;v++){
   const free=Math.min(3.5,...nodes.map(([x,y])=>Math.hypot(x-u,y+.8-v))),score=free-.1*distance(u,v,a+Math.floor(w/2),b+Math.floor(h/2));
   if(score>best[0])best=[score,u,v-.08];
  }
  return best.slice(1);
 }
 function pick(i){
  const spots=[...i===-1?seats:[],...places(i).grass.map(patch=>bed(patch,places(i).nodes||[]))];
  dex=i===-1?seats.map((_,j)=>roam(j)):[];
  while(dex.length<spots.length+guests[i+1].length){
   const n=i===-1?1+Math.floor(151*Math.random()):roam(i,dex);
   if(!dex.includes(n))dex.push(n);
  }
  resting=spots.map(([x,y],j)=>({guest:true,n:dex[j],name:PayWorld.species[dex[j]],x,y}));
 }
 const distance=(x,y,u,v)=>Math.abs(x-u)+Math.abs(y-v);
 const directions=Object.values(vectors);
 function patrols(i){
  const r=places(i),occupied=new Set(),actors=[];
  pick(i);
  function reserve(a,b,gap=0){
   for(let x=a-gap;x<=a+gap;x++)for(let y=b-gap;y<=b+gap;y++)occupied.add(idOf(x,y));
  }
  for(const [a,b] of [...r.doors,...r.gifts,r.spawn])reserve(a,b);
  for(const [a,b] of r.nodes||[])reserve(a,b,1);
  if(i===-1)for(const [a,b] of [...seats,[23,17]])reserve(a,b);
  const valid=(a,b)=>checkFloor(i,a,b)&&!occupied.has(idOf(a,b))&&!patchAt(r,a,b);
  for(const [j,[a,b,look]] of [...r.npcs,...guests[i+1]].entries()){
   const guest=j>=r.npcs.length,n=guest?dex[resting.length+j-r.npcs.length]:look;
   let best=null;
   for(let u=a-3;u<=a+3;u++)for(let v=b-3;v<=b+3;v++){
    if(!valid(u,v))continue;
    for(const [dx,dy] of directions){
     let len=0;
     while(len<3&&valid(u+(len+1)*dx,v+(len+1)*dy))len++;
     if(!len)continue;
     const cost=distance(a,b,u,v)+3-len;
     if(!best||cost<best.cost)best={u,v,dx,dy,len,cost};
    }
   }
   if(!best)continue;
   const {u,v,dx,dy,len}=best;
   for(let s=0;s<=len;s++)reserve(u+s*dx,v+s*dy);
   actors.push({i,j,guest,n,name:guest?PayWorld.species[n]:tales(i)[j][0],u,v,dx,dy,len,x:u,y:v,offset:0,sign:1,dir:0,phase:0,wait:250+j*190});
  }
  return actors;
 }
 let currentZone,cast=[],last=0;
 function list(){
  if(zone()!==currentZone){currentZone=zone();cast=patrols(currentZone);last=0;}
  return cast;
 }
 // Those that stay put: by the plaza doors and in the tall grass.
 const still=()=>(list(),resting);
 const legend=()=>(list(),dex.find(n=>tierOf(n)===3));
 // The rarer the Pokémon, the stronger the light: a ring, then a glow, then turning rays.
 const lights=["","#5cc4ff","#c77dff","#ffcf3f"];
 function aura(g,a,b,n,t){
  const tier=tierOf(n);if(!tier)return;
  const u=a*16+8,v=b*16+13,beat=S.calm?.5:.5+.5*Math.sin(t/380+u),r=9+3*tier,ink=lights[tier];
  g.save();
  if(tier>1){
   const glow=g.createRadialGradient(u,v-12,5,u,v-12,16+8*tier);
   glow.addColorStop(0,ink);glow.addColorStop(1,ink+"00");
   g.fillStyle=glow;g.globalAlpha=.6+.3*beat;g.beginPath();
   if(tier===2)g.arc(u,v-12,32,0,7);
   else for(let k=0;k<8;k++){const q=k*Math.PI/4+(S.calm?0:t/2400);g.moveTo(u,v-12);g.arc(u,v-12,40,q,q+.42);}
   g.fill();
  }
  g.beginPath();g.ellipse(u,v,r-1+beat,(r-1+beat)*.42,0,0,7);
  g.fillStyle=g.strokeStyle=ink;g.globalAlpha=.3;g.fill();g.globalAlpha=1;g.stroke();
  g.restore();
 }
 function sparks(g,a,t){
  const tier=tierOf(a.n),count=4*(tier-1);if(tier<2||S.calm)return;
  g.save();g.fillStyle=tier===3?"#fff3b0":"#ecd0ff";
  for(let k=0;k<count;k++){
   const p=(t/1700+k/count)%1,u=Math.round(16*a.x+8+Math.cos(k*2.4)*(12+3*tier)),v=Math.round(16*a.y+12-p*30);
   g.globalAlpha=Math.sin(Math.PI*p);g.fillRect(u-1,v,3,1);g.fillRect(u,v-1,1,3);
  }
  g.restore();
 }
 function advance(a,dt){
  if(a.wait>0){a.wait-=dt;return;}
  a.dir=directions.find(v=>v[0]===a.dx*a.sign&&v[1]===a.dy*a.sign)[2];
  a.offset=Math.max(0,Math.min(a.len,a.offset+a.sign*dt/(a.guest?480:610)));
  a.x=a.u+a.dx*a.offset;a.y=a.v+a.dy*a.offset;
  a.phase=Math.floor(a.offset*4)%4;
  if(a.offset===0||a.offset===a.len){a.sign*=-1;a.wait=850+145*(a.j%4);a.phase=0;}
 }
 function draw(t,pals){
  const actors=list(),dt=last?Math.min(t-last,100):0;last=t;
  for(const a of actors){
   const near=distance(x,y,a.x,a.y)<=1.45;
   const pause=S.calm||modal.open||dest?.resident===a||near;
   if(!pause)advance(a,dt);
   const dir=near&&!S.calm?(Math.abs(x-a.x)>Math.abs(y-a.y)?x<a.x?2:3:y<a.y?1:0):a.dir;
   const phase=pause?0:a.phase;
   // Rows with only four frames support turns but have no walking frames.
   const column=phase%2&&a.n!==367?4+dir*2+(phase>>1):dir;
   const image=a.guest?monster(a.n,false,true,S.calm?0:(Math.floor(t/220)+a.n)%2):frame("npc",9+17*column,a.n,16,24,"orange");
   pals.push([image,a.x,a.y,a.guest?1+tierOf(a.n)/10:1.13,a]);
  }
 }
 function marker(g,a,t){
  if(a.guest){sparks(g,a,t);return;}
  if(!S.labels||distance(x,y,a.x,a.y)<1.2)return;
  const done=S.done.has(tales(a.i)[a.j][1]);
  const u=Math.round(16*a.x)+8,v=Math.round(16*a.y)-15;
  g.fillStyle="#1e2b48";g.fillRect(u-4,v,9,9);g.fillRect(u-1,v+9,3,2);
  g.fillStyle=done?"#7efad1":"#ffda64";g.fillRect(u-3,v+1,7,7);
  g.fillStyle="#15213b";
  if(done){for(const [dx,dy] of [[-2,4],[-1,5],[0,4],[1,3],[2,2]])g.fillRect(u+dx,v+dy,1,2);}
  else{g.fillRect(u,v+2,1,3);g.fillRect(u,v+6,1,1);}
 }
 function nearest(u,v,limit){
  let best;
  for(const a of [...list(),...resting]){
   const d=distance(u,v,a.x,a.y);
   if(d<limit){best=a;limit=d;}
  }
  return best;
 }
 function greet(a){if(a.guest)startFight(a.n);else story(code(a.i,a.j));}
 function click(u,v){
  const a=nearest(u-.5,v+.05,cam.t<13?1.38:1.02);
  if(!a)return false;
  const visit=()=>greet(a);visit.resident=a;
  walkTo(Math.round(a.x),Math.round(a.y),visit,true);return true;
 }
 function story(k){
  const i=Math.floor(k/10)-1,j=k%10;
  if(!places(i)||!tales(i)[j])return;
  const [title,intro,ending,rows]=VillageTales[i+1];
  const [name,index,ask,reply]=rows[j],done=S.done.has(index),task=PayCourse.tasks[index];
  const count=rows.filter(([,n])=>S.done.has(n)).length;
  panel(name+" · "+places(i).name,`<div class="kicker">${title} · ${count}/${rows.length}</div>
   <p>${count===rows.length?ending:intro}</p>
   <div class="card">${withArt?icon("villager"+places(i).npcs[j][2],"speaker"):""}<div><b>${name}</b><p>${done?reply:ask}</p></div></div>
   <p>${done?"✓ Đã xong":"Nhiệm vụ"} · C${task.n}.${task.i+1} · ${task.name}</p>
   <div class="menu">${button(done?"Xem lại bài":"Giúp "+name,"study:"+index,"primary")}${button("Sổ chuyện","stories:"+i)}${button("Lò giáp","forge")}${button("Tạm biệt","close")}</div>`,"village");
 }
 function journal(i){
  if(!places(i))i=zone();
  const [title,intro,ending,rows]=VillageTales[i+1],count=rows.filter(([,n])=>S.done.has(n)).length;
  panel(title,`<div class="kicker">${places(i).name} · ${count}/${rows.length} lời nhờ</div>
   <p>${count===rows.length?ending:intro}</p>${bar(count,rows.length)}
   ${rows.map(([name,index],j)=>button(`<span><b>${S.done.has(index)?"✓ ":""}${name}</b><small>${PayCourse.tasks[index].name}</small></span>${svg("forward")}`,"story:"+code(i,j),"list")).join("")}
   <div class="menu">${button("‹ Vùng trước","stories:"+(i===-1?5:i-1))}${button("Vùng tiếp ›","stories:"+(i===5?-1:i+1))}${button("Lò giáp","forge")}</div>`,"village");
 }
 function postcard(index){
  if(!S.done.has(index))return "";
  return [-1,Math.floor(index/12)].map(i=>{
   const j=tales(i).findIndex(([,n])=>n===index);
   return j<0?"":button("Thư hồi âm · "+tales(i)[j][0],"story:"+code(i,j),"list");
  }).join("");
 }
 return {list,patrols,still,resting:()=>resting,legend,aura,advance,draw,marker,click,nearest,greet,story,journal,postcard};
})();
