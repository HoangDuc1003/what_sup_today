import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const context=vm.createContext({});
vm.runInContext(["hr-papers.js","hr-evidence.js","hr-validation.js","hr-sprint.js"].map(name=>fs.readFileSync(new URL("../"+name,import.meta.url),"utf8")).join("\n")+"\nglobalThis.H=HrSprint;",context);
const H=context.H;
const empty=()=>({mode:"nvidia",done:{},at:{},off:{},cut:[],hrSprint:{}});
const day=(iso,data=empty())=>H.plan(iso,data,()=>true,null,3,false)[iso];
const drill=(iso,data=empty())=>day(iso,data).blocks.filter(b=>b.kind==="drill"&&b.id);
function record(b,patch={}){
  const start=Date.parse(b.iso+"T00:00:00+07:00")+b.from*60000;
  return {id:b.id,kind:b.kind,iso:b.iso,slot:b.slot,planVersion:b.planVersion,
    ...(b.tier?{tier:b.tier}:{}),start,end:start+10*60000,level:0,novelty:"new",cause:"none",
    proof:"test.cpp",q:[{result:"ac",submit:9,ac:10}],...patch};
}
const store=(data,records)=>{data.hrSprint=H.normalize({runs:Object.fromEntries(records.map(r=>[r.start+"-"+r.id,r]))});return data;};
test("new C++ drills from Dec 14 are Medium; historical drills and mocks are unchanged",()=>{
  const old=drill("2026-12-13")[0];
  assert.equal(H.isMedium(old),false);
  assert.ok(H.problemUrl(H.coding(old)[0]).includes("hackerrank.com"));
  const all=Object.values(H.plan("2026-12-14",empty(),()=>true,null,3,false)).flatMap(d=>d.blocks);
  const planned=all.filter(b=>b.kind==="drill"&&b.id);
  assert.ok(planned.length>=8);
  const slugs=planned.flatMap(b=>{
    assert.equal(H.isMedium(b),true);
    assert.equal(b.size,b.slot===1?45:60);assert.equal(H.limit(b),b.slot===1?20:60);
    return [...H.coding(b),...H.coding({...b,alt:true})];
  });
  assert.equal(new Set(slugs).size,slugs.length);
  assert.ok(slugs.every(s=>H.problemUrl(s).startsWith("https://leetcode.com/problems/")));
  assert.ok(all.filter(b=>H.mock(b.kind)).flatMap(H.coding).every(s=>H.problemUrl(s).includes("hackerrank.com")));
  assert.ok(all.filter(b=>H.python(b.kind)).flatMap(H.coding).every(s=>H.problemUrl(s).includes("hackerrank.com")));
});
test("existing old result and Medium run retain their original question across normalize and plan",()=>{
  const [a,b]=drill("2026-12-14"),old=record(a);delete old.tier;
  const modern=record(b,{alt:true});
  const data=store(empty(),[old,modern]);const [x,y]=H.rows(data);
  assert.equal(H.coding(x)[0],H.questions("drill",x.id)[0]);
  assert.equal(H.coding(y)[0],H.coding(modern)[0]);
  assert.equal(H.isMedium(x),false);assert.equal(H.isMedium(y),true);
  const planned=day(a.iso,data).blocks.filter(b=>b.run);
  assert.equal(H.isMedium(planned[0]),false);assert.equal(H.isMedium(planned[1]),true);
  assert.equal(H.completesTask(y),true);
  assert.equal(H.completesTask({...y,level:1}),false);
  assert.equal(H.completesTask({...y,q:[{result:"local"}]}),false);
});
test("sync never combines a Medium question with an untagged result",()=>{
  const b=drill("2026-12-14")[0],r=record(b),legacy={...r};delete legacy.tier;
  const draft={...r};delete draft.end;
  const keyed=x=>({runs:{[x.start+"-"+x.id]:x}});
  for(const merged of [H.merge(keyed(draft),keyed(legacy)),H.merge(keyed(legacy),keyed(draft))]){
    const got=Object.values(merged.runs)[0];
    assert.equal(got.tier,"medium");assert.equal(got.end,undefined);
  }
  assert.equal(Object.values(H.merge(keyed(r),keyed(legacy)).runs)[0].end,r.end);
  assert.equal(H.coding({...r,alt:true})[0],H.coding({...b,alt:true})[0]);
});
test("two distinct fast L0 ACs unlock at most one 30-minute stretch; no fake credit",()=>{
  const iso="2026-12-14", [a,b]=drill(iso),ra=record(a),rb=record(b);
  const data=store(empty(),[ra,rb]), before=JSON.stringify(data);
  const f=H.fastTrack(day(iso,data),data);
  assert.equal(f.count,2);assert.equal(f.saved,45);assert.equal(f.minutes,30);
  assert.ok(f.problems.every(p=>p.url.startsWith("https://leetcode.com/problems/")));
  assert.equal(JSON.stringify(data),before);
  assert.equal(H.fastTrack({...day(iso,data),taper:true},data),null);
  assert.equal(H.fastTrack({...day(iso,data),off:true},data),null);
  assert.equal(H.fastTrack({...day(iso,data),after:true},data),null);
  for(const bad of [{level:1},{novelty:"repeat"},{q:[{result:"local"}]},{end:rb.start+45*60000,q:[{result:"ac",submit:20,ac:30}]}]){
    const d=store(empty(),[ra,{...rb,...bad}]);assert.equal(H.fastTrack(day(iso,d),d),null);
  }
  const d=store(empty(),[ra,{...rb,end:undefined}]);assert.equal(H.fastTrack(day(iso,d),d),null);
  const dup=store(empty(),[ra,{...ra,start:ra.start+60000,end:ra.end+60000}]);assert.equal(H.fastTrack(day(iso,dup),dup),null);
});
test("invalid difficulty tags cannot reinterpret non-drill or pre-cutover results",()=>{
  const b=drill("2026-12-13")[0],r=record(b,{tier:"medium"});
  assert.equal(H.rows(store(empty(),[r])).length,0);
  assert.equal(H.problemUrl("https://example.com"),"");
});
test("no supplemental or assigned Medium problem overlaps another bank",()=>{
  const all=Object.values(H.plan("2026-12-14",empty(),()=>true,null,3,false)).flatMap(d=>d.blocks);
  const assigned=new Set(all.flatMap(b=>[...H.coding(b),...H.coding({...b,alt:true})]).map(H.problemUrl));
  const [a,b]=drill("2026-12-14"), data=store(empty(),[record(a),record(b)]);
  assert.ok(H.fastTrack(day(a.iso,data),data).problems.every(p=>!assigned.has(p.url)));
});
