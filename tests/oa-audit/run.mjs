// Usage: node tests/oa-audit/run.mjs <seed> <0|1|2|3|4> [--transfer] [--text-only] [--trace=path]
// Node only. The app never imports the assessment generator or private scores.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import {spawnSync} from "node:child_process";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
import assert from "node:assert/strict";
import {submit,select,source} from "./learner.mjs";

const root=new URL("../../",import.meta.url);
const read=p=>fs.readFileSync(new URL(p,root),"utf8").replaceAll("\r\n","\n");
const digest=x=>createHash("sha256").update(JSON.stringify(x)).digest("hex");
const dir="tests/oa-audit/";
export function curriculum(reading=false){
  const ctx=vm.createContext({});
  vm.runInContext(read("hr-evidence.js")+"\n"+read("hr-sprint.js")+"\n"+read("hr-recall.js")+
    (reading?"\n"+read("hr-reading.js"):"")+
    "\nglobalThis.modules={h:HrSprint,l:"+(reading?"HrReading":"HrRecall")+"}",ctx);
  const {h,l}=ctx.modules;
  const catalogue=new Set([...read("tests/fixtures/classic.html").matchAll(/(?:OA|NV)\("([^"]+)"/g)].map(x=>x[1]));
  const state={mode:"nvidia",off:{},cut:[],at:{},done:{}};
  const plan=h.plan(h.first,state,id=>catalogue.has(id),null);
  const core=Object.values(plan).flatMap(d=>d.blocks).filter(b=>!h.isExtra(b));
  const cards=core.flatMap(b=>l.forBlock(b).map(c=>({...c,task:b.id,day:b.iso})));
  assert.equal(core.length,47);
  assert.equal(core.reduce((s,b)=>s+b.size,0),2100);
  assert.ok(core.every(b=>b.id),"unknown or missing task");
  assert.equal(cards.length,l.cards.length,"each rule must come from the core schedule");
  assert.equal(new Set(cards.map(c=>c.id)).size,cards.length);
  return {cards,core:core.map(b=>b.id),minimum:h.minimum};
}

// Compile once per knowledge state. All examples must run before that state
// is eligible for testing. No user-generated code, file or logged progress is read.
export function compile(cards,tmp){
  const program=path.join(tmp,"cards.cpp"),exe=path.join(tmp,process.platform==="win32"?"cards.exe":"cards");
  fs.writeFileSync(program,source(cards));
  const compiled=spawnSync(process.env.CXX||"g++",["-std=c++17","-O2","-D_GLIBCXX_ASSERTIONS",program,"-o",exe],
    {encoding:"utf8",timeout:90000,windowsHide:true});
  if(compiled.status!==0)throw Error(compiled.error?.message||compiled.stderr);
  const run=(index,cases)=>{
    const input=cases.map(({a,b=[],k=0})=>[index,a.length,b.length,k,...a,...b].join(" ")).join("\n")+"\n";
    const proc=spawnSync(exe,[],{input,encoding:"utf8",timeout:2000,windowsHide:true});
    if(proc.status!==0)return [];
    const output=proc.stdout.trim().split(/\s+/).map(Number);
    return output.length===cases.length&&output.every(Number.isSafeInteger)?output:[];
  };
  for(const [i,c] of cards.entries()){
    const out=run(i,[c.example]);
    assert.deepEqual(out,[c.example.y],"example: "+c.id+" got "+out+" expected "+c.example.y);
  }
  return run;
}

export function verify(papers){
  const seen=new Set();
  for(const [name,paper] of Object.entries(papers)){
    const mc=paper.filter(q=>q.choices);
    const count={S:27,B:30,A:3,M:3,L:3,X:8,Y:8}[name];
    assert.equal(paper.length,count,name);
    assert.equal(mc.length,count===3?0:count-2);
    for(const q of paper){
      assert.ok(q.prompt&&!seen.has(q.prompt),"duplicate or empty prompt");
      seen.add(q.prompt);
      if(q.choices){
        assert.equal(new Set(q.choices).size,4);
        assert.ok(q.choices.every(Number.isSafeInteger)&&q.choices.includes(q.expected));
      }else{
        assert.ok(q.cases.length>=15);
        assert.ok(q.samples.length>=2);
        const signature=({a,b,k})=>digest([a,b,k]);
        const secret=new Set(q.cases.map(signature));
        for(const example of q.samples)assert.ok(!secret.has(signature(example)),"sample also graded");
      }
      for(const row of q.cases||[q]){
        assert.ok(Number.isSafeInteger(row.expected)&&row.a.every(Number.isSafeInteger));
        if(q.cases)assert.ok(row.b.every(Number.isSafeInteger)&&Number.isSafeInteger(row.k));
      }
    }
  }
}

export async function exams(seed,form,extra){
  const {coding}=await import("./coding.mjs"),{mcq}=await import("./mcq.mjs");
  const {withSamples}=await import("./examples.mjs");
  const fresh=form>=3;
  const problems=form===4?(await import("./reserve.mjs")).reserve(seed):fresh?(await import("./fresh-coding.mjs")).freshCoding(seed):coding(seed,form);
  const code=withSamples(problems,seed);
  const quiz=fresh?(await import("./fresh-mcq.mjs")).freshMcq(seed,form-3):mcq(seed,form);
  const papers=Object.fromEntries(["S","A","M","B","L"].map(key=>[key,[...(quiz[key]||[]),...code[key]]]));
  if(extra&&form===3){
    Object.assign(papers,(await import("./fresh-transfer.mjs")).freshTransfer(seed));
  }else if(extra){
    const {withTransferSamples}=await import("./x-samples.mjs");
    const {transfer}=await import("./transfer.mjs");
    Object.assign(papers,withTransferSamples(transfer(seed),seed));
  }
  verify(papers);
  return papers;
}
function sit(paper,cards,run,minimum,textOnly){
  const start=performance.now();
  // Commit to exactly one submission per prompt before seeing any case.
  const input=paper.map(q=>({prompt:q.prompt,mode:q.choices?"number":"program",arity:q.a?.length,samples:q.samples}));
  const plain=input.map(task=>select(cards,task));
  const picks=textOnly?plain:input.map(task=>submit(cards,task,run));
  const details=paper.map((q,i)=>{
    const pick=picks[i],index=cards.findIndex(c=>c.id===pick?.id),lesson=cards[index];
    const cases=q.cases||[q];
    const answers=pick?run(index,cases):[];
    const passed=answers.filter((x,j)=>x===cases[j].expected).length;
    const inTime=performance.now()-start<3600000;
    const correct=passed===cases.length&&inTime;
    return {item:i+1,mode:q.choices?"number":"program",promptHash:digest(q.prompt),
      evidence:lesson?(lesson.base?"baseline":lesson.day+"/"+lesson.task):null,rule:pick?.id??null,
      textOnly:plain[i]?.id??null,cues:pick?.hits||[],checks:cases.length,passed,correct};
  });
  const elapsedMs=Math.round(performance.now()-start);
  const correct=details.filter(t=>t.correct).length;
  const programs=details.filter(t=>t.correct&&t.mode==="program").length;
  const n=details.length;
  return {correct,n,minimum:minimum(n),programs,pass:correct>=minimum(n)&&programs>=2,elapsedMs,details};
}

async function main(){
  const args=process.argv.slice(2),seed=Number(args[0]),form=Number(args[1]),extra=args.includes("--transfer"),textOnly=args.includes("--text-only");
  assert.ok(Number.isSafeInteger(seed)&&seed>=0&&seed<2**32&&[0,1,2,3,4].includes(form));
  const {cards,core,minimum}=curriculum();
  const papers=await exams(seed,form,extra);
  const result={seed,form,textOnly,core,planHash:digest(cards),examHash:digest(papers),selectorHash:digest(read(dir+"learner.mjs")),runs:{}};
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"oa-verify-"));
  try{
    for(const [stage,allowed] of [["base",cards.filter(c=>c.base)],["after",cards]]){
      const run=compile(allowed,tmp);
      const scores=result.runs[stage]={};
      for(const [key,paper] of Object.entries(papers)){
        const s=scores[key]=sit(paper,allowed,run,minimum,textOnly);
        const missed=s.details.filter(x=>!x.correct).map(x=>x.item+"="+(x.rule||"-"));
        console.log(stage,key,s.correct+"/"+s.n,"coding",s.programs,s.pass?"PASS":"MISS",
          stage==="after"?missed.join(" "):"");
      }
    }
    const trace=args.find(x=>x.startsWith("--trace="))?.slice(8);
    if(trace)fs.writeFileSync(trace,JSON.stringify(result,null,2)+"\n");
    if(!Object.values(result.runs.after).every(s=>s.pass))process.exitCode=1;
  }finally{
    for(const file of fs.readdirSync(tmp))fs.unlinkSync(path.join(tmp,file));
    fs.rmdirSync(tmp);
  }
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await main();
