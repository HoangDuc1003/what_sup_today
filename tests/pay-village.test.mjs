import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

function world(){
 const env={PayAudio:{},PayMedia:{},sound(){}};
 const source=["payai/course","payai/world","payai/library","payai/study","extension/regions","extension/terrain","extension/lobby","extension/companions","extension/forge","extension/stories","extension/residents"].map(file=>fs.readFileSync(new URL("../"+file+".js",import.meta.url),"utf8")).join("\n");
 return vm.runInNewContext(source+`
 defineHouses();
 const S={lead:Forge.id,forge:Forge.restore(),done:new Set()};
 ;({S,Forge,Companion,Residents,PayWorld,places:[plaza,...locations],locations,VillageTales,PayCourse,PayLibrary,checkFloor,patchAt,route,titleFor,tierOf,odds,roam,facades})`,env);
}
const J=v=>JSON.parse(JSON.stringify(v));
test("Each resident has a reachable patrol separate from gifts, doors, tall grass and other patrols",()=>{
 const {Residents,places,VillageTales,PayCourse,checkFloor,patchAt,route,titleFor}=world();
 for(const [index,r] of places.entries()){
  const zone=index-1,actors=Residents.patrols(zone),used=new Set();
  const stories=VillageTales[index][3];
  assert.equal(stories.length,r.npcs.length);
  assert.equal(actors.filter(a=>!a.guest).length,r.npcs.length);
  assert.equal(actors.filter(a=>a.guest).length,[5,3,3,3,3,3,3][index]);
  assert.ok(stories.every(([,n,ask,answer])=>ask!==answer&&PayCourse.tasks[n]&&(zone<0||PayCourse.tasks[n].site===zone)));
  if(zone<0)assert.equal(new Set(stories.map(([,n])=>PayCourse.tasks[n].site)).size,6);
  // Signs are widest on a phone, where one tile is about 10px. None may cover a whole walk.
  const signs=zone<0?[]:r.doors.filter(d=>typeof d[2]==="number"||d[2]==="shop"||d[2]==="travel");
  const covered=(x,y)=>signs.some(d=>Math.abs(x-d[0]-(d[4]||0))<.29*titleFor(zone,d).length+.8&&y+.4<d[1]-d[3]&&y+2.8>d[1]-d[3]);
  for(const a of actors){
   for(let k=0;k<=a.len;k++){
    const x=a.u+k*a.dx,y=a.v+k*a.dy,label=[a.name,x,y].join(" ");
    assert.ok(checkFloor(zone,x,y)&&!patchAt(r,x,y),label);
    assert.ok(![...r.doors,...r.gifts].some(([u,v])=>x===u&&y===v),label);
    assert.ok(!used.has(x+","+y),label);
    used.add(x+","+y);
    assert.ok(route(zone,...r.spawn,x,y,true),label);
   }
   assert.ok(!covered(a.u,a.v)||!covered(a.u+a.len*a.dx,a.v+a.len*a.dy),a.name+" stays behind a sign");
   const dirs=new Set(),steps=new Set();
   for(let t=0;t<160;t++){
    Residents.advance(a,90);
    if(a.phase)dirs.add(a.dir);
    steps.add(a.phase);
    assert.ok(a.offset>=0&&a.offset<=a.len);
   }
   assert.equal(dirs.size,2,a.name);
   assert.equal(steps.size,4,a.name);
  }
 }
});
test("Each region has its own kind of Pokémon in four tiers, and no species lives in two regions",()=>{
 const {locations,PayWorld,tierOf,odds,roam}=world();
 assert.equal(new Set(locations.map(r=>r.kind)).size,6);
 const all=locations.flatMap(r=>J(r.wild).flat());
 assert.equal(new Set(all).size,all.length);
 for(const n of all)assert.ok(n>=1&&n<=151&&PayWorld.species[n],String(n));
 assert.deepEqual(J(locations.map(r=>r.wild[3])),[[130],[145],[144],[150],[146],[151]]);
 for(const [i,r] of locations.entries()){
  assert.equal(r.wild.length,4);assert.ok(r.wild.every(group=>group.length));
  assert.equal(odds(i).reduce((sum,v)=>sum+v),100);
  r.wild.forEach((group,tier)=>group.forEach(n=>assert.equal(tierOf(n),tier)));
  const own=J(r.wild).flat(),last=own.pop();
  assert.equal(roam(i,own),last);
  assert.equal(roam(i,[...own,last]),undefined);
 }
 assert.equal(tierOf(16),0);
 const legends=i=>Array.from({length:3000},()=>tierOf(roam(i))).filter(t=>t===3).length;
 assert.ok(legends(0)>0&&legends(0)*3<legends(5));
});
test("Wild Pokémon come from the region's own kind, are all different and change on the next visit",()=>{
 const {Residents,PayWorld,locations,places}=world();
 const meet=zone=>{const walking=Residents.patrols(zone).filter(a=>a.guest);return [...Residents.resting(),...walking];};
 for(let zone=-1;zone<6;zone++){
  const visits=new Set();
  for(let k=0;k<20;k++){
   const met=meet(zone);
   assert.equal(met.length,zone<0?13:3+places[zone+1].grass.length);
   assert.equal(new Set(met.map(a=>a.n)).size,met.length);
   for(const {n,name} of met)assert.ok(n>=1&&n<=151&&name&&name===PayWorld.species[n]);
   if(zone<0)met.slice(0,6).forEach(({n},j)=>assert.ok(J(locations[j].wild).flat().includes(n)));
   else for(const {n} of met)assert.ok(J(locations[zone].wild).flat().includes(n));
   visits.add(met.map(a=>a.n).join());
  }
  assert.ok(visits.size>10,places[zone+1].name);
 }
});
test("Every open tile can be reached, and lessons, doors, gifts, people and tall grass stand on open ground",()=>{
 const {places,checkFloor,patchAt,route,facades}=world();
 for(const [index,r] of places.entries()){
  const zone=index-1,key=(x,y)=>x+","+y,seen=new Set([key(...r.spawn)]),queue=[[...r.spawn]];
  for(const [x,y] of queue)for(const [u,v] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]])if(checkFloor(zone,u,v)&&!seen.has(key(u,v))){seen.add(key(u,v));queue.push([u,v]);}
  for(let x=0;x<48;x++)for(let y=0;y<40;y++)if(checkFloor(zone,x,y))assert.ok(seen.has(key(x,y)),`${r.name} ${x},${y} is cut off`);
  const grass=r.grass.flatMap(([x,y,w,h])=>Array.from({length:w*h},(_,k)=>[x+k%w,y+Math.floor(k/w)]));
  for(const [x,y] of [...r.doors,...r.gifts,...r.npcs,...grass,...r.nodes||[]])assert.ok(seen.has(key(x,y)),`${r.name} ${x},${y} is not open`);
  for(const [x,y] of r.rocks||[])assert.ok(!checkFloor(zone,x,y),`${r.name} boulder ${x},${y}`);
  for(const [,x,y,name] of r.facades||[])for(let u=0;u<2;u++)assert.ok(!checkFloor(zone,x+u,y-1)&&facades[name],`${r.name} wall ${x},${y}`);
  if(zone<0)continue;
  assert.equal(r.nodes.length,12);
  for(const [n,[x,y,label]] of r.nodes.entries()){
   const at=`${r.name} ${label}`;
   assert.ok(label&&label.length<=15&&x>=6&&x<=41&&!patchAt(r,x,y),at);
   assert.ok(![...r.doors,...r.gifts,r.spawn].some(([u,v])=>u===x&&v===y),at);
   assert.ok(r.nodes.every(([u,v],k)=>k===n||Math.max(Math.abs(u-x),Math.abs(v-y))>=2&&Math.hypot(u-x,v-y)>=3),at);
   const door=r.doors.find(d=>d[2]===Math.floor(n/4));
   assert.ok(route(zone,door[0],door[1],x,y)?.length,at);
  }
  assert.equal(new Set(r.nodes.map(n=>n[2])).size,12);
 }
});
test("Fences, trees, signs and boulders that the picture shows are solid, and the real ways out stay open",()=>{
 const {checkFloor}=world();
 const solid={"-1":[[6,29],[13,7],[45,7]],0:[[8,24],[18,24],[10,17],[34,18]],1:[[25,6],[34,14],[12,32],[12,26],[20,25]],2:[[5,16],[17,24],[31,21]],3:[[29,17],[30,21],[21,31],[14,18],[10,32]],4:[[7,15],[20,13],[33,20],[14,23]],5:[[10,35],[39,19],[26,27],[33,25],[20,30],[27,23]]};
 const open={"-1":[[23,33],[12,8]],0:[[23,0],[17,16],[36,26]],1:[[26,32],[23,2],[0,21]],2:[[23,39],[0,19]],3:[[10,28],[33,27],[5,8]],4:[[9,18],[23,18],[36,18],[23,39]],5:[[22,38],[30,28],[24,6]]};
 for(const [zone,list] of Object.entries(solid))for(const p of list)assert.ok(!checkFloor(+zone,...p),`map ${zone} ${p} should be solid`);
 for(const [zone,list] of Object.entries(open))for(const p of list)assert.ok(checkFloor(+zone,...p),`map ${zone} ${p} should be open`);
});
test("Charcadet progress is independent of Đốm, deduplicated and validated on restore",()=>{
 const {Forge,Companion,S,PayCourse,PayLibrary}=world();
 const task=PayCourse.tasks[24].id,[a,b]=PayLibrary.nodes.keys();
 assert.equal(Forge.restore({form:2,read:[a,a,"untrusted"]}).form,0);
 assert.equal(Forge.restore({form:4,quiz:["unknown"]}).form,0);
 assert.equal(Forge.restore({form:5}).form,0);
 S.lead=4;Forge.record(task);assert.equal(S.forge.built.length,0);
 S.lead=Forge.id;
 for(const key of [task,a,task,a])Companion.record(key);
 assert.equal(S.forge.read.length,1);
 assert.equal(S.forge.built.length,1);
 assert.equal(Forge.restore({...S.forge,form:3}).form,3);
 assert.equal(Forge.restore({...S.forge,form:2}).form,0);
 Companion.record(b);Forge.record(task,true);
 for(let form=0;form<5;form++)assert.equal(Forge.restore({...S.forge,form}).form,form);
});
test("Armor powers apply once per battle, preserve capture at 1 HP and respect max HP",()=>{
 const {Forge}=world(),player={hp:3,max:3};
 const fight=(form,hp=3)=>({...Forge.powers(Forge.id+form),hp});
 const shield=fight(1);
 Forge.turn(shield,false,player);assert.equal(player.hp,3);
 Forge.turn(shield,false,player);assert.equal(player.hp,2);
 const sword=fight(2);
 Forge.turn(sword,true,player);assert.equal(sword.hp,1);
 const two=fight(2,2);Forge.turn(two,true,player);assert.equal(two.hp,1);
 const five=fight(2,5);Forge.turn(five,true,player);Forge.turn(five,true,player);assert.equal(five.hp,2);
 const green=fight(3);
 Forge.turn(green,true,player);assert.equal(player.hp,3);
 Forge.turn(green,false,player);Forge.turn(green,true,player);assert.equal(player.hp,2);
 assert.equal(fight(4).light,true);
});
