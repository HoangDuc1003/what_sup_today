import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source=["payai/course","payai/library","payai/study","payai/learn/notes"].map(
 f=>fs.readFileSync(new URL("../"+f+".js",import.meta.url),"utf8")).join("\n");
const {C,L,S}=vm.runInNewContext(source+";({C:PayCourse,L:PayLibrary,S:PayStudy})");

test("Open courses cover every main quest and the complete CS50P sequence",()=>{
 assert.equal(L.courses[0].lessons.length,10);
 assert.equal(L.courses[1].lessons.length,7);
 assert.equal(L.courses.flatMap(c=>c.lessons).length,L.nodes.size);
 for(const t of C.tasks)assert.ok(L.related(t).length,t.id);
 for(const l of L.nodes.values()){
  assert.ok(l.tasks.length&&l.tasks.every(t=>C.tasks.includes(t)));
  assert.match(l.url,/^https:\/\//);
  assert.ok(l.practice&&l.note&&l.links.length);
  for(const id of l.links)assert.ok(L.nodes.get(id).links.includes(l.id));
 }
 for(const [i,l] of L.courses[0].lessons.entries()){
  assert.equal(l.url,"https://cs50.harvard.edu/python/weeks/"+i+"/");
  assert.match(l.video,/^https:\/\/video\.cs50\.io\/[\w-]{11}$/);
  assert.ok(l.minutes>0&&l.tasks.includes(C.tasks[24]));
 }
 assert.equal(L.nodes.get("csv").practice,"Thực hành đọc CSV bằng Python và đối chiếu với SQL.");
 assert.equal(L.nodes.get("csv").essential,true);
 assert.doesNotMatch(JSON.stringify(C.schedule.calendar),/english-|DSA|C\+\+17|tiếng Anh/i);
});
test("Resume is independent of recommendations. Restore drops unknown IDs and untrusted flags",()=>{
 const s=S.restore({records:{fake:{},csv:{viewed:"true",star:true}},recent:["fake","csv","csv"],prefs:{device:98}});
 assert.equal(s.records.fake,undefined);assert.equal(s.records.csv.viewed,undefined);
 assert.equal(s.prefs.device,0);assert.equal(s.recent.length,1);
 S.visit(s,C.tasks[24].id);
 S.visit(s,"csv").later=true;
 assert.equal(s.focus,C.tasks[24].id);
 assert.equal(C.focus(()=>false).next.id,C.tasks[0].id);
 s.prefs.intent=2;
 const picks=S.suggest(s,new Set(),C.tasks[24],false);
 assert.equal(picks[0].action,"resume:csv");
 s.prefs.time=1;
 assert.equal(S.suggest(s,new Set(),C.tasks[24],true)[0].action,"test:24");
 for(let energy=0;energy<4;energy++)for(let time=0;time<6;time++){
  const prefs={...s.prefs,energy,time};
  const choices=S.suggest({...s,prefs},new Set(),C.tasks[24],true);
  assert.ok(choices.length>0&&choices.length<=3);
  assert.equal(new Set(choices.map(x=>x.action)).size,choices.length);
 }
 assert.ok(S.gaps(s,new Set([18])).includes("deadlock"));
});
test("Merging notes is idempotent, retains local marks, and rejects truncation",()=>{
 const local=S.restore(),remote=S.restore();
 Object.assign(S.visit(local,"csv"),{note:"PC",star:true});
 Object.assign(S.visit(remote,"csv"),{note:"iPhone",later:true});
 const both=S.merge(local,remote);
 assert.equal(both.records.csv.note,"PC\n——\niPhone");
 assert.equal(both.records.csv.star,true);
 assert.equal(both.records.csv.later,true);
 assert.deepEqual(S.merge(both,remote),both);
 remote.records.csv.note="x".repeat(4000);
 assert.throws(()=>S.merge(both,remote),/4.000/);
 assert.equal(local.records.csv.note,"PC");
});

test("A remote adapter must surface a stale version instead of replacing another device",async()=>{
 let row=null;
 const adapter=S.transfer({
  get:async()=>row,
  put:async(revision,backup)=>{
   if((row?.revision??null)!==revision)return false;
   row={revision:1,backup};return true;
  }
 });
 const snapshot={version:2,newtab:{done:[24]}};
 await adapter.push(null,snapshot);
 await assert.rejects(adapter.push(null,{version:2,newtab:{done:[]}}),/đã đổi/);
 assert.deepEqual((await adapter.pull()).backup,snapshot);
});
