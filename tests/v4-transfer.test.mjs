import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const ctx=vm.createContext({});
vm.runInContext(["hr-papers","hr-evidence","hr-validation","hr-sprint","hr-training"].map(n=>fs.readFileSync(new URL("../"+n+".js",import.meta.url),"utf8")).join("\n")+"\nglobalThis.mods={H:HrSprint,E:HrEvidence,T:HrTraining};",ctx);
const {H,E,T}=ctx.mods, L=T.lab, J=x=>JSON.parse(JSON.stringify(x));
const empty=()=>({mode:"nvidia",done:{},at:{},off:{},cut:[],hrSprint:{}});
const plan=()=>H.plan("2026-12-14",empty(),()=>true,null);
const run=(iso="2026-12-14")=>{const b=plan()[iso].blocks.find(b=>b.slot===2);return {id:b.id,iso:b.iso,slot:b.slot,kind:b.kind,planVersion:3,start:Date.parse(iso+"T02:00:00Z"),labVersion:1};};
const wrap=r=>({runs:{[E.key(r)]:r}});
const saved=r=>H.normalize(wrap(r)).runs[E.key(r)];
const close=r=>({...r,end:r.start+35*60000,level:0,cause:"none",novelty:"new",proof:"synthetic test only",q:[{result:"local"}]});
const seal=(r,answers=[0,null,-1],offset=30)=>({...r,lab:{at:r.start+offset*60000,answers,reason:"first prediction"}});
const sum=a=>a.reduce((s,v)=>s+v,0);
const brute={
  signed:({a,k,m})=>{let n=0;for(let i=0;i<a.length;i++)for(let j=i+m;j<=a.length;j++)n+=+(sum(a.slice(i,j))===k);return n;},
  window:({a,b,k})=>{let n=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<=a.length;j++){const xs=a.slice(i,j);if(new Set(xs).size===xs.length&&sum(b.slice(i,j))<=k)n=Math.max(n,j-i);}return n;},
  pair:({a,b,k})=>{let n=0;for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)if(i!==j&&a[i]+b[j]===k)n++;return n;},
  capacity:({a,k})=>{let best=Infinity;for(let mask=0;mask<2**(a.length-1);mask++){const groups=[];let s=a[0];for(let i=1;i<a.length;i++){if(mask&(1<<(i-1))){groups.push(s);s=0;}s+=a[i];}groups.push(s);if(groups.length<=k)best=Math.min(best,Math.max(...groups));}return best;},
  paths:({n,e})=>{let best=Infinity;const walk=(u,seen,weights)=>{if(u===n-1){best=Math.min(best,sum(weights)-Math.max(0,...weights));return;}for(const [v,w,c] of e)if(v===u&&!seen.has(w)){const next=new Set(seen);next.add(w);walk(w,next,[...weights,c]);}};walk(0,new Set([0]),[]);return Number.isFinite(best)?best:-1;},
  deadline:({d,p,k})=>{let best=0;for(let mask=0;mask<2**d.length;mask++){const xs=d.map((_,i)=>i).filter(i=>mask&(1<<i));xs.sort((i,j)=>d[i]-d[j]);if(xs.every((i,j)=>j+1<=d[i]*k))best=Math.max(best,sum(xs.map(i=>p[i])));}return best;},
  partition:({a,k})=>{let best=Infinity;for(let mask=0;mask<2**(a.length-1);mask++){const groups=[];let g=[a[0]];for(let i=1;i<a.length;i++){if(mask&(1<<(i-1))){groups.push(g);g=[];}g.push(a[i]);}groups.push(g);if(groups.length===k)best=Math.min(best,sum(groups.map(g=>Math.max(...g)-Math.min(...g))));}return best;}
};
// Explicitly plausible wrong approaches, not random output corruption.
const mutants={
  signed:c=>brute.signed({...c,m:1}),
  window:({a,b,k})=>{let best=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<=a.length;j++)if(sum(b.slice(i,j))<=k)best=Math.max(best,j-i);return best;},
  pair:({a,b,k})=>a.reduce((s,x)=>s+b.filter(y=>x+y===k).length,0),
  capacity:({a,k})=>Math.max(Math.max(...a),Math.ceil(sum(a)/k)),
  paths:({n,e})=>{let best=Infinity,discount=Infinity;const visit=(u,seen,weights)=>{if(u===n-1){const s=sum(weights);if(s<best){best=s;discount=s-Math.max(0,...weights);}return;}for(const [a,b,w] of e)if(a===u&&!seen.has(b)){const next=new Set(seen);next.add(b);visit(b,next,[...weights,w]);}};visit(0,new Set([0]),[]);return Number.isFinite(discount)?discount:-1;},
  deadline:c=>brute.deadline({...c,k:1}),
  partition:({a,k})=>{const cuts=new Set(a.slice(1).map((v,i)=>[Math.abs(v-a[i]),i+1]).sort((x,y)=>y[0]-x[0]).slice(0,k-1).map(x=>x[1]));let cost=0,g=[];for(let i=0;i<a.length;i++){if(cuts.has(i)){cost+=Math.max(...g)-Math.min(...g);g=[];}g.push(a[i]);}return cost+Math.max(...g)-Math.min(...g);}
};
for(const [name,model] of Object.entries(L.models)){
  test("V4 independent oracle and wrong-shortcut challenge: "+name,()=>{
    const R=L.rnd(0x6f3a5901);
    const cases=[...model.fixed,...Array.from({length:1000},()=>model.make(R))];
    let killed=0;
    for(const c of cases){const y=brute[name](c);assert.equal(model.solve(c),y,name+" "+JSON.stringify(c));killed+=+(mutants[name](c)!==y);}
    assert.ok(killed>0,"plausible wrong approach must be detected");
    console.log("V4_ORACLE",JSON.stringify({name,cases:cases.length,correct:cases.length,wrongShortcutDetected:killed}));
  });
}
test("V4 supports negative numbers, unreachable targets and 64-bit arithmetic",()=>{
  assert.equal(L.models.signed.solve({a:Array(70000).fill(0),k:0,m:1}),2450035000);
  assert.equal(L.models.pair.solve({a:Array(70000).fill(1),b:Array(70000).fill(2),k:3}),4899930000);
  assert.equal(L.models.capacity.solve({a:[1e9,1e9,1e9,1e9],k:1}),4e9);
  assert.equal(L.models.paths.solve({n:5,e:[[0,1,1e9],[1,2,1e9],[2,3,1e9],[3,4,1e9]]}),3e9);
  assert.equal(L.models.partition.solve({a:[-1e9,1e9,-1e9,1e9],k:1}),2e9);
  assert.equal(L.models.paths.solve({n:2,e:[]}),-1);
  assert.equal(L.models.window.solve({a:[1,1,2],b:[0,0,0],k:0}),2);
});
test("V4 eleven days keep exact old schedule, show only prompt/cases and freeze the seed",()=>{
  const dates=Object.keys(plan()).filter(iso=>iso!=="2026-12-25");
  assert.equal(dates.length,11);
  const families=new Set();
  for(const iso of dates){
    const r=run(iso),x=L.exercise(r);assert.ok(x);
    assert.deepEqual(Object.keys(x).sort(),["cases","prompt"]);
    assert.equal(x.cases.length,3);
    assert.deepEqual(J(x),J(L.exercise(saved(r))));
    assert.equal(L.exercise({...r,labVersion:undefined}),null);
    assert.equal(L.grade(seal(r)),null);
    const family=L.days[Number(iso.slice(-2))-14];families.add(family);
    const answers=x.cases.map(L.models[family].solve);
    const result=L.grade(close(seal(r,answers)));
    assert.equal(result.correct,3);
    assert.deepEqual(J(result.expected),J(answers));
    assert.equal(H.limit(r),35);
    const phases=H.activeProtocol(r);assert.deepEqual(J(phases.map(([n])=>n)),[8,20,7]);
    assert.match(H.stage(r,r.start+28*60000).text,/V4/);
    assert.equal(H.stage(r,r.start+35*60000).ended,true);
    const variants=new Set(Array.from({length:20},(_,i)=>JSON.stringify(L.exercise({...r,start:r.start+i*1000}).cases[2])));
    assert.ok(variants.size>8);
  }
  assert.equal(families.size,7);
});
test("V4 sealed first response survives normalize, merge and old clients without creating OA evidence",()=>{
  const r=run(),one=seal(r),two=seal(r,[3,3,3],31);
  const legacy={...r};delete legacy.labVersion;
  assert.equal(saved(legacy).labVersion,undefined);
  assert.equal(saved(r).labVersion,1);
  assert.equal(saved(one).lab.at,one.lab.at);
  for(const bad of [seal(r,[null,null,null]),seal(r,[0,1,2],27),seal(r,[0,1,2],35),seal(r,[0,"1",2]),seal(r,[NaN,0,2]),{...one,lab:{...one.lab,answers:[1,2]}}]){
    assert.equal(saved(bad).lab,undefined);
  }
  assert.ok(saved(seal(r,[0,null,-1],28)).lab);
  assert.equal(saved({...close(one),end:r.start+29*60000}).lab,undefined);
  for(const [a,b] of [[one,two],[two,one],[close(two),one],[one,close(two)],[close(legacy),one],[one,close(legacy)]]){
    const v=H.merge(wrap(a),wrap(b)).runs[E.key(r)];
    assert.deepEqual(J(v.lab),J(one.lab));assert.equal(v.labVersion,1);
    assert.deepEqual(J(saved(v)),J(v));
  }
  const sameTime=seal(r,[1,2,3]);
  assert.deepEqual(J(H.merge(wrap(one),wrap(sameTime))),J(H.merge(wrap(sameTime),wrap(one))));
  const x=saved(close(one)),y=saved(close(legacy));
  assert.equal(H.completesTask(x),H.completesTask(y));
  assert.equal(H.readiness([x]).rank,"unmeasured");
});
