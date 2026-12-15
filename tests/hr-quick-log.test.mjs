import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const files=["hr-papers.js","hr-evidence.js","hr-validation.js","hr-sprint.js","hr-ui.js"];
const source=files.map(f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8")).join("\n");
// Test private renderers without exporting them in production.
const instrumented=source.replace("return {init,item,next,label,summary,reviewCards,afterSprint,complete};","return {init,item,next,label,summary,reviewCards,afterSprint,complete,quickLog,quickForm,logForm};");
const ctx=vm.createContext({esc:s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;"),HrTraining:{labForm:()=>"",practice:()=>"",blankFor:()=>"",foundationFor:()=>"",questionFor:()=>""}});
vm.runInContext(instrumented+"\nglobalThis.subject={H:HrSprint,V:HrView};",ctx);
const {H,V}=ctx.subject;
const local={id:"nv-c-pointers",kind:"memory",iso:"2026-12-14",slot:2,planVersion:2,start:Date.parse("2026-12-14T02:00Z")};
const names=html=>[...html.matchAll(/name="([^"]+)"/g)].map(m=>m[1]);
test("foundation form has only meaningful local inputs; required evidence is explicit",()=>{
  assert.equal(V.quickLog(local),true);
  const html=V.logForm(local),fields=names(html);
  assert.match(html,/data-hr-quick="true"/);
  for(const field of ["result0","level","novelty","cause","skillId","proof","criteriaMet","run0","noSamples"])assert.ok(fields.includes(field),field);
  for(const field of ["sample0","submit0","ac0","wa","tle","checked"])assert.ok(!fields.includes(field),field);
  assert.equal((html.match(/ required(?=[ >])/g)||[]).length,5,"four explicit selects and proof");
  assert.doesNotMatch(html,/checked[ >]|selected[ >]/);
  assert.match(html,/<details class="hr-quick-more">/);
});
test("online coding, Python challenge, and mock keep full measurement form",()=>{
  for(const b of [{id:"oa-32",kind:"drill"},{id:"oa-63",kind:"pyB"},{id:"oa-13",kind:"S",paper:"S24",answers:Array(24).fill(null)}]){
    const r={...local,...b};
    assert.equal(V.quickLog(r),false);
    const html=V.logForm(r),fields=names(html);
    assert.ok(fields.includes("submit0")&&fields.includes("ac0")&&fields.includes("sample0"));
    assert.doesNotMatch(html,/data-hr-quick/);
  }
});
test("local result uses unchanged normalization, completion and proof gates",()=>{
  const entry={...local,end:local.start+30*60000,q:[{result:"local",run:8}],level:0,novelty:"new",cause:"none",proof:"Checked locally",skillId:"cpp"};
  const wrap=r=>H.normalize({runs:{[r.start+"-"+r.id]:r}});
  const r=Object.values(wrap(entry).runs)[0];
  assert.equal(r.q[0].sample,null);assert.equal(r.q[0].submit,null);assert.equal(r.q[0].ac,null);
  assert.equal(H.completesTask(r),false);
  assert.equal(H.completesTask({...r,criteriaMet:true}),true);
  assert.equal(H.completesTask({...r,criteriaMet:true,level:5}),false);
  assert.equal(H.scorecard(r).solved,0);
  assert.equal(r.noSamples,undefined);
  assert.equal(Object.values(H.merge(wrap(entry),wrap({...entry,end:undefined})).runs)[0].proof,entry.proof);
});

test("manual completion is not an AC or measured run and survives device merge",()=>{
  const k=local.start+"-"+local.id, wrap=r=>({runs:{[k]:r}});
  const manual={...local,manual:true,end:local.start+1000};
  const r=H.normalize(wrap(manual)).runs[k];
  assert.equal(r.manual,true);
  assert.equal(r.end,manual.end);
  assert.equal(r.q.length,0);
  assert.equal(H.validRecord(r),false);
  assert.equal(H.completesTask(r),false);
  assert.equal(H.solved(r),0);
  assert.equal(H.hasUnfinished([r]),false);
  assert.equal(H.merge(wrap(local),wrap(manual)).runs[k].manual,true);
  assert.equal(H.merge(wrap(manual),wrap(local)).runs[k].manual,true);
  assert.equal(H.stats({hrSprint:wrap(r)}).cpp.length,0);
  const measured={...local,end:local.start+30*60000,q:[{result:"local",run:8}],level:0,novelty:"new",cause:"none",proof:"Checked locally"};
  assert.equal(H.merge(wrap(manual),wrap(measured)).runs[k].proof,"Checked locally");
  assert.equal(H.merge(wrap(measured),wrap(manual)).runs[k].proof,"Checked locally");
});
