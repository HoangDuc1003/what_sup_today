import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {generateKeyPairSync,webcrypto} from "node:crypto";
import {freeze,open,capture,grade} from "./examiner/session.mjs";
const ctx=vm.createContext({crypto:webcrypto,TextEncoder});
const src=["hr-evidence","hr-validation","hr-papers","hr-sprint","hr-training"].map(n=>fs.readFileSync(new URL("../"+n+".js",import.meta.url),"utf8")).join("\n");
vm.runInContext(src+"\nglobalThis.mods={H:HrSprint,E:HrEvidence,V:HrValidation,T:HrTraining};",ctx);
const {H,E,V,T}=ctx.mods;
const J=o=>JSON.parse(JSON.stringify(o));
const base=()=>({mode:"nvidia",done:{},at:{},off:{},cut:[],hrSprint:{}});
const plan=(d=base())=>H.plan("2026-12-14",d,()=>true,null);
const start=Date.parse("2026-12-14T03:00:00Z"),day=86400000;
const history=rs=>H.normalize({runs:Object.fromEntries(rs.map(r=>[E.key(r),r]))});
const attempt=(b,patch={})=>{
  const t=Date.parse(b.iso+"T03:00Z");
  return {...b,start:t,end:t+H.limit(b)*60000,level:0,cause:"language",proof:"first.cpp",novelty:"new",noSamples:true,
    impl:10,compileMinutes:3,compileAttempts:2,syntaxSeverity:"minor",syntaxErrors:1,wa:1,tle:0,lost:6,
    q:H.coding(b).map(()=>({result:"ac",submit:14,ac:15})),...patch};
};
test("V3 orders seven phases in 180 minutes, with four bounded optional blocks and a short last day",()=>{
  const p=plan();
  let count=0;
  for(const d of Object.values(p)){
    if(d.iso===H.last){assert.equal(d.budget,120);continue;}
    assert.equal(d.planVersion,3);
    assert.deepEqual(J(d.blocks.map(b=>[b.from,b.size,H.limit(b)])),[[540,45,35],[600,60,60],[840,45,20],[1080,30,20]]);
    assert.equal(d.budget,180);
    for(const b of d.blocks){
      count+=+H.isExtra(b);
      const sum=steps=>steps.reduce((m,[n])=>m+n,0);
      assert.equal(sum(H.protocol(b)),b.size);
      assert.equal(sum(H.activeProtocol(b)),H.limit(b));
      assert.ok(T.practice(b));
      const t=start+H.limit(b)*60000;
      assert.equal(H.stage({...b,start},t-1).ended,false);
      assert.equal(H.stage({...b,start},t).ended,true);
      assert.equal(H.stampMinute({...b,start},t),null);
    }
  }
  assert.equal(count,4);
  assert.equal(T.pairs.length,7);assert.equal(T.milestones.length,12);
  assert.equal(new Set(Object.values(E.rootCauses)).size,10);
  for(const c of Object.keys(E.rootCauses))assert.ok(H.causes[c]);
  const d=base(),today=p["2026-12-14"],old=attempt({...today.blocks[1],planVersion:2},{end:start+45*60000});
  d.hrSprint=history([old]);
  assert.equal(plan(d)[today.iso].planVersion,2);
  assert.equal(plan(d)["2026-12-15"].planVersion,3);
  assert.equal(H.limit(H.rows(d)[0]),45);
  assert.equal(H.isAdvanced(H.rows(d)[0]),true);
});
test("Recall crosses sprint and year, preserves first answer across sync and ignores fabricated dates",()=>{
  const b=plan()["2026-12-22"].blocks[1],r=attempt(b);
  const d=base();d.hrSprint=history([r]);
  const run=E.key(r),iso="2027-01-05",id=iso+"@"+run;
  assert.equal(H.recallFocus(H.rows(d),iso)[0].run,run);
  assert.equal(H.recallFocus(H.rows(d),"2027-01-06").length,0);
  const at=r.start+14*day,v={run,at,answer:"first"};
  const wrap=x=>({...d.hrSprint,reviews:{[id]:x}});
  const rated={...v,rated:at+10,result:"independent"};
  for(const x of [v,{...rated,answer:"late",at:at+1}]){
    for(const [a,b] of [[rated,x],[x,rated]]){
      const merged=H.merge(wrap(a),wrap(b));
      assert.deepEqual(J(merged.reviews[id]),rated);
      assert.deepEqual(J(H.normalize(merged)),J(merged));
      assert.deepEqual(J(H.merge(merged,merged)),J(merged));
    }
  }
  assert.equal(H.normalize(wrap({...v,at:at-day})).reviews,undefined);
  assert.equal(H.normalize(wrap({...v,run:"no-such-run"})).reviews,undefined);
  assert.equal(H.normalize(wrap({...v,answer:" "})).reviews,undefined);
  assert.equal(E.date(Date.parse("2026-12-31T17:00Z")),"2027-01-01");
});
test("Skill proof is separate from checkboxes, samples and assistance. Retention needs two distinct gaps",()=>{
  const d=base(),p=plan();
  d.done["oa-32"]=1;
  assert.equal(E.states(d,H.last).length,0);
  const r=attempt(p["2026-12-14"].blocks[1],{skillId:"cpp"});
  const next=(n,patch)=>attempt(p["2026-12-"+n].blocks[1],{skillId:"cpp",...patch});
  const b=next(16,{level:1}),c=next(18,{noSamples:false}),t=next(20,{reviewed:start+7*day,fix:"tested",variant:"different",invariant:"holds",complexity:"O(n)",counterexample:"negative",impl:20});
  d.hrSprint=history([b,c]);let s=E.states(d,H.last)[0];
  assert.equal(s.confidenceLevel,"Unknown");assert.equal(s.successRate,null);assert.equal(s.wrongAnswerCount,null);
  d.hrSprint=history([r,b,c,t]);
  const run=E.key(r),reviews=d.hrSprint.reviews={};
  const state=()=>E.states({hrSprint:H.normalize(d.hrSprint)},H.last)[0];
  s=state();
  assert.equal(s.assistedAttempts,1);
  assert.deepEqual(J(s.successRate),{passed:2,total:2});
  assert.equal(s.medianImplementationTime,15);assert.equal(s.syntaxErrorCount,2);assert.equal(s.priority,null);
  for(const n of [1,3]){
    const at=r.start+n*day;
    reviews[E.date(at)+"@"+run]={at,run,rated:at+1,answer:"my own answer",result:"independent"};
    assert.equal(state().confidenceLevel,n===1?"Observed":"TransferConfirmed");
  }
  const z=next(22,{q:[{result:"wrong"}]});
  d.hrSprint=H.merge(d.hrSprint,history([z]));
  assert.equal(state().newIndependentAttempts,3);assert.ok(state().priority>0);
  const replay=attempt({...r,iso:"2026-12-16"});
  d.hrSprint=history([r,replay]);assert.equal(state().newIndependentAttempts,1);
});
const key=generateKeyPairSync("ed25519").privateKey;
function source(n,mixed=true){
  // Synthetic protocol fixtures, never a validation bank.
  const code=i=>({type:"code",prompt:"protocol fixture "+n+"-"+i,skills:["oa-32"],
    tests:["a","b"].map(input=>({input,expected:"secret-"+input,oracle:"secret-"+input}))});
  const choice=i=>({type:"choice",prompt:"pick "+n+"-"+i,options:["a","b","c"],answer:1,skills:["math"]});
  return {independent:true,source:"original",unexposed:true,oracleChecked:true,language:"C++17",scenario:mixed?"mixed":"coding",
    stage:"blind",id:"test-"+n,version:"1",generator:"fixture",seed:"s"+n,oracle:"unit",
    questions:[code(1),code(2),...(mixed?Array.from({length:18},(_,i)=>choice(i)):[])]};
}
const flags={unassisted:true,noSamples:true,fresh:true,review:5,syntax:"none",checked:true,invariant:"I",complexity:"C",counterexample:"X"};
function prepare(n,mixed=true,mutate=()=>{},issuer=key){
  const s=source(n,mixed),time=start+n*day;mutate(s);
  const pack=freeze(s,start-1000),{receipt,paper}=open(pack,issuer,time);
  const answers=s.questions.map(q=>q.type==="choice"?1:{source:"program",firstRun:22,firstSubmit:25,firstAC:26});
  const snapshot=capture(pack,issuer,receipt,{answers,language:"C++17"},time+55*60000);
  const results=snapshot.record.answers.slice(0,2).map(a=>({status:"ok",sourceHash:a.sourceHash,outputs:["secret-a","secret-b"]}));
  const finish=(patch={})=>grade(pack,issuer,receipt,[snapshot],{...flags,results,...patch},time+3600000);
  return {pack,receipt,paper,snapshot,finish,results,time,answers};
}
const receiptMap=async events=>{
  for(const e of events)assert.ok(await V.verify(e));
  return Object.fromEntries(events.map(e=>[e.signature,e]));
};
test("Examiner freezes prerequisites and separates learner-safe fields from all hidden cases",()=>{
  const {receipt,paper,pack,time,answers,finish,snapshot,results}=prepare(0);
  assert.doesNotMatch(JSON.stringify({receipt,paper}),/secret-|oracle|answer|skills|expected|patternName|tests|sourceHash/);
  assert.equal(pack.knowledge.K2.length,0);
  for(const change of [{source:"public"},{unexposed:false},{independent:false},{stage:"calibration"}])
    assert.throws(()=>freeze({...source(1),...change},time));
  const s=source(1);s.questions[1].skills=["future"];
  assert.throws(()=>freeze(s,time),/prerequisite/);
  const wrong=source(1);wrong.questions[1].tests[0].oracle="other";
  assert.throws(()=>freeze(wrong,time),/oracle/);
  assert.throws(()=>capture(pack,key,receipt,{answers,language:"Python 3"},time+3500000));
  assert.throws(()=>capture(pack,key,receipt,{answers,language:"C++17"},time+3600000),/closed/);
  assert.equal(finish().body.correct,20);
  results[0].outputs.pop();assert.equal(finish().body.ac,1);
  results[1].sourceHash="newer";assert.equal(finish().body.ac,0);
  snapshot.record.answers[0].source="changed";assert.throws(()=>finish(),/changed/);
  pack.src.questions[0].prompt="edited";assert.throws(()=>open(pack,key,time),/changed/);
});
test("Section locks reject late changes. Missing sections and skipped questions get zero",()=>{
  const s={...source(1),scenario:"locked",sectionMinutes:15},pack=freeze(s,start-1);
  const {receipt,paper}=open(pack,key,start);
  const a={language:"C++17",answers:s.questions.map(q=>q.type==="choice"?1:null)};
  assert.throws(()=>capture(pack,key,receipt,a,paper.choiceDeadline,"choice"));
  assert.throws(()=>capture(pack,key,receipt,a,start,"code"));
  a.answers[2]=null;
  const snapshot=capture(pack,key,receipt,a,paper.choiceDeadline-1,"choice");
  const score=grade(pack,key,receipt,[snapshot],flags,start+3600000);
  assert.equal(score.body.correct,17);assert.equal(score.body.inTime,false);
  assert.throws(()=>grade(pack,key,receipt,[snapshot,snapshot],flags,start+3600000));
});
test("Signed evidence alone contributes to S/S+. Open, reused, edited and assisted attempts break the chain",async()=>{
  const a=prepare(0),b=prepare(1,false),c=prepare(2),pair=(p,patch)=>[p.receipt,p.finish(patch)],events=[...pair(a),...pair(b),...pair(c)];
  const gate=async ar=>H.readiness([],await receiptMap(ar)).rank;
  assert.equal(await gate(events.slice(0,4)),"S");assert.equal(await gate(events),"S+");
  assert.equal(await gate([a.finish(),b.finish()]),"building","orphan grades cannot grant rank");
  assert.equal(await gate([...pair(a),...pair(c)]),"building");
  for(const change of [{fresh:false},{checked:false},{review:4},{noSamples:false},{unassisted:false},{invariant:""},{syntax:"unknown"}]){
    assert.equal(await gate([...pair(a),...pair(b,change)]),"building");
  }
  assert.equal(await gate([...pair(a,{syntax:"severe"}),...pair(b,{syntax:"severe"})]),"building");
  assert.equal(await gate([...pair(a),...pair(b),c.receipt]),"building");
  assert.equal(await gate([...pair(a),...pair(prepare(1,false,s=>{s.questions[0].prompt=a.pack.src.questions[0].prompt;}))]),"building");
  assert.equal(await gate([...pair(a),...pair(prepare(1,false,()=>{},generateKeyPairSync("ed25519").privateKey))]),"building");
  const bad=J(a.finish());bad.body.ac=1;
  assert.equal(await V.verify(bad),false);
  const raw=await receiptMap(events);
  const combined=H.merge({exams:raw},{exams:await receiptMap([a.receipt])});
  assert.equal(H.readiness([],combined.exams).rank,"S+");
  assert.deepEqual(J(H.normalize(combined)),J(combined));
  assert.ok(V.pending({hrSprint:{exams:await receiptMap([a.receipt])}},a.time));
  assert.equal(V.pending({hrSprint:combined},a.time+3600000),undefined);
});

test("Novelty follows exposure across skills, reserve and unfinished attempts",()=>{
  const p=plan(),d=base(),a=attempt(p["2026-12-14"].blocks[1],{skillId:"cpp"});
  const b=attempt({...a,iso:"2026-12-16"},{skillId:"python"});
  d.hrSprint=history([a,b]);
  const states=()=>E.states(d,H.last);
  assert.equal(states().reduce((n,s)=>n+s.newIndependentAttempts,0),1);
  assert.equal(states().find(s=>s.skillId==="python").newIndependentAttempts,0);
  const {end,q,...opened}=a;
  d.hrSprint=history([opened,b]);
  assert.equal(states().reduce((n,s)=>n+s.newIndependentAttempts,0),0);
  const swapped=attempt({...a,alt:true});
  d.hrSprint=history([swapped,b]);
  assert.equal(states().reduce((n,s)=>n+s.newIndependentAttempts,0),1);
});
test("Matching opening is required and a verified receipt survives a tampered merge",async()=>{
  const a=prepare(0),b=prepare(1,false);
  const grades=await receiptMap([a.finish(),b.finish()]),opens=await receiptMap([a.receipt,b.receipt]);
  assert.ok(V.history(grades).every(r=>r.missingOpen&&!r.valid&&!r.qualified));
  for(const [x,y] of [[grades,opens],[opens,grades]])assert.equal(V.rank(V.history(V.merge(x,y))),"S");
  const g=a.finish(),tampered=J(g);tampered.body.correct--;
  assert.equal(await V.verify(tampered),false);
  for(const [x,y] of [[grades,{[g.signature]:tampered}],[{[g.signature]:tampered},grades]])
    assert.ok(V.verified(V.merge(x,y)[g.signature]));
});
test("The strict >80% gate and complete coding gate are distinct",async()=>{
  const a=prepare(0),b=prepare(1,false),c=prepare(2,true,s=>{
    s.questions.splice(2,0,{...s.questions[0],prompt:"extra coding fixture"});
  });
  const events=[a.receipt,a.finish(),b.receipt,b.finish(),c.receipt,c.finish()];
  const rows=V.history(await receiptMap(events));
  assert.equal(rows.at(-1).correct,20);assert.equal(rows.at(-1).total,21);
  assert.equal(rows.at(-1).qualified,true);
  assert.equal(V.rank(rows),"building");
  const bad=a.finish({results:[]});
  assert.equal(V.history(await receiptMap([a.receipt,bad]))[0].qualified,false);
});
test("Knowledge snapshots are bound to each manifest without changing the curriculum version",()=>{
  const s=source(1),p=plan(),r=attempt(p["2026-12-14"].blocks[1]);
  const at=r.end+1000;
  const a=freeze(s,at),b=freeze(s,at,{hrSprint:history([r])});
  assert.equal(a.course,b.course);assert.notEqual(a.manifest,b.manifest);
  assert.equal(b.knowledge.K2.length,1);
  const empty=source(2);empty.questions[0].tests[0].expected="";empty.questions[0].tests[0].oracle="";
  assert.doesNotThrow(()=>freeze(empty,at));
});

test("Every V3 technical block has an actionable answer-free prompt during the timer",()=>{
  for(const day of Object.values(plan())){
    if(day.planVersion!==3)continue;
    const b=day.blocks.find(x=>x.slot===2);
    assert.ok(T.foundationFor(b).length>70);
    assert.doesNotMatch(T.foundationFor(b),/Tự thực hiện một mục tiêu của task/);
    assert.ok(T.blankFor(day.iso));assert.ok(T.questionFor(day.iso));
  }
});
