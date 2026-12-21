import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import fs from "node:fs";

const read=name=>fs.readFileSync(new URL("../extension/"+name+".js",import.meta.url),"utf8");
const target={addEventListener(){}};
const {Daily,PayCloud}=vm.runInNewContext(read("daily")+read("cloud")+";({Daily,PayCloud})",
 {PayStudy:{transfer:p=>p},modal:target,document:target,addEventListener(){},setInterval(){}});
test("Check-in uses Vietnam midnight, validates real dates, rejects future dates and deduplicates merges",()=>{
 assert.equal(Daily.date(Date.parse("2026-12-20T16:59:59Z")),"2026-12-20");
 assert.equal(Daily.date(Date.parse("2026-12-20T17:00:00Z")),"2026-12-21");
 const rows=Daily.restore(["2026-02-29","2026-12-22","2026-12-20","2026-12-19","2026-12-20",null,"bad"],"2026-12-21");
 assert.deepEqual([...rows],["2026-12-19","2026-12-20"]);
 assert.deepEqual({...Daily.stats(rows,"2026-12-21")},{best:2,streak:2,checked:false});
 assert.equal(Daily.stats(rows,"2026-12-22").streak,0);
 assert.equal(Daily.stats([...rows,"2026-12-21"],"2026-12-21").streak,3);
});
test("No automatic first overwrite, stale edit, deleted row or rollback",()=>{
 const base={hash:"same",revision:8},row={revision:8},remote={revision:9};
 assert.equal(PayCloud.direction(null,"same",row),"compare");
 assert.equal(PayCloud.direction(base,"same",null),"compare");
 assert.equal(PayCloud.direction(base,"same",{revision:7}),"compare");
 assert.equal(PayCloud.direction(base,"same",row),"same");
 assert.equal(PayCloud.direction(base,"same",remote),"pull");
 assert.equal(PayCloud.direction(base,"changed",row),"push");
 assert.equal(PayCloud.direction(base,"changed",remote),"compare");
});
test("Older copies are capped, never duplicated, and give way to the main save",()=>{
 let quota=5e6,clock=Date.parse("2026-12-20T10:00:00+07:00");const store=new Map();
 const localStorage={getItem:k=>store.get(k)??null,removeItem:k=>store.delete(k),setItem(k,v){
  let used=v.length;for(const [key,text] of store)if(key!==k)used+=text.length;
  if(used>quota)throw Error("QuotaExceededError");store.set(k,v);
 }};
 const messages=[];
 const app=vm.runInNewContext(read("daily")+read("progress")+`;Date.now=now;({versions,keepVersion,reopen(){revision=localStorage.getItem(STATE_KEY);keptDay="";},save(note){
   S={area:0,paid:new Set(),done:new Set(),claim:new Set(),seen:new Set(),taken:new Set(),learning:{records:{csv:{note}}}};return saveState();
  }})`,{S:null,now:()=>clock,localStorage,PayCloud:{changed(){}},notify:m=>messages.push(m),$:()=>target,addEventListener(){}});
 const raw=(n,size=0)=>JSON.stringify({done:[n],learning:{records:{}},pad:"x".repeat(size)});
 const kept=()=>[...app.versions()].map(v=>v.state.done[0]);
 for(let n=0;n<12;n++)assert.ok(app.keepVersion("QA",raw(n)));
 assert.deepEqual(kept(),[11,10,9,8,7,6,5,4,3,2]);
 assert.ok(app.keepVersion("QA",raw(5)));assert.equal(kept().length,10);
 assert.equal(new Set([...app.versions()].map(v=>v.at)).size,10);
 for(let n=20;n<24;n++)assert.ok(app.keepVersion("QA",raw(n,300000)));
 assert.deepEqual(kept(),[23,22,21]);assert.ok(store.get("payai-history-v1").length<=1e6);
 // One copy above the cap is refused and the earlier copies stay.
 assert.equal(app.keepVersion("QA",raw(30,1e6)),false);assert.deepEqual(kept(),[23,22,21]);
 assert.equal(app.keepVersion("QA","not JSON"),false);
 // The first change of a day keeps how the last day ended, once.
 store.clear();app.save("ngày đầu");app.save("cuối ngày đầu");assert.equal(app.versions().length,0);
 clock+=86400000;app.save("hôm sau");app.save("hôm sau, thêm");app.reopen();app.save("hôm sau, tab mới");
 assert.deepEqual([...app.versions()].map(v=>v.state.learning.records.csv.note),["cuối ngày đầu"]);
 // A full disk drops the older copies, never the save itself.
 app.keepVersion("QA",raw(1,200000));quota=store.get("payai-history-v1").length+300;
 app.save("ghi chú dài "+"y".repeat(400));
 assert.equal(app.versions().length,0);assert.match(store.get("payai-newtab-v1"),/ghi chú dài/);
 assert.match(messages.at(-1),/hết chỗ/);
});
test("Login limits configuration to a Supabase project and public key",()=>{
 const url="https://exampleinvalid.supabase.co",key=["sb","publishable","testfixtureonly"].join("_");
 assert.ok(PayCloud.valid(url,key));
 for(const host of ["http://exampleinvalid.supabase.co",url+".example.invalid",url+"/redirect"])assert.ok(!PayCloud.valid(host,key));
 for(const bad of ["secret","service_role","anon",""])assert.ok(!PayCloud.valid(url,bad));
});
