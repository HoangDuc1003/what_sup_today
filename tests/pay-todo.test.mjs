import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read=p=>fs.readFileSync(new URL("../"+p,import.meta.url),"utf8").replaceAll("\r\n","\n");
const {T,S,C,W,Q,E,P}=vm.runInNewContext(["course","learn/notes","learn/lab","model","study","plan","todo"].map(f=>read("payai/"+f+".js")).join("\n")
 +";({T:PayTodo,S:PayStudy,C:PayCourse,W:PayWeeks,Q:PayQueue,E:PayExtra,P:PayPlan})");
const J=v=>JSON.parse(JSON.stringify(v)),at=code=>S.index(S.at(code));
const state=(o={})=>({done:[],completedAt:{},learning:{records:{}},todo:{},...o});
const on=(s,today,day)=>T.agenda(s,today).days.get(day)||[],codes=list=>[...list].filter(x=>x.kind==="C"||x.kind==="G").map(x=>x.id);

test("Every week holds the hours agreed with Hoàng, 27 at most, and none on holidays",()=>{
 // PayAI, C++, model, English, applications, tests and spare time.
 const agreed=[[0,4,1,.5,1,1],[14,4,2,3,1,2],[12,5,3,3,1,3],[12,5,4,3,1,2],[11,5,4,3,2,2],[11,5,4,3,2,2],[4,3,1,2,1,2],[4,3,1,2,3,1],[11,5,3,3,4,1],[11,5,3,3,4,1],
  [0,3,2,3,3,2],[6,7,5,4,3,2],[6,7,5,4,3,2],[6,6,6,3,2,4],[6,6,6,3,3,3],[6,6,6,3,3,3],[0,5,5,3,3,4],[0,4,2,2,2,4],[0,4,5,3,3,5],[0,4,7,3,4,6]];
 const blocks=[...T.blocks.C,...T.blocks.G,...T.fixed.filter(b=>b.min)],start=T.monday(T.start);
 assert.equal(W.length,agreed.length);
 for(const [i,want] of agreed.entries()){
  const from=T.add(start,7*i),to=T.add(from,6),week=blocks.filter(b=>b.day>=from&&b.day<=to);
  assert.deepEqual(["C","OA","G","EN","CV","KT"].map(k=>week.filter(b=>b.kind===k).reduce((n,b)=>n+b.min,0)/60),want,from);
  assert.ok(want.reduce((a,b)=>a+b)<=27);
 }
 for(const day of ["2027-01-01","2027-04-30","2027-05-01",...Array.from({length:7},(_,i)=>"2027-02-0"+(4+i)).map(d=>d.replace("-010","-10"))])assert.equal(blocks.filter(b=>b.day===day).length,0,day);
});
test("Blocks of a day never overlap, start after six and end before half past nine in the evening",()=>{
 const days=new Map();
 for(const b of [...T.blocks.C,...T.blocks.G,...T.fixed.filter(b=>b.min)])days.set(b.day,[...(days.get(b.day)||[]),b]);
 for(const [day,list] of days){
  list.sort((a,b)=>a.at-b.at);
  for(const [i,b] of list.entries())assert.ok(b.at>=360&&b.at+b.min<=1290&&(!i||list[i-1].at+list[i-1].min<=b.at),day+" "+b.id);
 }
 assert.equal(new Set([...T.fixed,...T.blocks.C,...T.blocks.G].map(b=>b.id)).size,T.fixed.length+T.blocks.C.length+T.blocks.G.length);
});
test("Tuesday and Friday belong to school from seven to five, and nothing is placed there",()=>{
 assert.deepEqual(J([T.school("2027-01-05"),T.school("2027-04-16")]),[{at:420,min:600},{at:420,min:600}]);
 // Before the semester, on another day, at Tết, at the conference, in the exam week.
 for(const day of ["2026-12-29","2027-01-06","2027-02-05","2027-03-05","2027-04-20"])assert.equal(T.school(day),undefined,day);
 for(const b of [...T.blocks.C,...T.blocks.G,...T.fixed])if(b.at!==undefined&&[2,5].includes(new Date(b.day).getUTCDay()))assert.ok(b.at>=1020,b.id);
 // A task that is moved never lands in class. One put there on purpose stays.
 const list=[{slot:"a",at:350,min:40},{slot:"b",at:600,min:30},{slot:"c",at:1155,min:30}];
 assert.deepEqual(J(T.reflow(list,395,T.school("2027-01-05"))),[["a",1020],["b",1060]]);
 assert.deepEqual(J(T.reflow(list.slice(1),420,T.school("2027-01-05"))),[]);
});
test("The queue fills its blocks exactly, holds each lesson once and keeps chapters in order",()=>{
 for(const k of ["C","G"])assert.equal(T.units[k].length,T.blocks[k].length,k);
 const names=(Q.C+" "+Q.G).split(" ").map(s=>s.split("*")[0]);
 assert.equal(new Set(names).size,names.length);
 for(const n of names)assert.ok(S.at(n)?P[n]:E[n],n);
 assert.equal(names.filter(n=>S.at(n)).length,Object.keys(P).length);
 for(const [c,[what,why,done]] of Object.entries(P))for(const s of [what,why,done])assert.ok(s.endsWith(".")&&s.length<=110,c+" "+s.length);
 for(const line of [Q.C,Q.G]){
  const list=line.split(" ").map(s=>s.split("*")[0]).filter(n=>S.at(n));
  for(const [i,a] of list.entries())for(const b of list.slice(i))if(a.split(".")[0]===b.split(".")[0])assert.ok(a<=b,a+" "+b);
 }
 // Python comes before the first Python test, and the three-way table before the lecturer wants it.
 const day=id=>[...T.agenda(state(),T.start).days].find(([,l])=>l.some(x=>x.id===id))[0];
 assert.ok(day("C7.1-1")<=day("G2.1-1")&&day("G1.3-3")<"2027-01-19");
});
test("Every task says what to do in plain steps, and every C++ problem is one his notes already link",()=>{
 const known=new Set([...read("docs/minipay-payai.md").matchAll(/leetcode\.com\/problems\/([\w-]+)/g)].map(m=>m[1]));
 for(const b of [...T.fixed,...T.units.C,...T.units.G].filter(b=>!b.lesson)){
  assert.ok(b.title&&b.title.length<=48,b.id);assert.ok(b.steps.length&&b.steps.length<=5,b.id);
  for(const s of b.steps){
   assert.ok(s.text&&s.text.length<=110&&!/[|!<>]/.test(s.text),b.id+" "+s.text);
   if(s.url?.includes("leetcode"))assert.ok(known.has(s.url.split("/")[4]),s.url);else if(s.url)assert.match(s.url,/^https:\/\//);
  }
 }
});
test("An unfinished lesson moves to the next block of its kind, and the day after shows no debt",()=>{
 const fresh=state();
 assert.deepEqual(codes(on(fresh,"2026-12-28","2026-12-30")),["C1.2-1"]);
 // 28/12 went by without C1.1: it waits for 30/12, everything behind it moves by one block.
 const a=T.agenda(fresh,"2026-12-29");
 assert.deepEqual([codes(a.days.get("2026-12-28")||[]),codes(a.days.get("2026-12-30")),codes(a.days.get("2026-12-31"))],[[],["C1.1-1"],["C1.2-1","gpu-1"]]);
 assert.deepEqual([J(a.late),J(a.left.map(u=>u.id))],[{C:1,G:1},["video-2","G3.4-5"]]);
 // Done today: the block of today keeps it, the next block takes the next lesson. A second one today is listed without an hour.
 const s=state({done:[at("C1.1"),at("C1.2")],completedAt:{[at("C1.1")]:"2026-12-28",[at("C1.2")]:"2026-12-28"}});
 const today=on(s,"2026-12-28","2026-12-28");
 assert.deepEqual(J(today.filter(x=>x.kind==="C").map(x=>[x.id,x.at,x.ok])),[["C1.2-1",undefined,"2026-12-28"],["C1.1-1",465,"2026-12-28"]].map(r=>r.map(v=>v??null)));
 assert.deepEqual(codes(on(s,"2026-12-28","2026-12-30")),["C1.3-1"]);
 assert.equal(T.agenda(s,"2026-12-31").late.C,0);
});
test("A lesson of several blocks is finished by its last one, and finishing early frees the rest",()=>{
 const part=state({todo:{"G1.2-1":{t:1,ok:"2027-01-06"}},done:["G1.1"].map(at),completedAt:{[at("G1.1")]:"2026-12-29"}});
 part.todo["gpu-1"]={t:1,ok:"2026-12-26"};
 assert.deepEqual(codes(on(part,"2027-01-06","2027-01-09")).filter(c=>c[0]==="G"),["G1.2-2"]);
 const whole=state({...part,done:[at("G1.1"),at("G1.2")],completedAt:{[at("G1.1")]:"2026-12-29",[at("G1.2")]:"2027-01-06"},todo:{"gpu-1":{t:1,ok:"2026-12-26"}}});
 assert.deepEqual(codes(on(whole,"2027-01-07","2027-01-09")).filter(c=>c[0]==="G"),["G1.3-1"]);
 assert.deepEqual(codes(on(whole,"2027-01-07","2027-01-06")).filter(c=>c[0]==="G"),["G1.2-2"]);
 // An old save without a date still counts as finished, and belongs to no day.
 const undated=state({done:[at("C1.1")]});
 assert.deepEqual(codes(on(undated,"2026-12-28","2026-12-28")).filter(c=>c[0]==="C"),["C1.2-1"]);
});
test("Practice passes with its day, a one-off task waits on today's list, and own tasks do the same",()=>{
 const s=state({todo:{xa:{t:1,name:"Họp nhóm",day:"2026-12-28",at:1200,min:45},xb:{t:1,name:"Mua sạc",day:"2027-01-02",min:30},xc:{t:1,name:"Đã xóa",day:"2026-12-28",gone:1},"2026-12-30-OA":{t:1,day:"2026-12-31"},"2026-12-28-EN":{t:1,ok:"2026-12-28"}}});
 const ids=(today,day)=>on(s,today,day).map(x=>x.id);
 assert.ok(ids("2026-12-28","2026-12-28").includes("xa")&&!ids("2026-12-28","2026-12-28").includes("xc"));
 const later=on(s,"2026-12-30","2026-12-30");
 assert.deepEqual(J(later.filter(x=>x.from).map(x=>[x.id,x.from,x.at??null])),[["viec-2026-12-29","2026-12-29",null],["xa","2026-12-28",null]]);
 assert.ok(!later.some(x=>x.kind==="OA")&&ids("2026-12-30","2026-12-31").includes("2026-12-30-OA"));
 assert.ok(ids("2026-12-30","2027-01-02").includes("xb"));
 assert.equal(on(s,"2026-12-30","2026-12-28").find(x=>x.kind==="EN").ok,"2026-12-28");
});
test("A finished lesson asks its question again on the day it falls due",()=>{
 const s=state({done:[0],completedAt:{0:"2026-12-28"},learning:{records:{"pay-w01-1":{rep:{step:1,at:"2026-12-28"}}}}});
 assert.equal(on(s,"2026-12-28","2026-12-28").some(x=>x.recall),false);
 assert.ok(on(s,"2026-12-29","2026-12-29").some(x=>x.id==="nho-C1.1"));
});
test("Rearranging from now keeps the order, moves only what must move and stops before half past eleven",()=>{
 const list=[{slot:"a",at:825,min:180},{slot:"b",at:1155,min:90},{slot:"c",at:1245,min:30},{slot:"d",min:30},{slot:"e",at:500,min:30,ok:"x"}];
 assert.deepEqual(J(T.reflow(list,898)),[["a",900]]);
 assert.deepEqual(J(T.reflow(list,1000)),[["a",1000],["b",1180],["c",1270]]);
 assert.deepEqual(J(T.reflow(list,1300)),[]);
 assert.deepEqual([T.current(list,900).slot,T.current(list,1100),T.passed(list,1250).map(x=>x.slot).join()],["a",undefined,"a,b"]);
 assert.equal(T.sum(list),330);assert.equal(T.clock(T.minutes("07:05")),"07:05");
 assert.equal(T.now(Date.parse("2026-12-28T00:30:00Z")),450);
});
test("Broken entries are dropped, and between two devices the newer change wins",()=>{
 const good={t:5,ok:"2026-12-28",day:"2026-12-29",at:600,min:45,name:"A",note:"b",steps:[0,2]};
 assert.deepEqual(J(T.restore({good,"có dấu":{t:1},constructor:{t:1},a:{},b:{t:"1"},c:{t:1,ok:"hôm qua",at:-1,min:2,name:" ",note:7,steps:[1,"2",99],gone:0},d:null})),{good,c:{t:1,steps:[1]}});
 const m=T.merge({a:{t:2,ok:"2026-12-28"},b:{t:1,at:600,note:"máy này"},c:{t:1}},{a:{t:1},b:{t:3,at:700,note:"máy kia"},d:{t:1,name:"D"}});
 assert.deepEqual(J(m),{a:{t:2,ok:"2026-12-28"},b:{t:3,at:700,note:"máy này"},c:{t:1},d:{t:1,name:"D"}});
});
