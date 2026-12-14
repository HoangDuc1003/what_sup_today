// Receipts contain no prompts, code, answer keys or hidden test data.
// A signature proves continuity with a key, not the examiner's identity.
const HrValidation=(()=>{
  "use strict";
  const cache=new Map(),hex=s=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s);
  const token=s=>typeof s==="string"&&/^[A-Za-z0-9_-]{1,64}$/.test(s);
  const bytes=s=>Uint8Array.from(s.match(/../g),v=>parseInt(v,16));
  const fields=["id","phase","stage","course","manifest","frozen","start","questions","coding","language","scenario"];
  const result=["graded","correct","ac","unassisted","fresh","noSamples","checked","review","syntax","explanation","submission","inTime"];
  const ordered=v=>Array.isArray(v)?v.map(ordered):v&&typeof v==="object"?
    Object.fromEntries(Object.keys(v).sort().map(k=>[k,ordered(v[k])])):v;
  const canonical=v=>JSON.stringify(ordered(v));
  const has=(o,k)=>Object.hasOwn(o,k);
  function valid(e){
    const b=e?.body;
    if(!b||!hex(e.key)||typeof e.signature!=="string"||!/^[\da-f]{128}$/.test(e.signature)||
      !["open","graded"].includes(b.phase)||!["blind","final"].includes(b.stage)||
      !["C++17","Python 3","either"].includes(b.language)||!["coding","mixed","locked","restricted","partial"].includes(b.scenario)||
      !token(b.id)||!hex(b.course)||!hex(b.manifest)||!HrEvidence.stamp(b.frozen)||!HrEvidence.stamp(b.start)||b.start<=b.frozen||
      !Array.isArray(b.questions)||b.questions.length>100||!b.questions.every(hex)||
      new Set(b.questions).size!==b.questions.length||!Number.isInteger(b.coding)||b.coding<2||b.coding>b.questions.length)return false;
    const allowed=b.phase==="open"?fields:fields.concat(result);
    if(Object.keys(b).length!==allowed.length||!allowed.every(k=>has(b,k)))return false;
    return b.phase==="open"||HrEvidence.stamp(b.graded)&&b.graded>=b.start+3600000&&
      Number.isInteger(b.ac)&&b.ac>=0&&b.ac<=b.coding&&Number.isInteger(b.correct)&&b.correct>=b.ac&&
      b.correct<=b.questions.length-b.coding+b.ac&&Number.isInteger(b.review)&&b.review>=0&&b.review<=60&&
      ["none","minor","severe","unknown"].includes(b.syntax)&&["fresh","noSamples","checked","unassisted","inTime"].every(k=>typeof b[k]==="boolean")&&
      (b.explanation===null||hex(b.explanation))&&(b.submission===null||hex(b.submission));
  }
  const copy=v=>({key:v.key,signature:v.signature,body:{...v.body,questions:v.body.questions.slice()}});
  function normalize(raw){
    const out={};
    for(const [id,v] of Object.entries(raw||{}))if(valid(v)&&id===v.signature)out[id]=copy(v);
    return out;
  }
  function merge(a,b){
    const out=normalize(a);
    for(const [sig,next] of Object.entries(normalize(b))){
      const old=out[sig];
      // A malformed/tampered copy must not overwrite a verified receipt. On a
      // cold cache, resolve conflicts deterministically; verification is still required.
      if(!old||!verified(old)&&(verified(next)||canonical(next)<canonical(old)))out[sig]=next;
    }
    return out;
  }
  const verified=e=>valid(e)&&cache.get(e.signature)===canonical(copy(e));
  async function verify(e){
    if(!valid(e))return false;
    if(verified(e))return true;
    const item=copy(e);
    try{
      const key=await crypto.subtle.importKey("raw",bytes(item.key),"Ed25519",false,["verify"]);
      const ok=await crypto.subtle.verify("Ed25519",key,bytes(item.signature),new TextEncoder().encode(canonical(item.body)));
      if(ok)cache.set(item.signature,canonical(item));
      return ok&&verified(e);
    }catch{return false;}
  }
  function history(raw){
    const papers=new Map();
    const events=Object.values(normalize(raw)).sort((x,y)=>x.body.start-y.body.start||
      (x.body.graded||0)-(y.body.graded||0)||x.signature.localeCompare(y.signature));
    const seen=new Set(),ids=new Set();
    for(const e of events){
      const b=e.body,id=e.key+"-"+b.manifest;
      const old=papers.get(id);
      if(!verified(e)){
        papers.set(e.signature,{valid:false,qualified:false,kind:"Chưa xác minh",iso:HrEvidence.date(b.start)});
        continue;
      }
      if(old&&(old.start!==b.start||old.phase!=="open"||b.phase==="open"||
        fields.some(k=>k!=="phase"&&canonical(old[k])!==canonical(b[k])))){
        old.valid=false;old.qualified=false;old.conflict=true;continue;
      }
      const reused=old?.reused??(ids.has(b.id)||b.questions.some(q=>seen.has(q)));
      ids.add(b.id);b.questions.forEach(q=>seen.add(q));
      const missingOpen=b.phase==="graded"&&old?.phase!=="open";
      const valid=!missingOpen&&!old?.conflict&&!reused&&b.phase==="graded"&&b.fresh&&b.noSamples&&b.unassisted&&b.inTime&&!!b.submission;
      papers.set(id,{...b,key:e.key,valid,reused,missingOpen,iso:HrEvidence.date(b.start),kind:b.id,code:b.ac,codeTotal:b.coding,
        mixed:b.questions.length>b.coding,total:b.questions.length,
        qualified:!!(valid&&5*b.correct>4*b.questions.length&&b.ac>=2&&b.checked&&b.review>=5&&b.explanation&&b.syntax!=="unknown")});
    }
    return [...papers.values()];
  }
  function rank(records){
    const gate=(n,p)=>{
      const tail=records.slice(-n);
      return tail.length===n&&tail.every(v=>v.qualified&&v.code===v.codeTotal&&100*v.correct>=p*v.total)&&
        new Set(tail.map(x=>x.iso)).size===n&&new Set(tail.map(x=>x.course)).size===1&&
        new Set(tail.map(x=>x.key)).size===1&&tail.every((v,i)=>!i||v.start>=tail[i-1].start+3600000)&&
        tail.some(v=>v.mixed)&&tail.some(v=>!v.mixed)&&tail.filter(v=>v.syntax==="severe").length<2;
    };
    return gate(3,95)?"S+":gate(2,90)?"S":records.length?"building":"unmeasured";
  }
  const pending=(data,now)=>history(data.hrSprint?.exams).find(v=>v.phase==="open"&&v.start<=now&&v.start+3600000>now);
  return {normalize,merge,verify,verified,valid,history,rank,pending,canonical};
})();
