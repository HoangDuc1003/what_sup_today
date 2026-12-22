import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {audit} from "../tools/check-payai-ledger.cjs";

const read=p=>fs.readFileSync(new URL("../"+p,import.meta.url),"utf8");
const {stages,normalize,inspect,restore}=vm.runInNewContext(read("extension/reviews.js")+";PayReviews",{URL});
const course=vm.runInNewContext(read("payai/course.js")+";PayCourse");
const valid=values=>({values,checks:[true,true,true],notes:"QA fixture, local only",commit:"abcdef0",cmd:"./mvnw verify"});
test("every three-week milestone requires independent evidence fields, not game credit",()=>{
 assert.equal(stages.length,6);
 for(const [i,g] of stages.entries()){
  assert.ok(course.weeks[g.week-1].gate);
  assert.equal(inspect(g).label,"Chưa ghi");
  assert.equal(inspect(g,{xp:9999,done:72}).ok,false);
  const r=valid([["1","0"],["2","0"],["1","20"],["1e-5","0"],["6","0"],["45","0"]][i]);
  assert.equal(inspect(g,r).ok,true);
  assert.equal(inspect(g,r).peer,false);
  assert.equal(inspect(g,{...r,peer:"https://user@example.org/pr/12"}).peer,false);
  assert.equal(inspect(g,{...r,peer:"https://example.org/pr/12"}).peer,true);
  for(const patch of [{blocked:true},{commit:""},{cmd:" "},{notes:""},{checks:[true,false,true]},
   {values:["","0"]},{values:["NaN","0"]},{values:["-1","0"]},{values:[r.values[0],"21"]}]){
   assert.equal(inspect(g,{...r,...patch}).ok,false);
  }
 }
});
test("lab thresholds stay meaningful across JSON import",()=>{
 const raw=restore({3:{...valid(["7","0"]),unknown:123},6:{checks:["true",true,1],values:[2,null]},42:{}});
 assert.equal(raw[3].unknown,undefined);
 assert.equal(inspect(stages[0],raw[3]).ok,true);
 assert.equal(raw[42],undefined);
 assert.equal(inspect(stages[1],raw[6]).ok,false);
 for(const [i,x] of [[0,"0"],[1,"1"],[2,"1.5"],[3,"1.1e-5"],[4,"2"],[5,"45.1"]])
  assert.equal(inspect(stages[i],normalize(valid([x,"0"]))).ok,false);
});
function fixture(){
 const snapshot=()=>({A:70,B:50,transferId:"tx",entries:[{wallet:"A",delta:-30,transferId:"tx"},{wallet:"B",delta:30,transferId:"tx"}],
  outbox:[{eventId:"evt",type:"TransferPosted",transferId:"tx"}]});
 const run=()=>({firstKey:"test",retryKey:"test",returnedId:"tx",beforeRetry:snapshot(),afterRetry:snapshot()});
 const rollback=run();
 rollback.beforeRetry={A:100,B:20,entries:[],outbox:[]};
 return {rollback,lostReply:run()};
}
test("ledger accepts either row order and rejects duplicate or inconsistent settlement",()=>{
 const good=fixture();good.lostReply.afterRetry.entries.reverse();
 assert.deepEqual(audit(good),[]);
 for(const fn of [
  r=>delete r.rollback,r=>r.rollback.beforeRetry.A=70,r=>r.rollback.beforeRetry.entries.push({}),
  r=>r.rollback.afterRetry.entries[1].delta=29,r=>r.lostReply.afterRetry.entries.push({}),
  r=>r.lostReply.afterRetry.outbox.push(r.lostReply.afterRetry.outbox[0]),
  r=>r.lostReply.afterRetry.outbox[0].eventId="new",r=>r.lostReply.retryKey="another",
  r=>r.lostReply.returnedId="wrong",r=>r.lostReply.beforeRetry=null,
  r=>r.lostReply.afterRetry.entries=[null,null],r=>r.lostReply.afterRetry.A=69,
  r=>r.rollback.afterRetry.outbox[0].transferId="wrong"
 ]){
  const bad=fixture();fn(bad);assert.ok(audit(bad).length,String(fn));
 }
});
