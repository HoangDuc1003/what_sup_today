import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const ctx=vm.createContext({});
vm.runInContext(["hr-papers.js","hr-evidence.js","hr-validation.js","hr-sprint.js"].map(name=>fs.readFileSync(new URL("../"+name,import.meta.url),"utf8")).join("\n")+"\nglobalThis.H=HrSprint;",ctx);
const H=ctx.H, empty=()=>({mode:"nvidia",done:{},at:{},off:{},cut:[],hrSprint:{}});
const plan=(data=empty(),iso="2026-12-14")=>H.plan(iso,data,()=>true,null);
const blocks=p=>Object.values(p).flatMap(d=>d.blocks);
const wrap=r=>({runs:{[r.start+"-"+r.id]:r}});
const round=r=>Object.values(H.normalize(wrap(r)).runs||{})[0];
const start=Date.parse("2026-12-14T11:00Z");
const attempt=(b,patch={})=>({...b,start,end:start+H.limit(b)*60000,level:0,novelty:"new",cause:"none",proof:"original.cpp",q:H.coding(b).map(()=>({result:"ac",submit:9,ac:10})),...patch});
test("all unstarted Python blocks from Dec 14 replaced in place, including tonight",()=>{
  const p=plan(), all=blocks(p), today=p["2026-12-14"].blocks.find(b=>b.slot===3);
  assert.equal(today.id,"oa-70");
  assert.equal(today.kind,"cppOA");assert.equal(today.language,"C++");assert.equal(today.from,1080);assert.equal(today.size,30);assert.equal(H.limit(today),20);
  const evenings=all.filter(b=>b.kind==="cppOA");
  assert.equal(evenings.length,12);
  assert.equal(all.filter(b=>H.python(b.kind)).length,0);
  assert.equal(evenings.reduce((s,b)=>s+b.size,0),360);
  assert.ok(evenings.every(b=>H.coding(b).length===1&&H.isBlind(b.kind)&&H.difficulty(b)==="Medium+"));
  const ids=all.flatMap(b=>[...H.coding(b),...H.coding({...b,alt:true})]);
  assert.equal(new Set(ids).size,ids.length);
  assert.equal(all.filter(b=>H.mock(b.kind)).length,5);
  assert.ok(all.filter(b=>H.mock(b.kind)).flatMap(H.coding).every(s=>H.problemUrl(s).includes("hackerrank.com")));
  assert.deepEqual(Array.from(all.filter(b=>H.difficulty(b)==="Hard").map(b=>b.iso)),["2026-12-18","2026-12-22","2026-12-24"]);
  assert.ok(all.filter(b=>b.slot===1).every(b=>H.difficulty(b)!=="Hard"));
  assert.equal(p["2026-12-25"].budget,120);
});
test("same-day V2 pin does not prevent the new evening task; old runs untouched",()=>{
  const d=empty(), legacy={id:"nv-c-pointers",iso:"2026-12-14",kind:"memory",slot:2,planVersion:2,start:start-3600000};
  d.hrSprint=H.normalize(wrap(legacy));
  let p=plan(d), b=p["2026-12-14"].blocks.find(b=>b.slot===3);
  assert.equal(p["2026-12-14"].planVersion,2);
  assert.equal(b.id,"oa-70");assert.equal(b.from,1080);assert.equal(H.limit(b),20);
  const old={id:"oa-63",iso:"2026-12-14",kind:"pyB",slot:3,planVersion:2,start};
  d.hrSprint=H.normalize(wrap(old));p=plan(d);
  b=p["2026-12-14"].blocks.find(b=>b.slot===3);
  assert.equal(b.id,"oa-63");assert.equal(b.language,"Python 3");
  assert.equal(H.coding(b)[0],"python-mutations");
  d.hrSprint={};d.done["oa-63"]=1;d.at["oa-63"]="2026-12-14";d.hrSprint=H.normalize(wrap(legacy));p=plan(d);
  assert.ok(!p["2026-12-14"].blocks.some(b=>b.id==="oa-70"),"do not double-charge a completed old slot");
});
test("replacement evidence survives normalize, merge, alt and replay without converting legacy Python",()=>{
  const b=plan()["2026-12-14"].blocks.find(b=>b.kind==="cppOA"),r=attempt(b,{alt:true});
  const n=round(r);assert.ok(n.end);assert.equal(n.kind,"cppOA");assert.equal(H.coding(n)[0],H.coding(r)[0]);
  assert.equal(H.completesTask(n),true);assert.equal(H.completesTask({...n,level:1}),false);
  assert.equal(Object.values(H.merge(wrap(r),wrap({...r,end:undefined})).runs)[0].proof,r.proof);
  const invalid=round({...r,id:"oa-71"});assert.equal(invalid,undefined);
  assert.equal(round({...r,slot:2}),undefined);
  const d=empty();d.hrSprint=H.normalize(wrap(r));
  assert.equal(plan(d)["2026-12-14"].blocks.find(x=>x.run).id,r.id);
  assert.equal(plan(d)["2026-12-14"].blocks.filter(x=>x.slot===3).length,1);
});
test("medium, advanced and hard bank identity persists even when syncing stale clients",()=>{
  const all=blocks(plan()),a=all.find(b=>b.tier==="advanced"),b=all.find(b=>b.tier==="hard");
  for(const x of [a,b]){
    const r=attempt(x),n=round(r);
    assert.equal(n.tier,x.tier);assert.equal(H.coding(n)[0],H.coding(x)[0]);
    const stale={...r,tier:"medium"},draft={...r,end:undefined};
    assert.notEqual(H.coding(stale)[0],H.coding(r)[0]);
    for(const [l,m] of [[draft,stale],[stale,draft]]){
      const v=Object.values(H.merge(wrap(l),wrap(m)).runs)[0];
      assert.equal(v.tier,x.tier);assert.equal(v.end,undefined);
    }
  }
});
test("time budgets and phase cutoffs stay consistent; rest and taper never add evening work",()=>{
  const p=plan();
  for(const d of Object.values(p)){
    assert.equal(d.budget,d.iso==="2026-12-25"?120:180);
    for(const b of d.blocks.filter(b=>b.kind==="cppOA")){
      const sum=xs=>xs.reduce((s,[n])=>s+n,0);
      assert.equal(sum(H.protocol(b)),30);
      assert.equal(sum(H.activeProtocol(b)),20);
    }
  }
  const d=empty();d.off["2026-12-14"]=1;
  assert.equal(plan(d)["2026-12-14"].blocks.length,0);
  assert.equal(H.plan("2026-12-14",empty(),()=>true,"2026-12-15")["2026-12-14"].blocks.length,0);
});
