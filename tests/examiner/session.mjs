// Run only on the examiner's machine. Never deploy keys, submissions, or hidden cases.
// The external judge runs code in its own environment. This program never executes candidate input.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import {fileURLToPath} from "node:url";
import {createHash,generateKeyPairSync,createPrivateKey,createPublicKey,sign,verify} from "node:crypto";

const root=fileURLToPath(new URL("../../",import.meta.url));
const sources=["hr-evidence.js","hr-validation.js","hr-papers.js","hr-sprint.js","hr-recall.js","hr-reading.js","hr-lessons.js","hr-training.js"];
const files=sources.map(f=>fs.readFileSync(path.join(root,f),"utf8").replaceAll("\r\n","\n"));
const ctx=vm.createContext({});
vm.runInContext(files.join("\n")+"\nglobalThis.mods={H:HrSprint,E:HrEvidence,V:HrValidation,R:HrReading};",ctx);
const {H,E,V,R}=ctx.mods;
const hash=x=>createHash("sha256").update(V.canonical(x)).digest("hex");
const useful=s=>typeof s==="string"&&!!s.trim();
const courseHash=hash(files);
const policy="one-per-question/all-hidden-required/blank-wrong/v1";
const read=f=>JSON.parse(fs.readFileSync(f,"utf8").replace(/^\uFEFF/,""));
const write=(f,x)=>fs.writeFileSync(f,JSON.stringify(x,null,2),{flag:"wx",mode:0o600});
const digestPrompt=q=>hash(q.prompt.normalize("NFKC").toLowerCase().replace(/\s+/g," ").trim());
const allowed=["C++17","Python 3","either"];
function issuer(key){
  const pub=createPublicKey(key).export({format:"jwk"}).x;
  return Buffer.from(pub,"base64url").toString("hex");
}
function signed(key,body){
  const e={body,key:issuer(key),signature:sign(null,Buffer.from(V.canonical(body)),key).toString("hex")};
  assert.ok(V.valid(e),"invalid receipt");
  return e;
}
function authentic(key,e){
  return V.valid(e)&&e.key===issuer(key)&&verify(null,Buffer.from(V.canonical(e.body)),createPublicKey(key),Buffer.from(e.signature,"hex"));
}
export function freeze(src,now,progress={}){
  assert.ok(src.independent===true&&src.source==="original"&&src.unexposed===true&&src.oracleChecked===true,"examiner must verify originality, isolation and oracle");
  assert.ok(["blind","final"].includes(src.stage)&&allowed.includes(src.language)&&
    ["coding","mixed","locked","restricted","partial"].includes(src.scenario));
  assert.ok(/^[a-zA-Z0-9_-]{1,64}$/.test(src.id)&&[src.version,src.generator,src.oracle,src.seed].every(useful));
  const K0=["math","dsa"];
  const K1=[...new Set([...Object.keys(E.skills),...R.cards.map(c=>c.id)])].sort();
  const K2=H.rows({hrSprint:H.normalize(progress.hrSprint)}).filter(r=>r.end<now&&H.usable(r)&&r.noSamples&&H.completesTask(r))
    .map(r=>({skillId:r.skillId||r.id,at:r.end,attempt:hash(E.key(r))}));
  const allow=[...new Set([...K0,...K1,...K2.map(r=>r.skillId)])].sort();
  assert.ok(Array.isArray(src.questions)&&src.questions.length>=2&&src.questions.length<=100);
  const hashes=src.questions.map(q=>{
    assert.ok(useful(q.prompt)&&Array.isArray(q.skills)&&q.skills.length>0&&q.skills.every(k=>allow.includes(k)),"missing prerequisite");
    if(q.type==="code"){
      assert.ok(q.tests?.length>=2&&q.tests.every(t=>typeof t.input==="string"&&typeof t.expected==="string"&&t.expected===t.oracle),"hidden oracle mismatch");
      assert.equal(new Set(q.tests.map(t=>t.input)).size,q.tests.length);
    }else{
      assert.equal(q.type,"choice");
      assert.ok(q.options?.length>=2&&q.options.every(useful)&&new Set(q.options).size===q.options.length);
      assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);
    }
    return digestPrompt(q);
  });
  const coding=src.questions.filter(q=>q.type==="code").length;
  assert.ok(coding>=2&&new Set(hashes).size===hashes.length);
  if(src.scenario==="coding")assert.equal(coding,hashes.length);
  if(src.scenario==="mixed")assert.ok(coding<hashes.length);
  if(src.scenario==="restricted")assert.notEqual(src.language,"either");
  if(src.scenario==="locked")assert.ok(Number.isInteger(src.sectionMinutes)&&src.sectionMinutes>0&&src.sectionMinutes<60&&coding<hashes.length);
  const knowledge={K0,K1,K2,allow,allowHash:hash(allow)};
  // Manifest binds each knowledge snapshot; course identifies the curriculum.
  const course=courseHash;
  const pack={src,knowledge,course,frozen:now,policy,limit:3600000,hashes,coding,
    hiddenHash:hash(src.questions.map(q=>q.tests??q.answer))};
  return {...pack,manifest:hash(pack)};
}
function intact(pack){
  const {manifest,...content}=pack;
  assert.equal(hash(content),manifest,"changed exam");
  assert.equal(pack.policy,policy);
  assert.ok(pack.course===courseHash||pack.course===hash([courseHash,pack.knowledge]),"course changed after freeze");
}
function matchesPack(pack,b){
  const {src,course,manifest,frozen,hashes,coding}=pack;
  return b.phase==="open"&&b.id===src.id&&b.stage===src.stage&&b.course===course&&
    b.manifest===manifest&&b.frozen===frozen&&b.coding===coding&&b.language===src.language&&
    b.scenario===src.scenario&&V.canonical(b.questions)===V.canonical(hashes);
}
export function open(pack,key,now){
  intact(pack);
  const {src,course,manifest,frozen,hashes,coding}=pack;
  const receipt=signed(key,{id:src.id,phase:"open",stage:src.stage,course,manifest,frozen,start:now,
    questions:hashes,coding,language:src.language,scenario:src.scenario});
  const paper={language:src.language,scenario:src.scenario,deadline:now+pack.limit,
    questions:src.questions.map(q=>q.type==="code"?{type:q.type,prompt:q.prompt}:{type:q.type,prompt:q.prompt,options:q.options})};
  if(src.scenario==="locked")paper.choiceDeadline=now+src.sectionMinutes*60000;
  return {receipt,paper};
}
// One sealed snapshot per section. Timing is based on the examiner clock.
export function capture(pack,key,receipt,attempt,now,part="all"){
  intact(pack);
  assert.ok(authentic(key,receipt)&&matchesPack(pack,receipt.body));
  const {src}=pack,start=receipt.body.start,locked=src.scenario==="locked";
  assert.ok(locked?["choice","code"].includes(part):part==="all");
  const split=locked?start+src.sectionMinutes*60000:null;
  assert.ok(now>=(part==="code"?split:start)&&now<(part==="choice"?split:start+pack.limit),"section closed");
  assert.ok(allowed.slice(0,2).includes(attempt.language)&&(src.language==="either"||src.language===attempt.language));
  assert.ok(Array.isArray(attempt.answers)&&attempt.answers.length===src.questions.length);
  const answers=attempt.answers.map((v,i)=>{
    const q=src.questions[i];
    if(v===null)return null;
    assert.ok(part==="all"||part===q.type);
    if(q.type==="choice"){assert.ok(Number.isInteger(v)&&v>=0&&v<q.options.length);return v;}
    assert.ok(useful(v.source));
    const clock=[v.firstRun,v.firstSubmit,v.firstAC].filter(x=>x!=null);
    assert.ok(Number.isFinite(v.firstRun)&&Number.isFinite(v.firstSubmit)&&
      clock.every((m,j)=>Number.isFinite(m)&&m>=0&&(!j||m>=clock[j-1])&&m<60&&m*60000<=now-start));
    if(locked)assert.ok(v.firstRun>=src.sectionMinutes);
    return {source:v.source,sourceHash:hash(v.source),firstRun:v.firstRun,firstSubmit:v.firstSubmit,firstAC:v.firstAC??null};
  });
  const record={manifest:pack.manifest,opening:receipt.signature,part,now,language:attempt.language,answers};
  return {record,seal:sign(null,Buffer.from(V.canonical(record)),key).toString("hex")};
}
export function grade(pack,key,receipt,snapshots,judge,now){
  intact(pack);
  const b=receipt.body;
  assert.ok(authentic(key,receipt)&&matchesPack(pack,b)&&now>=b.start+pack.limit);
  const required=pack.src.scenario==="locked"?["choice","code"]:["all"],used=new Set();
  const answers=pack.src.questions.map(()=>null);
  for(const {record,seal} of snapshots){
    assert.ok(required.includes(record.part)&&!used.has(record.part)&&record.opening===receipt.signature&&record.manifest===pack.manifest);
    assert.ok(verify(null,Buffer.from(V.canonical(record)),createPublicKey(key),Buffer.from(seal,"hex")),"snapshot changed");
    used.add(record.part);
    record.answers.forEach((v,i)=>{if(v!==null)answers[i]=v;});
  }
  let ac=0,correct=0;
  for(const [i,q] of pack.src.questions.entries()){
    const a=answers[i];
    if(a===null)continue;
    if(q.type==="choice"){correct+=Number(a===q.answer);continue;}
    const result=judge.results?.[i];
    if(!result||result.sourceHash!==a.sourceHash||result.status!=="ok"||a.firstAC==null)continue;
    if(Array.isArray(result.outputs)&&result.outputs.length===q.tests.length&&
      q.tests.every((t,j)=>result.outputs[j]===t.expected)){ac++;correct++;}
  }
  const explanation=["invariant","complexity","counterexample"].every(k=>useful(judge[k]))?
    hash([judge.invariant,judge.complexity,judge.counterexample]):null;
  return signed(key,{...b,phase:"graded",graded:now,correct,ac,unassisted:judge.unassisted===true,
    fresh:judge.fresh===true,noSamples:judge.noSamples===true,checked:judge.checked===true,review:judge.review??0,
    syntax:judge.syntax??"unknown",explanation,submission:snapshots.length?hash(snapshots):null,inTime:used.size===required.length});
}
function cli([action,dir,input,extra]){
  assert.ok(dir,"expected a private directory");
  const home=fs.realpathSync(dir);
  assert.ok(!home.toLowerCase().startsWith(root.toLowerCase())&&home.toLowerCase()!==path.resolve(root).toLowerCase(),"keep private data outside the repository");
  const f=n=>path.join(home,n+".json");
  // Reuse one examiner key across papers. Never distribute this private file.
  const keyFile=path.join(home,"examiner.pem");
  if(action==="init"){
    const {privateKey}=generateKeyPairSync("ed25519");
    fs.writeFileSync(keyFile,privateKey.export({format:"pem",type:"pkcs8"}),{flag:"wx",mode:0o600});
    console.log("Public key:",issuer(privateKey));return;
  }
  const key=createPrivateKey(fs.readFileSync(keyFile));
  if(action==="freeze"){
    const src=read(input),saved=extra?read(extra):{};
    const pack=freeze(src,Date.now(),saved.data??saved);
    write(f(pack.src.id+".private"),pack);return;
  }
  assert.ok(typeof input==="string"&&/^[A-Za-z0-9_-]{1,64}$/.test(input));
  const pack=read(f(input+".private"));
  const name=part=>f(input+"."+part);
  if(action==="open"){
    const {receipt,paper}=open(pack,key,Date.now());
    for(const h of receipt.body.questions)assert.ok(!fs.existsSync(f("seen."+h)),"already exposed");
    write(name("open"),receipt);
    for(const h of receipt.body.questions)write(f("seen."+h),{exam:input});
    write(name("paper"),paper);return;
  }
  const receipt=read(name("open"));
  if(["all","choice","code"].includes(action)){
    write(name(action),capture(pack,key,receipt,read(extra),Date.now(),action));return;
  }
  assert.equal(action,"grade");
  const snapshots=["all","choice","code"].map(name).filter(p=>fs.existsSync(p)).map(read);
  const result=grade(pack,key,receipt,snapshots,read(extra),Date.now());
  write(name("graded"),result);
  console.log(result.body.correct+"/"+result.body.questions.length,"AC",result.body.ac);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))cli(process.argv.slice(2));
