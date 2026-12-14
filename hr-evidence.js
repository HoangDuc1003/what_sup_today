// Pure projections. Only attempts and recall events are stored, never derived ranks.
const HrEvidence=(()=>{
  "use strict";
  const rootCauses={knowledge:"knowledge_gap",language:"syntax_gap",pattern:"pattern_recognition",
    logic:"incorrect_algorithm",cost:"complexity",edge:"edge_case",debug:"debugging",
    reading:"reading_comprehension",clock:"time_management",submission:"submission_mistake"};
  const skills={
    "oa-32":"Bảng băm", "oa-33":"Hai con trỏ / cửa sổ", "oa-43":"Tổng tiền tố / XOR",
    "oa-35":"Ngăn xếp / tìm nhị phân", "oa-36":"Sắp xếp / tham lam", "oa-38":"Heap",
    "oa-39":"Đồ thị", "oa-34":"Chuỗi", "oa-37":"Danh sách / cây", "oa-40":"Quy hoạch động",
    "oa-44":"Ma trận", "oa-61":"Chia đoạn", cpp:"C++ / STL", python:"Python", os:"Hệ thống", math:"Định lượng"
  };
  const gaps=[1,3,7,14];
  const key=r=>r.start+"-"+r.id;
  const date=t=>new Date(t+25200000).toISOString().slice(0,10);
  const stamp=t=>Number.isSafeInteger(t)&&t>0&&t<4102444800000;
  const count=n=>Number.isSafeInteger(n)&&n>=0&&n<1000?n:null;
  const text=s=>typeof s==="string"?s.trim().slice(0,260):"";
  // Optional V4 evidence lives on the existing run. Only first predictions
  // committed in the last seven minutes are stored; scores are derived.
  function labState(r){
    if(r?.labVersion!==1||r.planVersion!==3||r.slot!==2||
       !/^2026-12-(1[4-9]|2[0-4])$/.test(r.iso)||!stamp(r.start))return {};
    const v={labVersion:1},x=r.lab;
    if(!x||!stamp(x.at)||x.at<r.start+28*60000||x.at>=r.start+35*60000||
      (r.end!=null&&(!stamp(r.end)||x.at>r.end))||!Array.isArray(x.answers)||x.answers.length!==3||
      !x.answers.every(a=>a===null||Number.isSafeInteger(a))||x.answers.every(a=>a===null))return v;
    v.lab={at:x.at,answers:x.answers.slice(),reason:text(x.reason)};
    return v;
  }
  function mergeLab(a,b,chosen){
    const same=r=>r&&r.start===chosen.start&&r.id===chosen.id&&r.kind===chosen.kind&&
      r.iso===chosen.iso&&r.slot===chosen.slot&&r.planVersion===chosen.planVersion;
    const candidates=[a,b].filter(same).map(r=>labState({...r,end:chosen.end})).filter(r=>r.labVersion===1);
    if(!candidates.length)return {};
    const first=candidates.map(r=>r.lab).filter(Boolean).sort((x,y)=>x.at-y.at||
      (JSON.stringify(x)<JSON.stringify(y)?-1:JSON.stringify(x)>JSON.stringify(y)?1:0))[0];
    return first?{labVersion:1,lab:first}:{labVersion:1};
  }
  function fields(r){
    const v={};
    if(Object.hasOwn(skills,r.skillId))v.skillId=r.skillId;
    for(const k of ["compileAttempts","syntaxErrors","wa","tle"]){
      if(count(r[k])!=null)v[k]=r[k];
    }
    if(["none","minor","severe"].includes(r.syntaxSeverity))v.syntaxSeverity=r.syntaxSeverity;
    if(r.compileMinutes!=null&&Number.isFinite(r.compileMinutes)&&r.compileMinutes>=0&&
       r.compileMinutes<=Math.min(HrSprint.limit(r),(r.end-r.start)/60000))v.compileMinutes=r.compileMinutes;
    if(r.noSamples===true&&r.q.every(q=>q.sample==null))v.noSamples=true;
    return v;
  }
  function reviewFields(r){
    const v={};
    for(const k of ["invariant","complexity","counterexample","prevention","variant"])
      if(text(r[k]))v[k]=text(r[k]);
    return v;
  }
  // Preserve the first answer on both devices. The comparison and self-rating
  // can only be appended to that exact answer.
  function reviews(raw,runs){
    const out={};
    for(const [id,v] of Object.entries(raw||{})){
      const r=runs?.[v?.run];
      if(!r?.end||!stamp(v.at)||v.at<=r.end||!text(v.answer)||id!==date(v.at)+"@"+v.run||
        !gaps.some(n=>HrSprint.add(r.iso,n)===date(v.at)))continue;
      const item=out[id]={run:v.run,at:v.at,answer:text(v.answer)};
      if(["independent","miss","help"].includes(v.result)&&stamp(v.rated)&&v.rated>=v.at&&date(v.rated)===date(v.at)){
        item.rated=v.rated;item.result=v.result;
      }
    }
    return out;
  }
  const earlier=(x,y)=>!x||y.at<x.at||y.at===x.at&&y.answer<x.answer?y:
    y.at===x.at&&y.answer===x.answer&&y.rated&&(!x.rated||y.rated<x.rated||y.rated===x.rated&&y.result<x.result)?y:x;
  function mergeReviews(a,b,runs){
    const items={...a};
    for(const [id,v] of Object.entries(b||{}))items[id]=earlier(items[id],v);
    return reviews(items,runs);
  }
  function median(a){
    const s=a.filter(v=>Number.isFinite(v)).sort((x,y)=>x-y),n=s.length;
    return n?(s[Math.floor((n-1)/2)]+s[Math.floor(n/2)])/2:null;
  }
  const success=r=>HrSprint.coding(r).length?HrSprint.solved(r)===r.q.length:r.q[0].result==="local"&&r.criteriaMet===true;
  const skill=r=>r.skillId||HrSprint.topicTask(r)||(Object.hasOwn(skills,r.id)?r.id:
    HrSprint.isCppDsa(r)?({pyA:"oa-32",pyB:"oa-34",pyC:"oa-35",pyD:"oa-32",pyE:"oa-36",pyF:"oa-32",pyG:"oa-39",pyH:"oa-40",pyreview:"cpp"}[r.kind]||"cpp"):HrSprint.python(r)?"python":r.cause==="language"?"cpp":r.id);
  function states(data,iso){
    const H=HrSprint, by=new Map(),reviews=Object.entries(data.hrSprint?.reviews||{});
    // Exposure is global, not scoped to a user-selected skill or day. An
    // opened or assisted problem is still seen; swapping exposes the original.
    const seen=new Set(),freshKeys=new Set();
    const tokens=r=>{
      const ids=H.coding(r);
      return ids.length?ids.map(id=>"problem:"+id):["task:"+r.id];
    };
    for(const r of H.rows(data)){
      if(r.iso>iso)continue;
      const current=tokens(r),isFresh=current.every(t=>!seen.has(t));
      current.forEach(t=>seen.add(t));
      if(r.alt)tokens({...r,alt:false}).forEach(t=>seen.add(t));
      if(!H.validRecord(r))continue;
      if(isFresh&&H.usable(r)&&r.noSamples===true&&r.q.every(q=>q.sample==null))freshKeys.add(key(r));
      const k=skill(r);
      if(!by.has(k))by.set(k,[]);
      by.get(k).push(r);
    }
    return [...by].map(([skillId,all])=>{
      const fresh=all.filter(r=>freshKeys.has(key(r)));
      const n=fresh.length,won=fresh.filter(success),keys=new Set(all.map(key));
      const retentionEvidence=reviews.filter(([,v])=>keys.has(v.run)&&v.result==="independent"&&date(v.at)<=iso)
        .map(([id,v])=>({id,day:date(v.at),gap:gaps.find(n=>H.add(data.hrSprint.runs[v.run].iso,n)===date(v.at))}));
      const retained=new Set(retentionEvidence.map(v=>v.gap)).size>=2&&new Set(retentionEvidence.map(v=>v.day)).size>=2;
      const transferEvidence=won.filter(r=>r.reviewed&&r.variant&&r.invariant&&r.complexity&&r.counterexample&&
        H.coding(r).length&&fresh.some(p=>p.iso<r.iso&&H.coding(p).length&&H.coding(p).every(q=>!H.coding(r).includes(q)))).map(key);
      const nextReview=all.filter(r=>r.cause!=="none").flatMap(r=>gaps.map(n=>H.add(r.iso,n))
        .filter(d=>d>=iso&&!data.hrSprint?.reviews?.[d+"@"+key(r)]?.result)).sort()[0]||null;
      const sum=k=>n&&fresh.every(r=>Number.isFinite(r[k]))?fresh.reduce((s,r)=>s+r[k],0):null;
      const lost=sum("lost"), eligible=n>=3&&lost!=null;
      // Do not fabricate a numeric cost for a skill with sparse or missing observations.
      const priority=eligible?((n-won.length)/n+lost/(60*n)+fresh.filter(r=>r.cause!=="none").length/n):null;
      return {skillId,attempts:all.length,newIndependentAttempts:n,assistedAttempts:all.filter(r=>r.level>0).length,
        successRate:n?{passed:won.length,total:n}:null,medianImplementationTime:median(fresh.map(r=>r.impl)),
        medianCompileTime:median(fresh.map(r=>r.compileMinutes)),syntaxErrorCount:sum("syntaxErrors"),
        wrongAnswerCount:sum("wa"),timeLimitExceededCount:sum("tle"),lastPracticed:all.at(-1).iso,
        nextReview,retentionEvidence,transferEvidence,priority,
        confidenceLevel:!n?"Unknown":!retained?"Observed":transferEvidence.length?"TransferConfirmed":"Retained"};
    }).sort((a,b)=>(b.priority??-1)-(a.priority??-1)||a.skillId.localeCompare(b.skillId));
  }
  return {rootCauses,skills,gaps,key,date,stamp,fields,reviewFields,reviews,mergeReviews,states,labState,mergeLab};
})();
