// Remaining Spring practice window. The full course stays in TASKS and ROLL.
const HrSprint=(()=>{
  "use strict";
  const first="2026-12-13", last="2026-12-25";
  const inWindow=iso=>iso>=first&&iso<=last;
  const status="Luyện chính: C++ — ngôn ngữ OA thực tế: chưa xác nhận";
  const causes={none:"Không mất điểm",reading:"Đọc đề / I/O",logic:"Ý tưởng",cost:"Độ phức tạp",edge:"Ca biên",language:"Cú pháp / STL / API",debug:"Gỡ lỗi",clock:"Chia giờ / nộp"};
  const outcomes={ac:"AC trên nền tảng",local:"Qua test cục bộ",partial:"Một phần",wrong:"Sai / lỗi",open:"Chưa nộp"};
  // Each cell is one bounded piece of the existing queue, including review.
  const slots={
    13:["diag","tools","py"],14:["drill"],15:["memory","sem"],16:["S"],
    17:["repair"],18:["drill"],19:["systems","collections"],20:["M","limits","json"],
    21:["drill"],22:["bits","debug"],23:["L"],24:["transfer"],25:["recall"]
  };
  const drills=["oa-32","oa-33","oa-35","oa-36","oa-38","oa-39","oa-43","oa-34"];
  const catalog={
    diag:["oa-26","oa-27"], tools:["nv-cpp-oa-toolkit"],
    py:["nv-py-oa-toolkit"], sem:["nv-py-semantics"], collections:["oa-23"],json:["oa-51"],debug:["nv-pytest"],
    memory:["nv-c-pointers","nv-c-ub"],
    systems:["nv-os-sync","nv-arch-cache"],
    bits:["nv-bits"], S:["oa-13"], M:["oa-48"], L:["oa-49"],
    repair:["nv-weak-review-1"],limits:["nv-complexity-limits"],transfer:["nv-dsa-patterns"],recall:["oa-20"],
    drill:drills
  };
  const minutes=k=>["memory","sem","systems","collections","bits","debug"].includes(k)?30:60;
  const python=k=>["py","sem","collections","json","debug"].includes(k);
  const lang=k=>python(k)?"Python 3":"C++";
  // Only public practice problems. Never render their URLs before a deliberate start.
  const packs={
    diag:[["compare-the-triplets","sparse-arrays"],["time-conversion","birthday-cake-candles"]],
    S:[["caesar-cipher-1","non-divisible-subset"],["migratory-birds","the-grid-search"]],
    M:[["lonely-integer","the-love-letter-mystery","organizing-containers-of-balls"],["two-strings","alternating-characters","sherlock-and-valid-string"]],
    L:[["journey-to-the-moon","minimum-absolute-difference-in-an-array","equal-stacks"],["components-in-graph","grading","anagram"]]
  };
  const single={
    "oa-32":["ctci-ransom-note","sock-merchant"],"oa-33":["the-birthday-bar","picking-numbers"],
    "oa-35":["balanced-brackets","minimum-time-required"],"oa-36":["greedy-florist","jim-and-the-orders"],
    "oa-38":["jesse-and-cookies","qheap1"],"oa-39":["bfsshortreach","ctci-bfs-shortest-reach"],
    "oa-43":["sherlock-and-array","flipping-bits"],"oa-34":["camelcase","strong-password"],
    "oa-40":["max-array-sum","common-child"],repair:["pairs","minimum-swaps-2"],
    limits:["hackerland-radio-transmitters","larrys-array"],transfer:["frequency-queries","count-triplets-1"]
  };
  // Each mock question has fresh transfer problems. Persist the chosen pair when
  // starting the retest so a later sync cannot silently change its problem.
  const follows={repair:"S",limits:"M",transfer:"L"};
  const connected=["find-the-nearest-clone","connected-cell-in-a-grid"];
  const variants={
    repair:[
      ["mars-exploration","funny-string"],["divisible-sum-pairs","beautiful-days-at-the-movies"],
      ["missing-numbers","icecream-parlor"],["cavity-map","diagonal-difference"]
    ],
    limits:[
      ["sum-vs-xor","counter-game"],["palindrome-index","two-characters"],["almost-sorted","absolute-permutation"],
      ["gem-stones","string-construction"],["beautiful-binary-string","repeated-string"],["making-anagrams","sherlock-and-anagrams"]
    ],
    transfer:[
      connected,["closest-numbers","big-sorting"],["game-of-two-stacks","maximum-element"],
      connected,["mini-max-sum","simple-array-sum"],["ctci-making-anagrams","pangrams"]
    ]
  };
  function questions(k,id,alt=false,pair){
    if(packs[k])return packs[k][+alt];
    const set=variants[k]?.[pair]||single[id]||single[k];
    return set?[set[+alt]]:[];
  }
  function retest(k,history){
    const prior=history.findLast(r=>r.kind===follows[k]&&r.reviewed);
    if(!prior)return;
    const failed=prior.q.findIndex(q=>q.result!=="ac");
    return (prior.alt?prior.q.length:0)+(prior.pivot??Math.max(0,failed));
  }
  const mock=k=>["S","M","L"].includes(k);
  const budget=k=>mock(k)?60:k==="diag"||k==="drill"?45:["repair","limits","transfer"].includes(k)?35:minutes(k);
  const isBlind=k=>!!packs[k]||k==="drill";
  const add=(iso,n)=>new Date(Date.parse(iso)+n*86400000).toISOString().slice(0,10);
  const num=x=>Number.isFinite(x)&&x>=0&&x<=999?x:null;
  const validStamp=t=>Number.isSafeInteger(t)&&t>0&&t<4102444800000;
  const str=x=>typeof x==="string"?x.trim().slice(0,260):"";
  const own=(obj,k)=>typeof k==="string"&&Object.hasOwn(obj,k);
  function normalize(raw){
    const out={};
    // Preserve the original 450-character notes in the Python-only log.
    const oldText=x=>typeof x==="string"?x.slice(0,450):"";
    for(let d=12;d<=25;d++){
      const iso="2026-12-"+d, old=raw?.[iso];
      if(!validStamp(old?.updatedAt))continue;
      const log=out[iso]={updatedAt:old.updatedAt,alt:old.alt===true,
        prep:d===13&&Number.isInteger(old.prep)?old.prep&15:0};
      if(!validStamp(old.started))continue;
      Object.assign(log,{started:old.started,minutes:num(old.minutes),idea:num(old.idea),sample:num(old.sample)});
      if(!validStamp(old.closed)||old.closed<old.started)continue;
      Object.assign(log,{closed:old.closed,result:oldText(old.result),level:num(old.level),seen:old.seen===true,
        passed:num(old.passed),block:oldText(old.block)});
      if(!validStamp(old.reviewed)||old.reviewed<old.closed)continue;
      Object.assign(log,{reviewed:old.reviewed,reason:oldText(old.reason),example:oldText(old.example),fix:oldText(old.fix),
        after:oldText(old.after),explained:old.explained===true,next:oldText(old.next),recalled:old.recalled===true});
    }
    for(const [key,r] of Object.entries(raw?.runs||{})){
      if(!r||!own(catalog,r.kind)||!validStamp(r.start)||key!==r.start+"-"+r.id||
        !/^2026-12-(1[3-9]|2[0-5])$/.test(r.iso)||!Number.isInteger(r.slot)||
        slots[+r.iso.slice(-2)][r.slot]!==r.kind||!(catalog[r.kind].includes(r.id)||
        (r.kind==="drill"&&r.id==="oa-40")))continue;
      const a={id:r.id,kind:r.kind,iso:r.iso,slot:r.slot,start:r.start,alt:r.alt===true};
      if(Number.isInteger(r.pair)&&variants[r.kind]?.[r.pair])a.pair=r.pair;
      (out.runs??={})[key]=a;
      if(!validStamp(r.end)||r.end<r.start||!Number.isInteger(r.level)||r.level<0||r.level>5||
        !own(causes,r.cause)||!Array.isArray(r.q)||!str(r.proof)||!["new","repeat","seen"].includes(r.novelty))continue;
      const size=questions(r.kind,r.id).length||1;
      if(r.q.length!==size||r.q.some(q=>!q||!own(outcomes,q.result)))continue;
      const q=r.q.map(v=>({result:v.result,open:num(v.open),idea:num(v.idea),run:num(v.run),sample:num(v.sample),
        submit:num(v.submit),ac:v.result==="ac"?num(v.ac):null,change:str(v.change),wrong:num(v.wrong),first:str(v.first)}));
      Object.assign(a,{end:r.end,level:r.level,novelty:r.novelty,cause:r.cause,detail:str(r.detail),proof:str(r.proof),
        impl:num(r.impl),debug:num(r.debug),lost:num(r.lost),scan:num(r.scan),abandoned:num(r.abandoned),
        idle:num(r.idle),review:num(r.review),score:str(r.score),order:str(r.order),checked:r.checked===true,
        explained:r.explained===true,pattern:str(r.pattern),q});
      if(validStamp(r.reviewed)&&r.reviewed>=r.end&&str(r.fix)){
        Object.assign(a,{reviewed:r.reviewed,fix:str(r.fix)});
        if(mock(r.kind)&&Number.isInteger(r.pivot)&&q[r.pivot])a.pivot=r.pivot;
      }
    }
    return out;
  }
  function merge(a,b){
    const out=normalize(a), other=normalize(b);
    for(const [k,v] of Object.entries(other)){
      if(k==="runs")continue;
      const old=out[k];
      const stage=x=>x.reviewed?3:x.closed?2:x.started?1:0;
      if(!old||stage(v)>stage(old)||stage(v)===stage(old)&&v.updatedAt>old.updatedAt)out[k]=v;
      if(old)out[k].prep=old.prep|v.prep;
    }
    for(const [key,r] of Object.entries(other.runs||{})){
      const old=(out.runs??={})[key];
      if(!old||(!old.end&&r.end))out.runs[key]=r;
      else if(!old.end&&r.alt)old.alt=true;
      else if(old.end&&!old.reviewed&&r.reviewed&&r.end===old.end){
        Object.assign(old,{reviewed:r.reviewed,fix:r.fix,explained:r.explained});
        if(r.pivot!=null)old.pivot=r.pivot;
      }
    }
    return out;
  }
  const rows=data=>Object.values(data.hrSprint?.runs||{}).sort((a,b)=>a.start-b.start);
  const measured=r=>!!r.end&&r.novelty==="new"&&r.level===0;
  const validTimes=q=>{
    const a=[q.open,q.idea,q.run,q.sample,q.submit,q.ac].filter(v=>v!=null);
    return a.every((v,i)=>num(v)!==null&&(!i||v>=a[i-1]));
  };
  function scorecard(r){
    const limit=Math.min(budget(r.kind),Math.ceil((r.end-r.start)/60000));
    const submitted=r.q.filter(q=>q.submit!=null&&q.submit<=limit&&validTimes(q));
    const accepted=submitted.filter(q=>q.result==="ac"&&q.ac!=null&&q.ac<=limit);
    const independent=measured(r)&&questions(r.kind,r.id).length>0;
    return {submitted:submitted.length,first:accepted.length?Math.min(...accepted.map(q=>q.ac)):null,
      solved:independent?accepted.length:0};
  }
  const solved=r=>scorecard(r).solved;
  function qualifies(r){
    return mock(r.kind)&&measured(r)&&r.q.length===questions(r.kind,r.id).length&&solved(r)>=2&&
      r.end-r.start>=60*60000&&r.review>=5&&r.review<=60&&r.checked&&r.explained&&!!r.reviewed&&
      r.cause!=="language"&&r.cause!=="reading"&&r.q.every(validTimes)&&r.scan!=null&&!!r.order;
  }
  // Prioritize one observed, repeated loss. No session implies an unknown baseline.
  function focus(history){
    const recent=history.filter(r=>measured(r)&&!python(r.kind)&&questions(r.kind,r.id).length).slice(-3);
    const loss={};
    for(const r of recent)if(r.cause!=="none"){
      const c=loss[r.cause]??={times:0,minutes:0};
      c.times++;c.minutes+=r.lost||0;
    }
    return Object.keys(loss).sort((a,b)=>loss[b].times-loss[a].times||loss[b].minutes-loss[a].minutes)[0]||"";
  }
  function plan(today,data,hasTask,oaDate){
    const days={}, held=new Set(), logs=rows(data);
    if(data.mode!=="nvidia"||today<first)return days;
    const take=list=>list.find(id=>hasTask(id)&&!held.has(id)&&!data.cut.includes(id)&&!data.done[id]);
    const history=logs.filter(r=>r.iso<=today);
    history.forEach(r=>held.add(r.id));
    const priority=focus(history);
    const prefer={cost:"oa-35",reading:"oa-34",edge:"oa-33",logic:"oa-43",language:"oa-32",clock:"oa-36",debug:"oa-39"};
    const next=history.filter(r=>measured(r)&&!python(r.kind)).at(-1);
    const specific=next?.cause==="logic"&&/^(dp|quy hoạch động)$/i.test(next.pattern)?"oa-40":prefer[priority];
    const queue=[...new Set([specific,...drills].filter(Boolean))];
    for(let i=13;i<=25;i++){
      const iso="2026-12-"+i;
      const records=logs.filter(r=>r.iso===iso);
      if(iso<today&&!records.length)continue;
      const past=iso<today, off=!!data.off[iso];
      const day=days[iso]={iso,off,blocks:[],priority};
      if(!past&&oaDate&&add(iso,1)>=oaDate){
        day.taper=iso<=oaDate;day.after=iso>oaDate;
      }
      const used=records.map(r=>r.id);
      // A checked task from an older client consumes a block too. Never backfill it.
      const previous=Object.keys(data.done).filter(id=>data.done[id]&&data.at[id]===iso&&/^(nv-|oa-|lc-|cod-)/.test(id)&&!used.includes(id));
      const legacy=data.hrSprint?.[iso], skipped=new Set();
      let spent=legacy?.started?60:0;
      // Four optional Python blocks existed only on the first Sunday.
      if(i===13)[35,30,25,30].forEach((m,j)=>{if(legacy?.prep&(1<<j))spent+=m;});
      for(const id of previous){
        const index=slots[i].findIndex(kind=>catalog[kind].includes(id));
        if(index<0||skipped.has(index))spent+=60;
        else skipped.add(index);
      }
      // Keep the diagnostic or mock if a whole block still fits. No double
      // charge for an earlier completion of today's matching task.
      for(let j=slots[i].length-1;j>=0&&spent>0;j--){
        if(skipped.has(j)||records.some(r=>r.slot===j))continue;
        skipped.add(j);spent-=minutes(slots[i][j]);
      }
      slots[i].forEach((kind,slot)=>{
        const from=(i===13||i===20)?[540,840,1080][slot]:1155+slot*30;
        const size=minutes(kind);
        const run=records.find(r=>r.slot===slot);
        if(!run&&(past||off||day.after||day.taper))return;
        if(!run&&skipped.has(slot))return;
        const pool=kind==="drill"?queue:catalog[kind];
        const known=kind==="diag"&&history.some(r=>measured(r)&&r.q.length>1&&r.impl!=null&&r.debug!=null&&r.q.some(q=>q.idea!=null));
        const id=run?.id||(!known&&take(pool));
        if(id)held.add(id);
        day.blocks.push({id:id||"",iso,slot,from,kind,size,run,language:lang(kind)});
      });
    }
    return days;
  }
  function stats(data){
    const a=rows(data).filter(r=>r.end);
    const mocks=a.filter(r=>mock(r.kind));
    const cpp=a.filter(r=>measured(r)&&!python(r.kind)&&questions(r.kind,r.id).length);
    const eligible=mocks.length>=2&&mocks.slice(-2).every(qualifies)&&new Set(mocks.slice(-2).map(r=>r.kind)).size===2;
    return {mocks,cpp,eligible};
  }
  return {stats,scorecard,follows,retest,first,last,inWindow,status,causes,outcomes,questions,isBlind,minutes,budget,mock,python,lang,
    normalize,merge,rows,measured,validTimes,solved,qualifies,focus,plan,add};
})();
