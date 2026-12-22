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
 ;({S,Forge,Companion,Residents,PayWorld,places:[plaza,...locations],VillageTales,PayCourse,PayLibrary,checkFloor,patchAt,route,titleFor})`,env);
}
test("Each resident has a reachable patrol separate from gifts, doors, tall grass and other patrols",()=>{
 const {Residents,places,VillageTales,PayCourse,checkFloor,patchAt,route,titleFor}=world();
 for(const [index,r] of places.entries()){
  const zone=index-1,actors=Residents.patrols(zone),used=new Set();
  const stories=VillageTales[index][3];
  assert.equal(stories.length,r.npcs.length);
  assert.equal(actors.filter(a=>!a.guest).length,r.npcs.length);
  assert.equal(actors.filter(a=>a.guest).length,[5,1,1,1,1,2,2][index]);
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
test("Wild guests are drawn from the 150 species, all different, and change on the next visit",()=>{
 const {Residents,PayWorld,places}=world();
 const guests=zone=>Residents.patrols(zone).filter(a=>a.guest);
 for(let zone=-1;zone<places.length-1;zone++)for(let visit=0;visit<20;visit++){
  const met=guests(zone);
  assert.equal(new Set(met.map(a=>a.n)).size,met.length);
  for(const {n,name} of met)assert.ok(Number.isInteger(n)&&n>=1&&n<=150&&name===PayWorld.species[n]&&name);
 }
 const visits=new Set(Array.from({length:8},()=>guests(-1).map(a=>a.n).join()));
 assert.ok(visits.size>6);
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
