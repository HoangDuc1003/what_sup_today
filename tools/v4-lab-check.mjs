// Public local practice judge; it never executes submitted programs.
// Use C++17 or Python to read T and print one integer per case.
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import {fileURLToPath} from "node:url";
import assert from "node:assert/strict";
const ctx=vm.createContext({HrSprint:{},HrEvidence:{},HrValidation:{}});
vm.runInContext(fs.readFileSync(new URL("../hr-training.js",import.meta.url),"utf8")+"\nglobalThis.lab=HrTraining.lab;",ctx);
const L=ctx.lab;
const edges={
  signed:()=>({a:Array(70000).fill(0),k:0,m:1}),
  window:()=>({a:[1,2,3],b:[1e9,1e9,1e9],k:2e9}),
  pair:()=>({a:Array(70000).fill(1),b:Array(70000).fill(2),k:3}),
  capacity:()=>({a:[1e9,1e9,1e9,1e9],k:1}),
  paths:()=>({n:5,e:[[0,1,1e9],[1,2,1e9],[2,3,1e9],[3,4,1e9]]}),
  deadline:()=>({d:[1,1,2,2],p:[1e9,1e9,1e9,1e9],k:2}),
  partition:()=>({a:[-1e9,1e9,-1e9,1e9],k:1})
};
const names=Object.keys(L.models);
export function casesFor(name,seed,count){
  assert.ok(names.includes(name),"unknown family");
  assert.ok(Number.isInteger(seed)&&seed>=0&&seed<2**32,"seed: 0..4294967295");
  assert.ok(Number.isInteger(count)&&count>=3&&count<=1000,"count: 3..1000");
  const R=L.rnd(seed),m=L.models[name];
  return [...m.fixed,edges[name](),...Array.from({length:count-3},()=>m.make(R))];
}
export function encode(name,c){
  switch(name){
    case "signed":return [c.a.length+" "+c.k+" "+c.m,c.a.join(" ")].join("\n");
    case "window":case "pair":return [c.a.length+" "+c.k,c.a.join(" "),c.b.join(" ")].join("\n");
    case "capacity":case "partition":return [c.a.length+" "+c.k,c.a.join(" ")].join("\n");
    case "paths":return [c.n+" "+c.e.length,...c.e.map(e=>e.join(" "))].join("\n");
    case "deadline":return [c.d.length+" "+c.k,c.d.join(" "),c.p.join(" ")].join("\n");
    default:throw Error("unknown family");
  }
}
export function inputFor(name,seed,count){return [count,...casesFor(name,seed,count).map(c=>encode(name,c))].join("\n")+"\n";}
export function gradeOutput(name,seed,count,output){
  const cases=casesFor(name,seed,count),tokens=output.trim()?output.trim().split(/\s+/):[];
  assert.equal(tokens.length,count,"output must contain exactly "+count+" integers; blank or extra output is invalid");
  const values=tokens.map(x=>{assert.match(x,/^[+-]?\d+$/,"not an integer");const n=Number(x);assert.ok(Number.isSafeInteger(n),"integer outside supported range");return n;});
  const failures=[];
  let passed=0;
  cases.forEach((c,i)=>{const expected=L.models[name].solve(c);if(values[i]===expected)passed++;else failures.push({case:i+1,expected,actual:values[i],input:encode(name,c)});});
  return {family:name,seed,count,passed,failures};
}
function main(){
  const [cmd,name,s,n,file]=process.argv.slice(2);
  if(cmd==="list"){
    for(const name of names)console.log(name+"\n"+L.models[name].prompt+"\nInput per case: "+({signed:"n k m; a",window:"n k; a; b",pair:"n k; a; b",capacity:"n k; a",paths:"n edge_count; edge_count lines u v w",deadline:"n k; d; p",partition:"n k; a"})[name]+"\n");
    return;
  }
  if(cmd==="generate"||cmd==="grade"){
    assert.ok(s!==undefined&&n!==undefined,"required family seed count");
    const seed=Number(s),count=Number(n);
    if(cmd==="generate")process.stdout.write(inputFor(name,seed,count));
    else{
      assert.ok(file,"provide output file");
      const result=gradeOutput(name,seed,count,fs.readFileSync(file,"utf8"));
      console.log("LOCAL PRACTICE",result.passed+"/"+result.count,"— not HackerRank AC");
      for(const f of result.failures.slice(0,3)){
        const input=f.input.length>400?f.input.slice(0,400)+" … (truncated; regenerate same seed/count)":f.input;
        console.log("case",f.case,"expected",f.expected,"actual",f.actual,"\n"+input);
      }
      if(result.failures.length)process.exitCode=1;
    }
    return;
  }
  console.log("node tools/v4-lab-check.mjs list\nnode tools/v4-lab-check.mjs generate FAMILY SEED COUNT > in.txt\nnode tools/v4-lab-check.mjs grade FAMILY SEED COUNT out.txt");
  process.exitCode=2;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))main();
