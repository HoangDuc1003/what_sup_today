import test from "node:test";
import assert from "node:assert/strict";
import {curriculum,exams,verify} from "./oa-audit/run.mjs";
import {submit,source} from "./oa-audit/learner.mjs";

test("OA audit only compiles snippets exposed by the core schedule",()=>{
  const {cards,core,minimum}=curriculum();
  const before=cards.filter(c=>c.base);
  assert.equal(core.length,47);
  assert.equal(cards.length,47);
  assert.equal(before.length,6);
  assert.equal(before.some(c=>c.mode==="program"),false);
  assert.deepEqual([27,30,3,8].map(n=>minimum(n)),[22,25,3,7]);
  const all=source(cards),base=source(before);
  for(const c of cards){
    assert.ok(c.rule&&c.title&&c.code&&c.day&&core.includes(c.task),c.id);
    assert.ok(all.includes(c.code),c.id);
    if(c.mode==="program")assert.ok(!base.includes(c.code),c.id);
  }
  const first=cards.find(c=>c.mode==="program");
  const sample=[{a:[1],b:[2],k:9,expected:4},{a:[2],b:[6],k:4,expected:7}];
  const task={mode:"program",prompt:"Unlabelled",samples:sample};
  const refuse=()=>assert.fail("no programs before lessons");
  assert.equal(submit(before,task,refuse),null);
  assert.equal(submit(cards,task,()=>[4,8]),null,"passing just one public example is insufficient");
  const pick=submit(cards,task,(i,cases)=>{
    assert.equal(cases,sample);
    return cards[i].id===first.id?[4,7]:[];
  });
  assert.equal(pick.id,first.id);
  assert.equal(submit(cards,{mode:"number",arity:3,prompt:"??",expected:42,choices:[42,1,2,3]},refuse),null);
});

test("Exam variants validate samples, answer keys, counts and distinct draws",async()=>{
  for(let form=0;form<=4;form++){
    const papers=await exams(form===4?1892698353:10321+form,form,true);
    assert.deepEqual(Object.keys(papers),["S","A","M","B","L","X","Y"]);
    if(form!==4)continue;
    const other=await exams(45121297,form,true);
    assert.notDeepEqual(papers.S.map(q=>q.prompt),other.S.map(q=>q.prompt));
    assert.notDeepEqual(papers.A[0].cases,other.A[0].cases);
    const q=papers.A[0];
    q.cases.push(q.samples[0]);
    assert.throws(()=>verify(papers),/sample also graded/);
  }
});
