// Remaining Spring practice window. The full course stays in TASKS and ROLL.
const HrSprint=(()=>{
  "use strict";
  const first="2026-12-13", last="2026-12-25";
  const inWindow=iso=>iso>=first&&iso<=last;
  const status="Luyện chính: C++ — ngôn ngữ OA thực tế: chưa xác nhận";
  const causes={none:"Không mất điểm",reading:"Đọc đề / I/O",logic:"Ý tưởng",cost:"Độ phức tạp",edge:"Ca biên",language:"Cú pháp / STL / API",debug:"Gỡ lỗi",clock:"Quản lý thời gian",knowledge:"Hổng kiến thức",pattern:"Nhận diện sai dạng",submission:"Sai thao tác nộp"};
  const outcomes={ac:"AC trên nền tảng",local:"Qua test cục bộ",partial:"Một phần",wrong:"Sai / lỗi",open:"Chưa nộp"};
  // Each cell is one bounded piece of the existing queue, including review.
  const legacySlots={
    13:["diag","tools","py"],14:["drill"],15:["memory","sem"],16:["S"],
    17:["repair"],18:["drill"],19:["systems","collections"],20:["M","limits","json"],
    21:["drill"],22:["bits","debug"],23:["L"],24:["transfer"],25:["recall"]
  };
  // A started day is immutable. New days use the explicitly requested 3-hour
  // schedule; Dec 25 is a 2-hour consolidation day, not an assumed exam date.
  const slots={
    13:["diag","drill","tools","pyA"],14:["drill","drill","memory","pyB"],
    15:["S","repair","proc","pyC"],16:["drill","drill","systems","pyD"],
    17:["A","reviewA","bits","pyE"],18:["drill","drill","arch","pyF"],
    19:["M","limits","lifetime","pyG"],20:["drill","drill","vm","pyH"],
    21:["B","reviewB","cppcore","sem"],22:["drill","drill","schedule","json"],
    23:["L","transfer","osreview","debug"],24:["drill","recap","debugcpp","pyreview"],
    25:["recall","cpprecall","pyrecall"]
  };
  const coreDrills=["oa-32","oa-33","oa-43","oa-35","oa-36","oa-39","oa-38","oa-34"];
  const extraDrills=["oa-61","oa-37","oa-44","oa-40"];
  const drills=[...coreDrills,...extraDrills];
  const isExtra=b=>b.planVersion>=2&&b.kind==="drill"&&b.slot===1&&
    ["2026-12-16","2026-12-18","2026-12-20","2026-12-22"].includes(b.iso);
  const catalog={
    diag:["oa-26","oa-27"], tools:["nv-cpp-oa-toolkit"],
    py:["nv-py-oa-toolkit"], sem:["nv-py-semantics"], collections:["oa-23"],json:["oa-51"],debug:["nv-pytest"],
    memory:["nv-c-pointers","nv-c-ub"],
    systems:["nv-os-sync","nv-arch-cache"],
    bits:["nv-bits"], S:["oa-13"], M:["oa-48"], L:["oa-49"],
    repair:["nv-weak-review-1"],limits:["nv-complexity-limits"],transfer:["nv-dsa-patterns"],recall:["oa-20"],
    drill:drills,A:["oa-59"],B:["oa-60"],
    reviewA:["nv-weak-review-2"],reviewB:["nv-weak-review-3"],
    proc:["nv-os-proc"],arch:["nv-arch-cache"],lifetime:["nv-c-ub"],vm:["nv-os-vm"],
    cppcore:["nv-cpp-core"],schedule:["nv-os-sched"],osreview:["oa-55"],debugcpp:["oa-57"],
    cpprecall:["oa-28"],recap:["oa-22"],pyreview:["oa-23"],pyrecall:["nv-py-oa-toolkit"],
    pyA:["oa-62"],pyB:["oa-63"],pyC:["oa-64"],pyD:["oa-65"],
    pyE:["oa-66"],pyF:["oa-67"],pyG:["oa-68"],pyH:["oa-69"]
  };
  // Pending pre-OA Python blocks are replaced by new IDs; never relabel old runs.
  const cppCutover="2026-12-14";
  const cppEvening={
    "oa-70": {
      "label": "Chuỗi · cửa sổ trượt",
      "skill": "oa-33",
      "questions": [
        "lc:permutation-in-string",
        "lc:find-all-anagrams-in-a-string"
      ]
    },
    "oa-71": {
      "label": "Mảng · tiền tố và tần suất",
      "skill": "oa-43",
      "questions": [
        "lc:subarray-sums-divisible-by-k",
        "lc:binary-subarrays-with-sum"
      ]
    },
    "oa-72": {
      "label": "Heap · lịch thực thi",
      "skill": "oa-38",
      "questions": [
        "lc:task-scheduler",
        "lc:reorganize-string"
      ]
    },
    "oa-73": {
      "label": "Đồ thị · BFS và trạng thái",
      "skill": "oa-39",
      "questions": [
        "lc:shortest-path-in-binary-matrix",
        "lc:open-the-lock"
      ]
    },
    "oa-74": {
      "label": "Nhị phân · tìm miền đáp án",
      "skill": "oa-35",
      "questions": [
        "lc:capacity-to-ship-packages-within-d-days",
        "lc:koko-eating-bananas"
      ]
    },
    "oa-75": {
      "label": "DP · trạng thái một chiều",
      "skill": "oa-40",
      "questions": [
        "lc:longest-increasing-subsequence",
        "lc:decode-ways"
      ]
    },
    "oa-76": {
      "label": "Khoảng · sắp xếp và tham lam",
      "skill": "oa-36",
      "questions": [
        "lc:minimum-number-of-arrows-to-burst-balloons",
        "lc:interval-list-intersections"
      ]
    },
    "oa-77": {
      "label": "Stack · biểu thức và thứ tự",
      "skill": "oa-35",
      "questions": [
        "lc:evaluate-reverse-polish-notation",
        "lc:simplify-path"
      ]
    },
    "oa-78": {
      "label": "Đồ thị · topo và union-find",
      "skill": "oa-39",
      "questions": [
        "lc:course-schedule-ii",
        "lc:redundant-connection"
      ]
    },
    "oa-79": {
      "label": "Cây · trạng thái đệ quy",
      "skill": "oa-37",
      "questions": [
        "lc:path-sum-iii",
        "lc:binary-tree-right-side-view"
      ]
    },
    "oa-80": {
      "label": "DP · hai chiều",
      "skill": "oa-40",
      "questions": [
        "lc:unique-paths-ii",
        "lc:longest-common-subsequence"
      ]
    },
    "oa-81": {
      "label": "Tổng ôn · cấu trúc dữ liệu",
      "skill": "oa-32",
      "questions": [
        "lc:insert-delete-getrandom-o1",
        "lc:design-twitter"
      ]
    }
  };
  catalog.cppOA=Object.keys(cppEvening);
  const cppTaskFor=iso=>iso>=cppCutover&&iso<=last?catalog.cppOA[Number(iso.slice(-2))-14]:undefined;
  const cppSlot=(iso,version,slot)=>[2,3].includes(version)&&!!cppTaskFor(iso)&&python(slots[+iso.slice(-2)]?.[slot]);
  const cppTopic=r=>r.kind==="cppOA"?cppEvening[r.id]?.label:"";
  const oldMinutes=k=>["memory","sem","systems","collections","bits","debug"].includes(k)?30:60;
  const python=k=>["py","sem","collections","json","debug","pyreview","pyrecall"].includes(k)||/^py[A-H]$/.test(k);
  const minutes=(k,version=2)=>version===1?oldMinutes(k):
    ["diag","drill","S","A","M","B","L","repair","reviewA","limits","reviewB","transfer","recap","recall"].includes(k)?60:30;
  const lang=k=>python(k)?"Python 3":"C++";
  const schedule=(iso,version=2)=>((version===1?legacySlots:slots)[+iso.slice(-2)]||[]).map((kind,slot)=>({
    // Keep slot identity stable. The UI sorts by start time, not the storage slot.
    kind,slot,size:version===3?[60,45,45,30][slot]:minutes(kind,version),from:version===3?[600,840,540,1080][slot]:version===1?
      ([13,20].includes(+iso.slice(-2))?[540,840,1080][slot]:1155+slot*30):
      (iso.endsWith("25")?[540,840,1080][slot]:[540,615,840,1080][slot])
  }));
  // Only public practice problems. Never render their URLs before a deliberate start.
  const packs={
    diag:[["compare-the-triplets","sparse-arrays"],["time-conversion","birthday-cake-candles"]],
    S:[["caesar-cipher-1","non-divisible-subset"],["migratory-birds","the-grid-search"]],
    M:[["lonely-integer","the-love-letter-mystery","organizing-containers-of-balls"],["two-strings","alternating-characters","sherlock-and-valid-string"]],
    L:[["journey-to-the-moon","minimum-absolute-difference-in-an-array","equal-stacks"],["components-in-graph","grading","anagram"]],
    A:[["jumping-on-the-clouds","encryption","kaprekar-numbers"],["drawing-book","library-fine","append-and-delete"]],
    B:[["climbing-the-leaderboard","queens-attack-2","the-time-in-words"],["save-the-prisoner","priyanka-and-toys","bigger-is-greater"]]
  };
  const single={
    "oa-32":["ctci-ransom-note","sock-merchant"],"oa-33":["the-birthday-bar","picking-numbers"],
    "oa-35":["balanced-brackets","minimum-time-required"],"oa-36":["greedy-florist","jim-and-the-orders"],
    "oa-38":["jesse-and-cookies","qheap1"],"oa-39":["bfsshortreach","ctci-bfs-shortest-reach"],
    "oa-43":["sherlock-and-array","flipping-bits"],"oa-34":["camelcase","strong-password"],
    "oa-40":["max-array-sum","common-child"],repair:["pairs","minimum-swaps-2"],
    limits:["hackerland-radio-transmitters","larrys-array"],transfer:["frequency-queries","count-triplets-1"],
    reviewA:["beautiful-triplets","strange-advertising"],reviewB:["runningtime","insertion-sort"],
    "oa-37":["reverse-a-linked-list","delete-a-node-from-a-linked-list"],
    "oa-44":["3d-surface-area","grid-challenge"],"oa-61":["mark-and-toys","luck-balance"],
    "oa-62":["python-lists","python-tuples"],"oa-63":["python-mutations","string-validators"],
    "oa-64":["py-collections-deque","py-collections-namedtuple"],
    "oa-65":["finding-the-percentage","nested-list"],"oa-66":["most-commons","py-collections-ordereddict"],
    "oa-67":["word-order","defaultdict-tutorial"],
    "oa-68":["py-set-intersection-operation","py-set-difference-operation"],
    "oa-69":["py-check-subset","py-check-strict-superset"]
  };
  // A separate, immutable question bank for NEW version-2 C++ drills.
  // L0-L5 measures assistance, NOT difficulty. Never reinterpret old runs.
  const mediumDrills={
    "oa-32":["lc:group-anagrams","lc:top-k-frequent-elements"],
    "oa-33":["lc:longest-substring-without-repeating-characters","lc:minimum-size-subarray-sum"],
    "oa-43":["lc:subarray-sum-equals-k","lc:contiguous-array"],
    "oa-35":["lc:daily-temperatures","lc:search-in-rotated-sorted-array"],
    "oa-36":["lc:merge-intervals","lc:non-overlapping-intervals"],
    "oa-38":["lc:kth-largest-element-in-an-array","lc:k-closest-points-to-origin"],
    "oa-39":["lc:number-of-islands","lc:rotting-oranges"],
    "oa-34":["lc:string-to-integer-atoi","lc:decode-string"],
    "oa-40":["lc:house-robber","lc:coin-change"],
    "oa-37":["lc:add-two-numbers","lc:binary-tree-level-order-traversal"],
    "oa-44":["lc:spiral-matrix","lc:set-matrix-zeroes"],
    "oa-61":["lc:partition-labels","lc:jump-game"]
  };
  const isMedium=r=>r?.tier==="medium"&&r.kind==="drill"&&[2,3].includes(r.planVersion)&&
    r.iso>="2026-12-14"&&r.iso<=last&&own(mediumDrills,r.id);
  const advancedDrills={"oa-32":["lc:longest-consecutive-sequence","lc:4sum-ii"],"oa-33":["lc:max-consecutive-ones-iii","lc:subarray-product-less-than-k"],"oa-43":["lc:continuous-subarray-sum","lc:count-number-of-nice-subarrays"],"oa-35":["lc:find-minimum-in-rotated-sorted-array","lc:find-the-duplicate-number"],"oa-36":["lc:gas-station","lc:car-fleet"],"oa-38":["lc:find-k-pairs-with-smallest-sums","lc:kth-smallest-element-in-a-sorted-matrix"],"oa-39":["lc:network-delay-time","lc:cheapest-flights-within-k-stops"],"oa-34":["lc:longest-palindromic-substring","lc:compare-version-numbers"],"oa-40":["lc:partition-equal-subset-sum","lc:word-break"],"oa-37":["lc:lowest-common-ancestor-of-a-binary-tree","lc:validate-binary-search-tree"],"oa-44":["lc:search-a-2d-matrix-ii","lc:game-of-life"],"oa-61":["lc:jump-game-ii","lc:minimum-number-of-operations-to-make-array-empty"]};
  const hardDrills={"oa-32":["lc:first-missing-positive","lc:substring-with-concatenation-of-all-words"],"oa-33":["lc:minimum-window-substring","lc:sliding-window-maximum"],"oa-43":["lc:count-of-range-sum","lc:shortest-subarray-with-sum-at-least-k"],"oa-35":["lc:largest-rectangle-in-histogram","lc:median-of-two-sorted-arrays"],"oa-36":["lc:minimum-number-of-refueling-stops","lc:course-schedule-iii"],"oa-38":["lc:find-median-from-data-stream","lc:ipo"],"oa-39":["lc:word-ladder","lc:critical-connections-in-a-network"],"oa-34":["lc:regular-expression-matching","lc:wildcard-matching"],"oa-40":["lc:burst-balloons","lc:distinct-subsequences"],"oa-37":["lc:binary-tree-maximum-path-sum","lc:reverse-nodes-in-k-group"],"oa-44":["lc:maximal-rectangle","lc:longest-increasing-path-in-a-matrix"],"oa-61":["lc:split-array-largest-sum","lc:minimum-number-of-taps-to-open-to-water-a-garden"]};
  // Medium+ is an internal label for harder Medium tasks, not a LeetCode tier.
  // Hard is reserved for full primary slots; the 20′ transfer stays Medium+.
  const isAdvanced=r=>["advanced","hard"].includes(r?.tier)&&r.kind==="drill"&&[2,3].includes(r.planVersion)&&
    r.iso>=cppCutover&&r.iso<=last&&own(r.tier==="hard"?hardDrills:advancedDrills,r.id)&&
    (r.tier!=="hard"||r.slot===0);
  const difficulty=r=>r?.kind==="cppOA"?"Medium+":isAdvanced(r)?(r.tier==="hard"?"Hard":"Medium+"):isMedium(r)?"Medium":"";
  const tierRank=r=>isAdvanced(r)?(r.tier==="hard"?3:2):isMedium(r)?1:0;
  const problemUrl=slug=>/^lc:[a-z0-9-]+$/.test(slug)?
    "https://leetcode.com/problems/"+slug.slice(3)+"/":
    /^[a-z0-9-]+$/.test(slug)?"https://www.hackerrank.com/challenges/"+slug+"/problem":"";
  // Supplemental problems never overlap the assigned/reserve bank or mock.
  const stretch=[
    ["3Sum","lc:3sum"],
    ["Product of Array Except Self","lc:product-of-array-except-self"],
    ["Container With Most Water","lc:container-with-most-water"],
    ["Longest Repeating Character Replacement","lc:longest-repeating-character-replacement"],
    ["Trapping Rain Water · Hard","lc:trapping-rain-water"]
  ];
  // Each mock question has fresh transfer problems. Persist the chosen pair when
  // starting the retest so a later sync cannot silently change its problem.
  const follows={repair:"S",limits:"M",transfer:"L",reviewA:"A",reviewB:"B"};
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
    reviewA:[
      ["beautiful-triplets","strange-advertising"],["insertionsort1","countingsort3"],["permutation-equation","circular-array-rotation"],
      ["utopian-tree","angry-professor"],["find-digits","extra-long-factorials"],["reduced-string","beautiful-pairs"]
    ],
    reviewB:[
      ["runningtime","insertion-sort"],["2d-array","service-lane"],["day-of-the-programmer","sherlock-and-squares"],
      ["halloween-sale","chocolate-feast"],["cut-the-sticks","acm-icpc-team"],["bomber-man","happy-ladybugs"],
      ["maximizing-xor","counter-game"]
    ],
    transfer:[
      connected,["closest-numbers","big-sorting"],["game-of-two-stacks","maximum-element"],
      connected,["mini-max-sum","simple-array-sum"],["ctci-making-anagrams","pangrams"]
    ]
  };
  const paperFor=(k,v)=>v>=2?(k==="S"?"S24":k==="B"?"B25":null):null;
  const bank=r=>r.paper&&r.paper===paperFor(r.kind,r.planVersion)?HrPapers[r.paper]:[];
  function questions(k,id,alt=false,pair,paper,tier){
    if(k==="cppOA"&&own(cppEvening,id))return [cppEvening[id].questions[+alt]];
    if(k==="drill"&&tier==="hard"&&own(hardDrills,id))return [hardDrills[id][+alt]];
    if(k==="drill"&&tier==="advanced"&&own(advancedDrills,id))return [advancedDrills[id][+alt]];
    if(k==="drill"&&tier==="medium"&&own(mediumDrills,id))return [mediumDrills[id][+alt]];
    if(k==="B"&&paper==="B25")return alt?packs.B[1].slice(0,2):["two-arrays","sansa-and-xor"];
    if(packs[k])return packs[k][+alt];
    const set=variants[k]?.[pair]||single[id]||single[k];
    return set?[set[+alt]]:[];
  }
  function retest(k,history){
    const prior=history.findLast(r=>r.kind===follows[k]&&r.reviewed);
    if(!prior)return;
    const failed=prior.q.findIndex(q=>q.result!=="ac");
    const pivot=prior.pivot??Math.max(0,failed);
    // B originally stored three primary and three reserve pairs. Append a
    // seventh pair for XOR so the existing transfer IDs never shift.
    if(prior.paper==="B25")return prior.alt?3+pivot:pivot===1?6:0;
    return (prior.alt?prior.q.length:0)+pivot;
  }
  const mock=k=>["S","A","M","B","L"].includes(k);
  const budget=(k,version=2,slot=0)=>version===3?[60,20,35,20][slot]:mock(k)?60:k==="diag"||k==="drill"?45:follows[k]?35:
    version===2&&(k==="cppOA"||/^py[A-H]$/.test(k))?20:minutes(k,version);
  const limit=r=>budget(r.kind,r.planVersion??1,r.slot);
  const isBlind=k=>!!packs[k]||k==="drill"||k==="cppOA"||/^py[A-H]$/.test(k);
  const add=(iso,n)=>new Date(Date.parse(iso)+n*86400000).toISOString().slice(0,10);
  const num=x=>Number.isFinite(x)&&x>=0&&x<=999?x:null;
  const validStamp=t=>Number.isSafeInteger(t)&&t>0&&t<4102444800000;
  const str=x=>typeof x==="string"?x.trim().slice(0,260):"";
  const own=(obj,k)=>typeof k==="string"&&Object.hasOwn(obj,k);
  function runOrder(a,b){
    return a.start-b.start||(a.id<b.id?-1:a.id>b.id?1:0);
  }
  const edition=iso=>iso>first&&iso<last?3:2;
  function versionForDay(iso,data,preferred=3){
    const records=Object.values(data.hrSprint?.runs||{}).filter(r=>r.iso===iso&&validStamp(r.start)).sort(runOrder);
    if(records.length)return records[0].planVersion??1;
    const legacy=data.hrSprint?.[iso];
    if(legacy?.started||legacy?.prep)return 1;
    if(Object.keys(data.done||{}).some(id=>data.done[id]&&data.at?.[id]===iso&&/^(nv-|oa-|lc-|cod-)/.test(id)))return 1;
    return preferred===2?2:edition(iso);
  }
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
      const version=r?.planVersion??1;
      if(!r||![1,2,3].includes(version)||version===3&&edition(r.iso)!==3||!own(catalog,r.kind)||!validStamp(r.start)||key!==r.start+"-"+r.id||
        !/^2026-12-(1[3-9]|2[0-5])$/.test(r.iso)||!Number.isInteger(r.slot)||
        !(r.kind==="cppOA"?cppSlot(r.iso,version,r.slot)&&cppTaskFor(r.iso)===r.id:(version===1?legacySlots:slots)[+r.iso.slice(-2)][r.slot]===r.kind)||!(catalog[r.kind].includes(r.id)||
        (r.kind==="drill"&&r.id==="oa-40")))continue;
      const a={id:r.id,kind:r.kind,iso:r.iso,slot:r.slot,start:r.start,alt:r.alt===true,planVersion:version};
      Object.assign(a,HrEvidence.labState({...r,planVersion:version}));
      if(r.tier!==undefined&&!isMedium({...r,planVersion:version})&&!isAdvanced({...r,planVersion:version}))continue;
      if(r.tier!==undefined)a.tier=r.tier;
      if(r.paper&&r.paper===paperFor(r.kind,version)){
        a.paper=r.paper;
        a.answers=bank(a).map((_,i)=>{
          const v=r.answers?.[i];
          return Number.isInteger(v)&&v>=0&&v<4?v:null;
        });
        if(validStamp(r.answeredAt)&&r.answeredAt>=r.start&&r.answeredAt<r.start+3600000)a.answeredAt=r.answeredAt;
        else a.answers.fill(null);
      }
      if(Number.isInteger(r.pair)&&variants[r.kind]?.[r.pair])a.pair=r.pair;
      (out.runs??={})[key]=a;
      if(!validStamp(r.end)||r.end<r.start||!Number.isInteger(r.level)||r.level<0||r.level>5||
        !own(causes,r.cause)||!Array.isArray(r.q)||!str(r.proof)||!["new","repeat","seen"].includes(r.novelty))continue;
      const size=coding(a).length||1;
      if(r.q.length!==size||r.q.some(q=>!q||!own(outcomes,q.result)))continue;
      const q=r.q.map(v=>({result:v.result,open:num(v.open),idea:num(v.idea),run:num(v.run),sample:num(v.sample),
        submit:num(v.submit),ac:v.result==="ac"?num(v.ac):null,change:str(v.change),wrong:num(v.wrong),first:str(v.first)}));
      Object.assign(a,{end:r.end,level:r.level,novelty:r.novelty,cause:r.cause,detail:str(r.detail),proof:str(r.proof),
        impl:num(r.impl),debug:num(r.debug),lost:num(r.lost),scan:num(r.scan),abandoned:num(r.abandoned),
        idle:num(r.idle),review:num(r.review),score:str(r.score),order:str(r.order),checked:r.checked===true,
        explained:r.explained===true,criteriaMet:r.criteriaMet===true,pattern:str(r.pattern),q});
      Object.assign(a,HrEvidence.fields({...r,q}));
      if(own(HrEvidence.rootCauses,a.cause))a.rootCause=HrEvidence.rootCauses[a.cause];
      if(validStamp(r.reviewed)&&r.reviewed>=r.end&&str(r.fix)){
        Object.assign(a,{reviewed:r.reviewed,fix:str(r.fix)},HrEvidence.reviewFields(r));
        if(mock(r.kind)&&Number.isInteger(r.pivot)&&q[r.pivot])a.pivot=r.pivot;
      }
    }
    const reviews=HrEvidence.reviews(raw?.reviews,out.runs);
    if(Object.keys(reviews).length)out.reviews=reviews;
    const exams=HrValidation.normalize(raw?.exams);
    if(Object.keys(exams).length)out.exams=exams;
    return out;
  }
  function merge(a,b){
    const out=normalize(a), other=normalize(b);
    for(const [k,v] of Object.entries(other)){
      if(["runs","reviews","exams"].includes(k))continue;
      const old=out[k];
      const stage=x=>x.reviewed?3:x.closed?2:x.started?1:0;
      if(!old||stage(v)>stage(old)||stage(v)===stage(old)&&v.updatedAt>old.updatedAt)out[k]=v;
      if(old)out[k].prep=old.prep|v.prep;
    }
    for(const [key,r] of Object.entries(other.runs||{})){
      const old=(out.runs??={})[key];
      // A legacy client cannot identify the new problem. Never attach its
      // answer/review to a different question, even if the run key matches.
      if(old&&old.tier!==r.tier){out.runs[key]=tierRank(old)>tierRank(r)?old:r;continue;}
      // Never graft another timetable's answer or review onto this cutoff.
      if(old&&old.planVersion!==r.planVersion&&[old.planVersion,r.planVersion].includes(3)){
        out.runs[key]=old.end!==undefined&&r.end===undefined?old:r.end!==undefined&&old.end===undefined?r:old.planVersion===3?old:r;
        continue;
      }
      const version=Math.max(old?.planVersion||1,r.planVersion||1);
      // Clients without the mixed paper can drop MCQs when syncing a draft.
      // Keep the tagged run instead of regrading two codes as the whole paper.
      if(old&&!!r.paper!==!!old.paper){
        const tagged=r.paper?r:old, legacy=r.paper?old:r;
        if(tagged.end||!legacy.end)out.runs[key]=tagged;
        else if(legacy.q.length===coding(tagged).length)out.runs[key]={...tagged,...legacy};
        else out.runs[key]=legacy; // An actual three-question B result belongs to the old paper.
      }else if(!old||(!old.end&&r.end))out.runs[key]=r;
      else if(!old.end){
        if(r.alt)old.alt=true;
        if(r.paper&&old.paper===r.paper&&(r.answeredAt||0)>(old.answeredAt||0)){
          old.answers=r.answers;old.answeredAt=r.answeredAt;
        }
      }
      else if(old.end&&!old.reviewed&&r.reviewed&&r.end===old.end){
        Object.assign(old,{reviewed:r.reviewed,fix:r.fix,explained:r.explained},HrEvidence.reviewFields(r));
        if(r.pivot!=null)old.pivot=r.pivot;
      }
      // Older clients omit this field; they must not downgrade an existing
      // versioned run when syncing its result or review back to this client.
      out.runs[key].planVersion=version;
      const lab=HrEvidence.mergeLab(old,r,out.runs[key]);
      // Derive from the chosen run's identity and end time; do not inherit
      // a sealed answer from a different problem or a different cutoff.
      delete out.runs[key].lab;
      delete out.runs[key].labVersion;
      Object.assign(out.runs[key],lab);
    }
    const reviews=HrEvidence.mergeReviews(out.reviews,other.reviews,out.runs);
    if(Object.keys(reviews).length)out.reviews=reviews;
    const exams=HrValidation.merge(out.exams,other.exams);
    if(Object.keys(exams).length)out.exams=exams;
    return out;
  }
  const rows=data=>Object.values(data.hrSprint?.runs||{}).sort(runOrder);
  const coding=r=>questions(r.kind,r.id,r.alt,r.pair,r.paper,isAdvanced(r)||isMedium(r)?r.tier:undefined);
  const measured=r=>!!r.end&&r.novelty==="new"&&r.level===0;
  const validTimes=q=>{
    const a=[q.open,q.idea,q.run,q.sample,q.submit,q.ac].filter(v=>v!=null);
    return a.every((v,i)=>num(v)!==null&&(!i||v>=a[i-1]));
  };
  // All timestamps are elapsed minutes. Scan, coding, debugging and final
  // review are disjoint. Lost time can overlap them and is counted separately.
  function sessionError(r){
    const cap=Math.min(limit(r),Math.ceil((r.end-r.start)/60000));
    if(r.q.some(q=>!validTimes(q)||[q.open,q.idea,q.run,q.sample,q.submit,q.ac].some(t=>t>cap)||
      q.result==="ac"&&(q.submit==null||q.ac==null)))
      return "Kiểm tra thứ tự các mốc. AC cần phút nộp và phút qua hết test trong giờ.";
    if(["impl","debug","scan","review"].reduce((m,k)=>m+(r[k]||0),0)>cap||
      ["lost","abandoned","idle"].some(k=>r[k]>cap))
      return "Số phút vượt thời gian đã làm. Tách riêng quét đề, viết mã, debug và rà nộp.";
    if(mock(r.kind)&&r.order?.trim()){
      const ids=(r.order.match(/[0-9]+/g)||[]).map(Number);
      if(!ids.length||new Set(ids).size!==ids.length||ids.some(i=>i<1||i>r.q.length)||
        r.q.some((q,i)=>q.submit!=null&&!ids.includes(i+1)))
        return "Ghi thứ tự mở lần đầu, gồm mọi câu đã nộp. Mỗi số chỉ ghi một lần, ví dụ 2 → 1.";
    }
    return "";
  }
  // Only structurally complete, time-consistent first attempts can drive coaching.
  // A self-reported local pass is still NOT a platform AC.
  const validRecord=r=>!!r.end&&validStamp(r.start)&&validStamp(r.end)&&r.end>=r.start&&
    Array.isArray(r.q)&&r.q.length===(coding(r).length||1)&&!sessionError(r);
  // Old records remain visible with their original denominator. A version-2
  // mixed mock without its assigned paper cannot establish current readiness.
  const paperMatches=r=>!(r.planVersion>=2)||!paperFor(r.kind,2)||r.paper===paperFor(r.kind,2);
  const usable=r=>measured(r)&&validRecord(r)&&paperMatches(r);
  function scorecard(r){
    const cutoff=Math.min(limit(r),Math.ceil((r.end-r.start)/60000));
    const submitted=r.q.filter(q=>q.submit!=null&&q.submit<=cutoff&&validTimes(q));
    const accepted=submitted.filter(q=>q.result==="ac"&&q.ac!=null&&q.ac<=cutoff);
    const independent=measured(r)&&questions(r.kind,r.id).length>0;
    return {submitted:submitted.length,first:accepted.length?Math.min(...accepted.map(q=>q.ac)):null,
      solved:independent?accepted.length:0};
  }
  const solved=r=>scorecard(r).solved;
  const minimum=total=>Math.floor(total*4/5)+1;
  function grade(r){
    const mcq=bank(r), total=mcq.length+coding(r).length, byTopic={};
    const answers=r.answeredAt>=r.start&&r.answeredAt<r.start+3600000?r.answers:[];
    let right=0;
    mcq.forEach(([topic,,,correct],i)=>{
      if(answers?.[i]===correct)right++;
      else byTopic[topic]=(byTopic[topic]||0)+1;
    });
    const code=solved(r), correct=right+code;
    const missed=Object.entries(byTopic).sort((a,b)=>b[1]-a[1]);
    return {correct,total,code,right,missed,need:minimum(total),over:correct>=minimum(total)};
  }
  function completesTask(r){
    if(!usable(r)||r.planVersion>=2&&r.id.startsWith("nv-")&&!r.criteriaMet)return false;
    if(mock(r.kind)){
      if(r.end-r.start<3600000||!r.checked||r.q.length!==coding(r).length||sessionError(r))return false;
      // Keep coding evidence separate. A perfect MCQ section alone could
      // exceed 80% without a single solution being submitted.
      const g=grade(r);
      return g.over&&g.code>=2;
    }
    return coding(r).length?solved(r)===r.q.length:r.q[0].result==="local";
  }
  // Positive attestation only. An old log with empty timestamps is unknown.
  function unassisted(r){
    return mock(r.kind)&&usable(r)&&r.noSamples===true&&r.q.every(v=>v.sample==null)&&
      r.q.length===coding(r).length&&r.end-r.start>=3600000&&!sessionError(r);
  }
  function qualifies(r){
    return mock(r.kind)&&completesTask(r)&&r.review>=5&&r.explained&&r.reviewed>=r.end&&
      r.cause!=="language"&&r.cause!=="reading"&&r.scan!=null&&!!r.order?.trim();
  }
  // Do not map a generic debugging or complexity failure to an unrelated
  // algorithm. Only an explicitly logged pattern can steer topic selection.
  const patternTask=[
    [/\b(two.pointer|sliding.window)\b|cửa sổ|hai con trỏ/i,"oa-33"],
    [/\b(prefix.sum|prefix|xor|bit)\b|tổng tiền tố/i,"oa-43"],
    [/\b(stack|binary.search|binary)\b|nhị phân/i,"oa-35"],
    [/\b(heap|priority_queue|top.k)\b/i,"oa-38"],
    [/\b(bfs|dfs|graph|grid)\b|đồ thị/i,"oa-39"],
    [/\b(sort|sorting|greedy)\b|sắp xếp|tham lam/i,"oa-36"],
    [/\b(string|parse|parsing)\b|chuỗi/i,"oa-34"],
    [/\b(linked.list|tree)\b|danh sách liên kết|cây/i,"oa-37"],
    [/\b(hash|hashmap|unordered_map|unordered_set|map|set|array|two.sum)\b|mảng/i,"oa-32"],
    [/^(dp|quy hoạch động)$/i,"oa-40"]
  ];
  const patternKey=r=>String(r.pattern||"").trim().toLowerCase().replace(/\s+/g," ");
  const topicTask=r=>drills.includes(r.skillId)?r.skillId:patternTask.find(([re])=>re.test(patternKey(r)))?.[1]||(r.kind==="cppOA"?cppEvening[r.id]?.skill:"")||"";
  const recentCoding=history=>history.filter(r=>usable(r)&&!python(r.kind)&&coding(r).length)
    .slice().sort(runOrder).slice(-3);
  function unresolved(history){
    const recent=recentCoding(history);
    return recent.filter((r,i)=>{
      if(r.cause==="none"&&solved(r)===coding(r).length)return false;
      const p=patternKey(r);
      // A later clean, different-problem L0 AC on a different day is positive
      // transfer evidence for the same explicitly recorded pattern only.
      // It does not prove that unrelated errors or all of C++ are mastered.
      return !p||!recent.slice(i+1).some(n=>n.iso>r.iso&&patternKey(n)===p&&
        n.cause==="none"&&solved(n)===coding(n).length&&
        coding(n).every(q=>!coding(r).includes(q)));
    });
  }
  function priorities(history){
    const groups=new Map();
    for(const r of unresolved(history)){
      if(!own(causes,r.cause)||r.cause==="none")continue;
      let g=groups.get(r.cause);
      if(!g){g={cause:r.cause,count:0,minutes:0,unknown:0,topic:"",topicWeight:-1};groups.set(r.cause,g);}
      g.count++;
      if(r.lost==null)g.unknown++;
      else g.minutes+=r.lost;
      const topic=topicTask(r),weight=r.lost??0;
      if(topic&&weight>=g.topicWeight){g.topic=topic;g.topicWeight=weight;}
    }
    return [...groups.values()].sort((a,b)=>b.minutes-a.minutes||b.count-a.count||
      a.cause.localeCompare(b.cause)).map(({topicWeight,...g})=>g);
  }
  const focus=history=>priorities(history)[0]?.cause||"";
  function plan(today,data,hasTask,oaDate,preferred=3,cppFocus=preferred!==2){
    const days={}, held=new Set(), logs=rows(data);
    if(data.mode!=="nvidia"||today<first)return days;
    const take=list=>list.find(id=>hasTask(id)&&!held.has(id)&&!data.cut.includes(id)&&!data.done[id]);
    const history=logs.filter(r=>r.iso<=today);
    logs.forEach(r=>held.add(r.id));
    const primary=priorities(history)[0];
    const ranked=HrEvidence.states(data,today).find(x=>x.priority>0&&drills.includes(x.skillId)&&
      !held.has(x.skillId)&&!data.done[x.skillId]&&!data.cut.includes(x.skillId));
    const priority=primary?.cause||"";
    const specific=ranked?.skillId||primary?.topic||"";
    // An already used topic is not silently counted as new work. Fall back
    // to the existing unseen queue rather than replaying a completed task.
    const queue=[...new Set([specific,...drills].filter(Boolean))];
    const extension=[...new Set([specific,...extraDrills,...coreDrills].filter(Boolean))];
    for(let i=13;i<=25;i++){
      const iso="2026-12-"+i;
      const records=logs.filter(r=>r.iso===iso);
      if(iso<today&&!records.length)continue;
      const past=iso<today, off=!!data.off[iso];
      const version=versionForDay(iso,data,preferred), timetable=schedule(iso,version);
      const day=days[iso]={iso,off,blocks:[],priority,planVersion:version,budget:timetable.reduce((n,b)=>n+b.size,0)};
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
      let accounted=spent;
      for(const id of previous){
        const index=timetable.findIndex(b=>catalog[b.kind].includes(id)||(cppSlot(iso,version,b.slot)&&cppTaskFor(iso)===id));
        if(index<0||skipped.has(index)){spent+=60;accounted+=60;}
        else{skipped.add(index);accounted+=timetable[index].size;}
      }
      // Imported runs can come from two clients on different timetable versions.
      // Render every saved run using its own original slot/kind/duration; a slot
      // number alone is not a session identity and must never relabel Python as C++.
      for(const run of records){
        const ownVersion=run.planVersion??1, ownSlot=schedule(iso,ownVersion)[run.slot];
        if(!ownSlot)continue;
        day.blocks.push({id:run.id,iso,slot:run.slot,from:ownSlot.from,kind:run.kind,size:ownSlot.size,
          run,paper:run.paper,language:lang(run.kind),planVersion:ownVersion,...(run.tier?{tier:run.tier}:{})});
      }
      let remaining=Math.max(0,day.budget-accounted-day.blocks.reduce((n,b)=>n+b.size,0));
      // Keep the diagnostic or mock if a whole block still fits. No double
      // charge for an earlier completion of today's matching task.
      for(let j=timetable.length-1;j>=0&&spent>0;j--){
        if(skipped.has(j)||records.some(r=>r.slot===j&&(r.planVersion??1)===version))continue;
        skipped.add(j);spent-=timetable[j].size;
      }
      timetable.forEach(({kind,slot,from,size})=>{
        if(past||off||day.after||day.taper||skipped.has(slot)||size>remaining)return;
        if(day.blocks.some(b=>from<b.from+b.size&&b.from<from+size))return;
        // Reserve the same time slot. Only pending work changes.
        if(cppFocus&&cppSlot(iso,version,slot))kind="cppOA";
        const extra=isExtra({iso,slot,kind,planVersion:version});
        const pool=kind==="cppOA"?[cppTaskFor(iso)]:kind==="drill"?(extra?extension:queue):catalog[kind];
        const known=kind==="diag"&&history.some(r=>usable(r)&&r.q.length>1&&r.impl!=null&&r.debug!=null&&r.q.some(q=>q.idea!=null));
        const id=!known&&take(pool);
        if(id)held.add(id);
        day.blocks.push({id:id||"",iso,slot,from,kind,size,paper:paperFor(kind,version),language:lang(kind),planVersion:version,
          ...(isMedium({id,kind,iso,planVersion:version,tier:"medium"})?{
            tier:cppFocus?(slot===0&&["2026-12-18","2026-12-22","2026-12-24"].includes(iso)?"hard":"advanced"):"medium"
          }:{})});
        remaining-=size;
      });
      day.blocks.sort((a,b)=>a.from-b.from||(a.run?.start||0)-(b.run?.start||0));
    }
    return days;
  }
  function stats(data){
    const a=rows(data).filter(r=>r.end);
    const mocks=a.filter(r=>mock(r.kind));
    const cpp=a.filter(r=>usable(r)&&!python(r.kind)&&questions(r.kind,r.id).length);
    const eligible=mocks.length>=2&&mocks.slice(-2).every(qualifies)&&new Set(mocks.slice(-2).map(r=>r.kind)).size===2;
    return {mocks,cpp,eligible};
  }
  // Coaching is derived, never persisted. It cannot award tasks or alter a run.
  // S/S+ are internal evidence gates, separate from the existing >80% target.
  function readiness(history,exams){
    // Practice remains visible in the journal, never in the validation chain.
    const last=HrValidation.history(exams);
    const rank=HrValidation.rank(last);
    return {rank:rank==="unmeasured"&&history.some(r=>r.end&&mock(r.kind)&&usable(r)&&r.planVersion>=2&&r.end-r.start>=3600000)?"building":rank,
      last:last.slice(-3)};
  }
  // Recall is allowed after assisted learning, but never counts as new L0.
  // Two distinct causes at most; unknown lost minutes remain unknown.
  function recallFocus(history,iso){
    const eligible=history.slice().sort(runOrder).filter(r=>validRecord(r)&&r.cause!=="none"&&
      Object.hasOwn(causes,r.cause)&&HrEvidence.gaps.some(n=>add(r.iso,n)===iso));
    const groups=new Map();
    for(const r of eligible){
      let g=groups.get(r.cause);
      if(!g){g={cause:r.cause,count:0,lost:null,iso:r.iso,id:r.id,run:HrEvidence.key(r)};groups.set(r.cause,g);}
      g.count++;
      if(r.lost!=null)g.lost=(g.lost??0)+r.lost;
      if(r.iso>=g.iso){g.iso=r.iso;g.id=r.id;g.run=HrEvidence.key(r);}
    }
    return [...groups.values()].sort((a,b)=>(b.lost??0)-(a.lost??0)||b.count-a.count||
      b.iso.localeCompare(a.iso)||a.cause.localeCompare(b.cause)).slice(0,2);
  }
  // Exact timeboxes within existing blocks; no additional sessions.
  // The first-attempt cutoff is the existing budget(), not the block size.
  function protocol(b){
    if(!b.id)return [];
    if(b.planVersion===3){
      if(b.slot===2)return [[10,"Nhớ lại tối đa hai lỗi đến hạn, tự tạo ca biên rồi đối chiếu"],[35,"Tự gõ từ trang trắng, chạy thử, nêu bất biến và một phản ví dụ"]];
      if(b.slot===1)return [[25,"Chữa bản đầu. Thu nhỏ ca sai, so với vét cạn và lưu test ngăn tái phát"],[20,"Đổi một điều kiện, tự giải bài khác không xem đáp án"]];
      if(b.slot===3)return [[20,b.kind==="cppOA"?"C++17 · tự giải bài DSA mới, kiểm ca biên và nộp":"Viết Python từ đầu, thử biên và chạy test"],[10,"Ghi bản đầu, mức trợ giúp, test mới và lời giải thích"]];
      return [[3,"Đọc thể lệ, ngôn ngữ, cách tính điểm và giới hạn từng phần"],
        [5,"Quét câu còn truy cập được, chọn thứ tự theo chi phí và độ chắc chắn"],
        ...(bank(b).length?[[16,"Tự tính trước khi chọn. Kiểm tra giới hạn phần"],[31,"Viết, thử biên và nộp code"]]:
          [[47,"Tự làm, lưu bản tốt nhất. Sau 5 phút bế tắc, chỉ đổi câu nếu quay lại được"]]),
        [5,"Rà ngôn ngữ, bản đã lưu, ca biên và trạng thái nộp. Không sửa lớn"]];
    }
    if(b.planVersion!==2)return [];
    const steps=mock(b.kind)&&bank(b).length?[
      [3,"Che ví dụ công khai, đọc yêu cầu và chọn thứ tự"],
      [21,"Trắc nghiệm; bỏ qua câu bế tắc để quay lại nếu còn giờ"],
      [31,"Coding độc lập; kiểm ca biên, không dùng gợi ý"],
      [5,"Rà nộp và khóa bản đầu"]
    ]:mock(b.kind)?[
      [5,"Che ví dụ, quét đề và chọn thứ tự. Không mở lời giải"],
      [50,"Tự làm; đổi câu nếu bế tắc 5′, giữ bản đầu"],
      [5,"Rà nộp, lưu kết quả thật trước khi chữa"]
    ]:b.kind==="diag"||b.kind==="drill"?[
      [5,"Che ví dụ. Ghi đầu vào, mục tiêu, giới hạn, hướng giải và độ phức tạp"],
      [35,"Tự viết, chạy và debug L0"],
      [5,"Thử biên, nộp; chốt bản đầu và mốc giờ"],
      [4,"Nhớ lại tối đa hai lỗi đến hạn (hoặc tự tạo ca biên)"],
      [6,"Chữa lỗi chính bằng phản ví dụ, đổi một dữ kiện"],
      [5,"Ghi proof, kết quả trước/sau, mức hỗ trợ"]
    ]:follows[b.kind]?[
      [5,"Tự nhớ lại lỗi và dự đoán phản ví dụ"],
      [15,"Chữa lỗi làm mất điểm; lưu bản sửa riêng"],
      [35,"Đóng lời giải, tự giải biến thể mới"],
      [5,"Đối chiếu, ghi proof; không cộng vào điểm mock"]
    ]:b.kind==="cppOA"||/^py[A-H]$/.test(b.kind)?[
      [3,"Đọc I/O và contract"],
      [14,"Tự viết không gợi ý"],
      [3,"Thử ca tự tạo rồi chốt bản đầu"],
      [5,"Chữa lỗi, thử ca biên"],
      [3,"Đổi dữ kiện và giải thích"],
      [2,"Lưu proof và L0–L5"]
    ]:[];
    return steps.reduce((n,x)=>n+x[0],0)===b.size?steps:[];
  }
  // Only show the phase of the current timed attempt, not the full block
  // including review. Both display and timestamps use the original cutoff.
  function activeProtocol(r){
    const all=protocol({...r,size:minutes(r.kind,r.planVersion??1)});
    if(r.planVersion===3&&r.slot===2&&r.labVersion===1)return [
      [8,"C++17 từ trang trắng: tự viết và chạy ca biên"],
      [20,"Nền tảng: thực hành đúng mục tiêu và ghi bằng chứng"],
      [7,"V4: tự vét cạn, tìm bất biến, chốt dự đoán trước cutoff"]
    ];
    if(r.planVersion===3)return r.slot===0?all:[all[r.slot===3?0:1]];
    if(follows[r.kind]&&all.length)return [all[2]];
    let elapsed=0;
    return all.filter(([n])=>{elapsed+=n;return elapsed<=limit(r);});
  }
  function stage(r,now){
    const cap=limit(r)*60000;
    const elapsed=Math.max(0,now-r.start);
    if(elapsed>=cap)return {text:"Hết lượt đo · lưu bản đầu, chưa chữa",seconds:0,ended:true};
    let end=0;
    for(const [n,t] of activeProtocol(r)){
      end+=n*60000;
      if(elapsed<end)return {text:t,seconds:Math.ceil((end-elapsed)/1000),ended:false};
    }
    return {text:"Tự làm trong giới hạn lượt đo",seconds:Math.ceil((cap-elapsed)/1000),ended:false};
  }
  function stampMinute(r,now){
    if(!r||r.end||!validStamp(r.start)||!validStamp(now)||now<r.start||
      now-r.start>=limit(r)*60000)return null;
    return Math.floor((now-r.start)/60000);
  }
  // All unfinished runs must be closed, including expired and imported runs.
  // With multiple unfinished imported runs, each can still be closed.
  const hasUnfinished=history=>history.some(r=>!r.end);
  function mayOpen(history,r){return !r.end||!hasUnfinished(history);}
  // Reclaim unused first-attempt time; always reserve the 15-minute review.
  // Only real, same-day, distinct, independent platform ACs are evidence.
  function fastTrack(day,data){
    const history=rows(data);
    if(day.off||day.taper||day.after||!inWindow(day.iso)||hasUnfinished(history))return null;
    const quick=history.filter(r=>r.iso===day.iso&&r.kind==="drill"&&usable(r)&&solved(r)===1&&
      scorecard(r).first<=15&&["none","language"].includes(r.cause));
    const unique=new Map();
    for(const r of quick)if(!unique.has(r.id))unique.set(r.id,r);
    const saved=[...unique.values()].reduce((sum,r)=>sum+Math.max(0,Math.min(45,limit(r))-Math.ceil((r.end-r.start)/60000)),0);
    if(unique.size<2||saved<25)return null;
    return {count:unique.size,saved,minutes:Math.min(30,saved),problems:stretch.map(([title,slug])=>({title,url:problemUrl(slug)}))};
  }
  function coaching(day,data){
    const all=rows(data);
    const busy=hasUnfinished(all);
    const history=all.filter(r=>r.iso<=day.iso);
    const {core,extra}=remaining(day,data);
    const closed=day.off||day.taper||day.after;
    const recent=recentCoding(history);
    const recall=closed||busy||!core?[]:recallFocus(history,day.iso);
    const reason=focus(recent);
    const hasUnresolved=unresolved(recent).length>0;
    const top=busy||closed?[]:priorities(recent).slice(0,2);
    return {busy,readiness:readiness(history,data.hrSprint?.exams),independent:recent.length,
      reason:busy||closed?"":reason,recall,top,
      optional:!extra||closed?"none":busy?"resume":!recent.length?"unknown":hasUnresolved?"targeted":"rest",
      first:busy||closed?"":remaining(day,data).next?.kind||""};
  }
  function remaining(day,data){
    const open=day.blocks.filter(b=>b.id&&!b.run?.end&&!data.done[b.id]);
    const extra=b=>isExtra(b)&&!b.run;
    const core=open.filter(b=>!extra(b)), more=open.filter(extra);
    const sum=blocks=>blocks.reduce((n,b)=>n+b.size,0);
    return {core:sum(core),extra:sum(more),next:open.find(b=>b.run)||core[0]};
  }
  return {topicTask,cppTopic,edition,limit,unassisted,stats,scorecard,coding,isMedium,isAdvanced,difficulty,problemUrl,fastTrack,bank,grade,minimum,sessionError,validRecord,usable,readiness,recallFocus,protocol,activeProtocol,stage,stampMinute,hasUnfinished,mayOpen,priorities,unresolved,coaching,isExtra,remaining,completesTask,schedule,versionForDay,follows,retest,first,last,inWindow,status,causes,outcomes,questions,isBlind,minutes,budget,mock,python,lang,
    normalize,merge,rows,measured,validTimes,solved,qualifies,focus,plan,add};
})();
