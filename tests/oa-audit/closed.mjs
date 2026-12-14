// Strict audit. No sample generation. A decision uses just a question string
// and whether its response is numeric or executable. Never exposes q.a.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
import {compile,curriculum} from "./run.mjs";
import {decide,learn} from "./reader.mjs";
import {sealedCode} from "./sealed-code.mjs";
import {sealedQuiz} from "./sealed-quiz.mjs";
import {extraCode} from "./extra-code.mjs";
import {extraQuiz} from "./extra-quiz.mjs";
import {finalQuiz} from "./final-quiz.mjs";
import {finalCode} from "./final-code.mjs";
import {reserveQuiz} from "./reserve-quiz.mjs";
import {reserveCode} from "./reserve-code.mjs";
import {confirmationCode} from "./confirmation-code.mjs";
import {confirmationQuiz} from "./confirmation-quiz.mjs";

const hash=value=>createHash("sha256").update(JSON.stringify(value)).digest("hex");
const sizes={S:27,A:3,M:3,B:30,L:3,X:8,Y:8};
export function generate(seed,round){
  assert.ok(Number.isInteger(seed)&&seed>=0&&seed<2**32&&Number.isInteger(round)&&round>=0&&round<12);
  const [,programs,questions]=[
    [3,sealedCode,sealedQuiz],[5,extraCode,extraQuiz],[7,finalCode,finalQuiz],
    [10,reserveCode,reserveQuiz],[12,confirmationCode,confirmationQuiz]
  ].find(([limit])=>round<limit);
  const code=programs(seed,round),quiz=questions(seed,round);
  const seen=new Set();
  return Object.fromEntries(Object.entries(sizes).map(([name,size])=>{
    const paper=[...(quiz[name]||[]),...code[name]];
    assert.equal(paper.length,size);
    assert.equal(code[name].length,size===3?3:2);
    for(const q of paper){
      assert.ok(q.prompt&&!seen.has(q.prompt));
      seen.add(q.prompt);
      assert.ok(!("samples" in q));
      if(q.cases){
        assert.ok(q.cases.length>=15);
        for(const row of q.cases)assert.ok(Number.isSafeInteger(row.expected));
      }else{
        assert.equal(new Set(q.choices).size,4);
        assert.ok(q.choices.includes(q.expected));
      }
    }
    return [name,paper];
  }));
}

// Copy the minimum interface. No row values, options, sample input, solver,
// paper ID or reference code are reachable from the reader.
export function lock(paper,known){
  const publicText=paper.map(q=>[q.choices?"number":"program",q.prompt]);
  return Object.freeze(publicText.map(([mode,text])=>{
    const answer=decide(known,mode,text);
    if(answer)Object.freeze(answer.a);
    return Object.freeze(answer);
  }));
}

export function grade(paper,answers,cards,run,minimum,start){
  assert.equal(paper.length,answers.length);
  const details=paper.map((q,i)=>{
    const pick=answers[i],c=cards[pick?.index];
    const checks=q.cases?.length||1;
    // Numeric questions use only the numbers read from the visible sentence.
    const out=c?run(pick.index,q.cases||[{a:pick.a}]):[];
    const passed=out.filter((v,j)=>v===(q.cases?q.cases[j].expected:q.expected)).length;
    return {item:i+1,promptHash:hash(q.prompt),program:!!q.cases,
      rule:c?.id||null,evidence:c?(c.base?"base":c.day+"/"+c.task):null,
      hits:pick?.hits||[],checks,passed,correct:passed===checks&&performance.now()-start<3600000};
  });
  const correct=details.filter(x=>x.correct).length,programs=details.filter(x=>x.correct&&x.program).length;
  const n=details.length;
  return {correct,n,programs,minimum:minimum(n),pass:correct>=minimum(n)&&programs>=2,
    elapsedMs:Math.round(performance.now()-start),details};
}

async function main(){
  const [seedArg,roundArg,trace]=process.argv.slice(2);
  const seed=Number(seedArg),round=Number(roundArg);
  const {cards,minimum,core}=curriculum(true);
  const papers=generate(seed,round);
  const audit={seed,round,policy:"prompt-only",core,planHash:hash(cards),examHash:hash(papers),
    readerHash:hash(fs.readFileSync(new URL("./reader.mjs",import.meta.url),"utf8").replaceAll("\r\n","\n")),runs:{}};
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"oa-closed-"));
  try{
    for(const [stage,pool] of [["base",cards.filter(c=>c.base)],["after",cards]]){
      const known=learn(pool);
      const run=compile(pool,tmp);
      const scores=audit.runs[stage]={};
      for(const [name,paper] of Object.entries(papers)){
        const start=performance.now();
        const locked=lock(paper,known);
        const score=scores[name]=grade(paper,locked,pool,run,minimum,start);
        console.log(stage,name,score.correct+"/"+score.n,"code",score.programs,score.pass?"PASS":"MISS",
          stage==="after"?score.details.filter(q=>!q.correct).map(q=>q.item+"="+(q.rule||"-")).join(" "):"");
      }
    }
    if(trace)fs.writeFileSync(trace,JSON.stringify(audit,null,2)+"\n",{flag:"wx"});
    if(!Object.values(audit.runs.after).every(s=>s.pass))process.exitCode=1;
  }finally{
    for(const file of fs.readdirSync(tmp))fs.unlinkSync(path.join(tmp,file));
    fs.rmdirSync(tmp);
  }
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await main();
