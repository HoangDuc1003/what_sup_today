import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const context=vm.createContext({});
const read=p=>fs.readFileSync(new URL("../"+p,import.meta.url),"utf8");
for(const file of ["course","questions","world"])vm.runInContext(read("payai/"+file+".js"),context);
const {tasks,weeks,sites,refs}=vm.runInContext("PayCourse",context);
const W=vm.runInContext("PayWorld",context),Q=vm.runInContext("PayQuestions",context);
const legacy=read("index.html");
test("PayAI covers 18 weeks and links to existing IDs, with 72 unique proof requirements",()=>{
 assert.equal(weeks.length,18);
 assert.equal(tasks.length,72);
 assert.equal(new Set(tasks.map(t=>t.id)).size,72);
 for(const w of weeks){
   assert.equal(w.rows.length,4);
   assert.equal(w.drills.length,2);
   assert.ok(w.english.endsWith("?"));
   for(const [,url] of w.drills)assert.ok(url.startsWith("https://leetcode.com/problems/"));
   assert(w.out&&w.topic&&w.refs.length>=2);
   for(const r of w.refs)assert.match(refs[r][1],/^https:\/\//);
   for(const t of w.rows)assert(t.verify.length>30&&t.build.length>30&&/^pay-w\d\d-[1-4]$/.test(t.id));
 }
 for(const s of sites){
   assert.equal(tasks.filter(t=>t.site===s.i).length,12);
   for(const id of s.legacy)assert(legacy.includes('"'+id+'"'),id);
 }
});
test("PayAI schedules one task per study day and leaves Tet and days off free",()=>{
 const holidays={};
 for(let d=4;d<=10;d++)holidays["2027-02-"+String(d).padStart(2,0)]=1;
 const dates=Object.values(W.plan("2026-12-20",{},{},{},holidays));
 assert.equal(dates[0],"2026-12-28");assert.equal(dates.at(-1),"2027-05-06");
 assert.equal(new Set(dates).size,72);
 for(const d of dates)assert(!holidays[d]&&[1,2,3,4].includes(new Date(d).getUTCDay()));
 const first=tasks[0].id;
 const updated=W.plan("2027-01-04",{[first]:1},{[first]:"2027-01-04"},{"2027-01-05":1},holidays);
 assert.equal(updated[first],"2027-01-04");assert.equal(updated[tasks[1].id],"2027-01-06");
});
test("PayAI map finds a safe walk to each school, respects walls and rivers",()=>{
 for(const [x,y] of [[20,56],[24,44],[50,36],...W.houses.map(h=>[h[4],h[5]+1])]){
   for(const [,,,,tx,ty] of W.houses){
     let prev=[x,y];
     const steps=W.route(x,y,tx,ty+1);
     assert(steps,[x,y,tx,ty+1].join(","));
     for(const [a,b] of steps){
       assert(W.can(a,b));assert.equal(Math.abs(prev[0]-a)+Math.abs(prev[1]-b),1);
       if(!W.grass(...prev))assert(!W.grass(a,b));
       prev=[a,b];
     }
     assert.equal(prev[0],tx);assert.equal(prev[1],ty+1);
     assert(!W.can(tx,ty));
   }
 }
 assert(!W.can(36,30));assert(W.can(36,27));assert(W.grass(19,56));assert(!W.can(-1,1));
 assert.equal(W.width,108);assert.equal(W.height,76);
 assert.notEqual(W.camera(16,59)[0],W.camera(17,59)[0]);
 assert.equal(W.camera(0,0)[0],0);
 assert.equal(W.camera(108,76)[1],76*16-160);
});
test("All open tiles, pickups, signs, people and regional encounters are reachable from home",()=>{
 const [,,,,x,y]=W.houses[6],todo=[[x,y+1]],offsets=[[1,0],[0,1],[-1,0],[0,-1]];
 const key=(x,y)=>x+","+y,visited=new Set([key(x,y+1)]);
 const grassAreas=new Set();
 for(const [x,y] of todo){
   if(W.grass(x,y))grassAreas.add(W.area(x,y));
   for(const [dx,dy] of offsets){
     const a=x+dx,b=y+dy,id=key(a,b);
     if(W.can(a,b)&&!visited.has(id)){visited.add(id);todo.push([a,b]);}
   }
 }
 for(let y=0;y<W.height;y++)for(let x=0;x<W.width;x++)assert.equal(W.can(x,y),visited.has(key(x,y)),key(x,y));
 for(const [x,y] of W.pickups)assert(visited.has(key(x,y)));
 for(const [x,y] of [...W.people,...W.signposts])assert(offsets.some(([dx,dy])=>visited.has(key(x+dx,y+dy))),key(x,y));
 const interactives=[...W.people,...W.signposts,...W.pickups];
 assert.equal(new Set(interactives.map(([x,y])=>key(x,y))).size,interactives.length);
 for(const s of sites)assert(grassAreas.has(s.i));
});
test("PayAI battle pool covers every week with 54 distinct prompts and 4 choices",()=>{
 assert.equal(new Set(Q.map(q=>q.q)).size,54);
 assert.equal(new Set(Q.map(q=>q.id)).size,54);
 for(const w of weeks)assert.equal(Q.filter(q=>q.week===w.n&&q.site===w.site).length,3);
 for(const q of Q){
   assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));assert(q.why&&q.q);
 }
 assert(W.wild.flat().every(n=>W.species[n]));
});

test("Each classroom door connects to its mentor, and grass encounters can be deferred",()=>{
 assert.equal(W.rooms.length,6);
 for(const [,,,,,top,door,mx,my,,rows] of W.rooms){
   const stack=[[door,rows.length-1]],reachable=new Set();
   while(stack.length){
     const [x,y]=stack.pop(),id=x+32*y;
     if(rows[y]?.[x]!=="."||reachable.has(id))continue;
     reachable.add(id);
     stack.push([x-1,y],[x+1,y],[x,y-1],[x,y+1]);
   }
   assert(reachable.has(mx+32*(my-top)));
 }
 assert.equal(W.encounter(.5,1),false);
 assert.equal(W.encounter(.1,1),true);
 assert.equal(W.encounter(.99,6),true);
});

test("Browser logistic training lowers loss and compares equal daily alert budgets",()=>{
 const result=vm.runInContext("PayCourse.coach(80,20)",context);
 assert(result.losses[80]<result.losses[0]);
 assert(result.hits<=40&&result.hits>0&&result.hits<=result.positives);
 assert(result.rule<=40&&result.rule<=result.positives);
 const other=vm.runInContext("PayCourse.coach(80,5)",context);
 assert.deepEqual(other.weights,result.weights);
 assert(other.hits<=10&&other.hits<=result.hits);
});

test("Starter and wild forms have a valid sprite at all evolution thresholds",()=>{
 for(const [n,a,b,last] of [[1,2,3,32],[4,5,6,36],[7,8,9,36]]){
   assert.equal(W.form(n,15),n);assert.equal(W.form(n,16),a);assert.equal(W.form(n,last-1),a);assert.equal(W.form(n,last),b);
 }
 for(const [n,line] of Object.entries(W.lineages))for(const [min,id] of line){
   assert(W.species[id]);assert(W.species[n]);assert.equal(W.form(+n,min),id);
 }
});

test("The complete 151-species roster can be found or evolved, respecting badge unlocks",()=>{
 assert.equal(Object.keys(W.species).length,151);
 assert.equal(new Set(Object.values(W.species)).size,151);
 for(let i=1;i<=151;i++){
   const region=W.sourceRegion(i);
   assert.ok(region>=0&&region<6,W.species[i]);
   assert.ok(W.accessible(region,6).some(n=>n===i||W.lineages[n]?.some(([,e])=>e===i)),W.species[i]);
 }
 assert(!W.accessible(5,5).includes(151));assert(W.accessible(5,6).includes(151));
 for(let i=0;i<6;i++)assert.ok(W.accessible(i,0).length);
});
