import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {audit} from "../tools/check-payai-ledger.cjs";

const read=p=>fs.readFileSync(new URL("../"+p,import.meta.url),"utf8");
function fixture(){
 const snapshot=()=>({A:70,B:50,transferId:"tx",entries:[{wallet:"A",delta:-30,transferId:"tx"},{wallet:"B",delta:30,transferId:"tx"}],
  outbox:[{eventId:"evt",type:"TransferPosted",transferId:"tx"}]});
 const run=()=>({firstKey:"test",retryKey:"test",returnedId:"tx",beforeRetry:snapshot(),afterRetry:snapshot()});
 const rollback=run();
 rollback.beforeRetry={A:100,B:20,entries:[],outbox:[]};
 return {rollback,lostReply:run()};
}
test("The week 6 example shown in the lesson passes the ledger check",()=>{
 const labFor=vm.runInNewContext(read("payai/learn/lab.js")+";labFor");
 assert.deepEqual(audit(JSON.parse(labFor({n:6,i:3}).find(l=>l.title.includes("week6.json")).code)),[]);
});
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
