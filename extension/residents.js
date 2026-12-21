"use strict";
const Residents=(()=>{
 const zone=()=>inLobby?-1:S.area;
 const tales=i=>VillageTales[i+1][3];
 const code=(i,j)=>10*(i+1)+j;
 const places=i=>i===-1?plaza:locations[i];
 // The plaza hosts the whole group. Each region also has a local encounter.
 const guests=[
  [[11,17,0],[17,14,1],[30,17,2],[17,27,3],[35,27,4]],
  [[26,19,0]],[[25,22,1]],[[25,19,2]],[[27,21,3]],[[21,21,4],[27,21,1]],[[25,17,2],[21,18,0]]
 ];
 const distance=(x,y,u,v)=>Math.abs(x-u)+Math.abs(y-v);
 const directions=Object.values(vectors);
 function patrols(i){
  const r=places(i),occupied=new Set(),actors=[];
  function reserve(a,b,gap=0){
   for(let x=a-gap;x<=a+gap;x++)for(let y=b-gap;y<=b+gap;y++)occupied.add(idOf(x,y));
  }
  for(const [a,b] of [...r.doors,...r.gifts,r.spawn])reserve(a,b);
  if(i===-1)for(const [a,b] of [[6,13],[27,13],[42,12],[6,26],[26,27],[42,27],[23,17]])reserve(a,b);
  const valid=(a,b)=>checkFloor(i,a,b)&&!occupied.has(idOf(a,b))&&!patchAt(r,a,b);
  for(const [j,[a,b,n]] of [...r.npcs,...guests[i+1]].entries()){
   const guest=j>=r.npcs.length;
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
   actors.push({i,j,guest,n,name:guest?Forge.names[n]:tales(i)[j][0],u,v,dx,dy,len,x:u,y:v,offset:0,sign:1,dir:0,phase:0,wait:250+j*190});
  }
  return actors;
 }
 let currentZone,cast=[],last=0;
 function list(){
  if(zone()!==currentZone){currentZone=zone();cast=patrols(currentZone);last=0;}
  return cast;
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
   const image=a.guest?monster(Forge.id+a.n,false,true,phase,dir):frame("npc",9+17*column,a.n,16,24,"orange");
   pals.push([image,a.x,a.y,a.guest?1:1.13,a]);
  }
 }
 function marker(g,a){
  if(!S.labels||a.guest||distance(x,y,a.x,a.y)<1.2)return;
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
  for(const a of list()){
   const d=distance(u,v,a.x,a.y);
   if(d<limit){best=a;limit=d;}
  }
  return best;
 }
 function greet(a){if(a.guest)Forge.show(a.n);else story(code(a.i,a.j));}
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
 return {list,patrols,advance,draw,marker,click,nearest,greet,story,journal,postcard};
})();
