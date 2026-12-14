import assert from "node:assert/strict";
import test from "node:test";
import {curriculum} from "./oa-audit/run.mjs";
import {learn,readNumbers} from "./oa-audit/reader.mjs";
import {generate,lock,grade} from "./oa-audit/closed.mjs";

test("Closed reader receives only lesson cues and the two public fields",()=>{
  const {cards,core}=curriculum(true);
  assert.equal(core.length,47);
  assert.equal(cards.length,49);
  assert.equal(cards.filter(c=>c.base).length,6);
  const known=learn(cards);
  for(const [i,c] of cards.entries()){
    assert.deepEqual(Object.keys(known[i]).sort(),["arity","cues","mode","words"]);
    assert.ok(c.signals.length&&core.includes(c.task));
    if(c.mode==="number")assert.equal(known[i].arity,c.example.a.length,c.id);
    else assert.ok(c.ask&&c.decision&&c.transfer);
  }
  const fail=()=>assert.fail("private field queried before lock");
  const question={prompt:"An AVL tree has height 5. Find the minimum possible number of nodes.",choices:true,
    get a(){return fail()},get expected(){return fail()},get cases(){return fail()},get samples(){return fail()}};
  const [q]=lock([question],known);
  assert.equal(cards[q.index].id,"balanced");
  assert.deepEqual(q.a,[5]);
  assert.ok(Object.isFrozen(q)&&Object.isFrozen(q.a));
  assert.deepEqual(lock([{prompt:"???",choices:false}],known),[null]);
  assert.deepEqual(lock([{prompt:"Find a shortest path in a directed graph.",choices:false}],
    learn(cards.filter(c=>c.base))),[null]);
});

test("Strict forms have distinct prompts and no sample data. Picks are invariant to card and question order",()=>{
  const known=learn(curriculum(true).cards);
  const reverse=Array.from(known).reverse();
  const seen=new Set();
  const seeds=[3945812417,1768487669,2875214901,3547216949,2953193767,3715616701,2276379072,3053095148,3884594693,4167461237,1833571433,1589500751];
  for(const [round,seed] of seeds.entries()){
    const exams=generate(seed,round);
    const paper=Object.values(exams).flat();
    assert.equal(paper.length,82);
    const chosen=lock(paper,known),back=lock([...paper].reverse(),reverse);
    for(const [i,q] of paper.entries()){
      assert.ok(!("samples" in q));
      assert.ok(!seen.has(q.prompt));seen.add(q.prompt);
      if(q.choices)assert.deepEqual(readNumbers(q.prompt),q.a);
      const other=back.at(-i-1);
      assert.equal(chosen[i]?.index??null,other?known.length-other.index-1:null);
    }
  }
  assert.equal(seen.size,seeds.length*82);
});

test("Numerics are parsed from text, not structured grader inputs. Any failed case loses the question",()=>{
  const {cards,minimum}=curriculum(true);
  const prompts=[{prompt:"A perfect binary tree has 3 levels.",choices:true,expected:7,a:[900]},
    {prompt:"Count the shortest paths in a directed graph modulo a prime.",cases:[{expected:2},{expected:3}]}];
  const picks=lock(prompts,learn(cards));
  let calls=0;
  const result=grade(prompts,picks,cards,(_,inputs)=>{
    calls++;
    if(inputs.length===1){assert.deepEqual(inputs[0].a,[3]);return [7];}
    return [2,0];
  },minimum,performance.now());
  assert.equal(calls,2);
  assert.equal(result.correct,1);
  assert.equal(result.programs,0);
  assert.equal(result.pass,false);
});
