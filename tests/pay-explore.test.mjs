import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source=["payai/course","payai/library","payai/study","payai/branches","payai/learn/notes"].map(
 f=>fs.readFileSync(new URL("../"+f+".js",import.meta.url),"utf8")).join("\n");
const {C,L,S,B}=vm.runInNewContext(source+";({C:PayCourse,L:PayLibrary,S:PayStudy,B:PayBranches})");
const J=v=>JSON.parse(JSON.stringify(v));

test("Open courses cover every main quest and the complete CS50P sequence",()=>{
 assert.equal(L.courses[0].lessons.length,10);
 assert.equal(L.courses[1].lessons.length,7);
 assert.equal(L.courses.flatMap(c=>c.lessons).length,L.nodes.size);
 for(const t of C.tasks)assert.ok(L.related(t).length,t.id);
 for(const l of L.nodes.values()){
  assert.ok(l.tasks.length&&l.tasks.every(t=>C.tasks.includes(t)));
  assert.match(l.url,/^https:\/\//);
  assert.ok(l.practice&&l.note&&l.links.length);
  for(const id of l.links)assert.ok(L.nodes.get(id).links.includes(l.id));
 }
 for(const [i,l] of L.courses[0].lessons.entries()){
  assert.equal(l.url,"https://cs50.harvard.edu/python/weeks/"+i+"/");
  assert.match(l.video,/^https:\/\/video\.cs50\.io\/[\w-]{11}$/);
  assert.ok(l.minutes>0&&l.tasks.includes(C.tasks[24]));
 }
 assert.equal(L.nodes.get("csv").practice,"Thực hành đọc CSV bằng Python và đối chiếu với SQL.");
 assert.equal(L.nodes.get("csv").essential,true);
 assert.doesNotMatch(JSON.stringify(C.schedule.calendar),/english-|DSA|C\+\+17|tiếng Anh/i);
});
test("Resume is independent of recommendations. Restore drops unknown IDs and untrusted flags",()=>{
 const s=S.restore({records:{fake:{},csv:{viewed:"true",star:true}},recent:["fake","csv","csv"],prefs:{device:98}});
 assert.equal(s.records.fake,undefined);assert.equal(s.records.csv.viewed,undefined);
 assert.equal(s.prefs.device,0);assert.equal(s.recent.length,1);
 S.visit(s,C.tasks[24].id);
 S.visit(s,"csv").later=true;
 assert.equal(s.focus,C.tasks[24].id);
 assert.equal(C.focus(()=>false).next.id,C.tasks[0].id);
 s.prefs.intent=2;
 const picks=S.suggest(s,new Set(),C.tasks[24],false);
 assert.equal(picks[0].action,"resume:csv");
 s.prefs.time=1;
 assert.equal(S.suggest(s,new Set(),C.tasks[24],true)[0].action,"test:24");
 for(let energy=0;energy<4;energy++)for(let time=0;time<6;time++){
  const prefs={...s.prefs,energy,time};
  const choices=S.suggest({...s,prefs},new Set(),C.tasks[24],true);
  assert.ok(choices.length>0&&choices.length<=3);
  assert.equal(new Set(choices.map(x=>x.action)).size,choices.length);
 }
 assert.ok(S.gaps(s,new Set([18])).includes("deadlock"));
});
test("Merging notes is idempotent, retains local marks, and rejects truncation",()=>{
 const local=S.restore(),remote=S.restore();
 Object.assign(S.visit(local,"csv"),{note:"PC",star:true});
 Object.assign(S.visit(remote,"csv"),{note:"iPhone",later:true});
 const both=S.merge(local,remote);
 assert.equal(both.records.csv.note,"PC\n——\niPhone");
 assert.equal(both.records.csv.star,true);
 assert.equal(both.records.csv.later,true);
 assert.deepEqual(S.merge(both,remote),both);
 remote.records.csv.note="x".repeat(4000);
 assert.throws(()=>S.merge(both,remote),/4.000/);
 assert.equal(local.records.csv.note,"PC");
});

test("A three-way merge takes the edited side, joins two edits once and never erases a text",()=>{
 assert.equal(S.resolve("cũ","mới","cũ"),"theirs");
 assert.equal(S.resolve("mới","cũ","cũ"),"mine");
 assert.equal(S.resolve("a","b","cũ"),"both");
 assert.equal(S.resolve("a","b"),"both");
 assert.equal(S.resolve("cũ",undefined,"cũ"),"mine");
 assert.equal(S.resolve("",undefined),"mine");
 assert.equal(S.resolve(undefined,"mới"),"theirs");
 // The second round of conflicts repeats neither the shared part nor a text that was only continued.
 assert.equal(S.join("a\n——\nb pc","a\n——\nb iPhone"),"a\n——\nb pc\n——\nb iPhone");
 assert.equal(S.join("abc","abc def"),"abc def");
 const state=(note,extra={})=>{const learning=S.restore();if(note)S.visit(learning,"csv").note=note;return {learning,...extra};};
 const old=S.texts(state("gốc")),mine=state("gốc"),theirs=state("gốc, sửa trên iPhone");
 assert.equal(S.merge(mine.learning,theirs.learning,old).records.csv.note,"gốc, sửa trên iPhone");
 assert.equal(S.merge(theirs.learning,mine.learning,old).records.csv.note,"gốc, sửa trên iPhone");
 assert.equal(S.merge(state("gốc, PC").learning,theirs.learning,old).records.csv.note,"gốc, PC\n——\ngốc, sửa trên iPhone");
});
test("The comparison lists each differing text, what a merge does with it and only the words that differ",()=>{
 const review=cmd=>({3:{commit:"abcd1234",cmd,notes:"",peer:"",values:["6",""],checks:[true,false,false],blocked:false,at:""}});
 const side=(note,reason,cmd)=>{const learning=S.restore();if(note)S.visit(learning,"csv").note=note;return S.texts({learning,proof:{25:{reason}},reviews:review(cmd)});};
 const mine=side("a".repeat(2500),"chung","./mvnw test"),theirs=side("b".repeat(2500),"chung","./mvnw verify");
 const rows=S.changes(mine,theirs);
 assert.equal(rows.length,2);
 assert.equal(rows[0].label,S.name("csv")+" · Ghi chú");assert.ok(rows[0].long);
 // Review fields are strict: this device's version stays and the panel says so.
 assert.deepEqual([rows[1].label,rows[1].keep,rows[1].strict],["Nghiệm thu chương 3","mine",true]);
 const [proof]=S.changes(side("","test xanh"),side("","test xanh và log"));
 assert.deepEqual([proof.label,proof.keep],["C7.2 · "+C.tasks[25].name+" · Minh chứng","theirs"]);
 assert.equal(S.changes(mine,mine).length,0);
 assert.equal(JSON.stringify(S.difference("Đọc tệp 😀 rồi đếm","Đọc tệp 😁 rồi đếm")),JSON.stringify([["Đọc tệp ","😀"," rồi đếm"],["Đọc tệp ","😁"," rồi đếm"]]));
 assert.equal(JSON.stringify(S.difference("a a","a a a").map(v=>v.join(""))),JSON.stringify(["a a","a a a"]));
});

test("A remote adapter must surface a stale version instead of replacing another device",async()=>{
 let row=null;
 const adapter=S.transfer({
  get:async()=>row,
  put:async(revision,backup)=>{
   if((row?.revision??null)!==revision)return false;
   row={revision:1,backup};return true;
  }
 });
 const snapshot={version:2,newtab:{done:[24]}};
 await adapter.push(null,snapshot);
 await assert.rejects(adapter.push(null,{version:2,newtab:{done:[]}}),/đã đổi/);
 assert.deepEqual((await adapter.pull()).backup,snapshot);
});

test("A recall returns after 1, 3, 7 and 21 days, moves up only when due and restarts after a miss",()=>{
 let rep,day="2026-12-22";
 const seen=[];
 for(let i=0;i<5;i++){rep=S.grade(rep,true,day);day=S.dueOn(rep);seen.push(rep.step+"@"+day);}
 assert.deepEqual(seen,["1@2026-12-23","2@2026-12-26","3@2027-01-02","4@2027-01-23","4@2027-02-13"]);
 // Answering again before the day comes changes nothing. A miss always counts.
 assert.deepEqual(J(S.grade(rep,true,"2027-01-24")),J(rep));
 assert.deepEqual(J(S.grade(rep,false,"2027-01-24")),{step:0,at:"2027-01-24"});
 assert.equal(S.dueOn({step:0,at:"2027-02-28"}),"2027-03-01");
});
test("Guesses, teaching notes and recalls survive a save. Broken ones are dropped and an older save gains nothing",()=>{
 const at="2026-01-05",good={guess:"đoán",teach:"giảng <b>",rep:{step:2,at}};
 assert.deepEqual(J(S.restore({records:{csv:good}}).records.csv),good);
 for(const rep of [null,7,{},{step:5,at},{step:-1,at},{step:1.5,at},{step:"1",at},{step:1,at:"2026-02-30"},{step:1,at:"9999-01-01"},{step:1,at:20260105}])
  assert.deepEqual(J(S.restore({records:{csv:{guess:"",teach:5,rep}}}).records.csv),{},JSON.stringify(rep));
 const older={records:{csv:{viewed:true,note:"",draft:"x"},"pay-w01-1":{}},prefs:{device:0,intent:0,time:0,energy:0},recent:["csv","pay-w01-1"],focus:"pay-w01-1",essentials:false};
 assert.deepEqual(J(S.restore(older)),older);
});
test("Two devices keep the later recall, never hide a miss and join what both wrote",()=>{
 const side=row=>S.restore({records:{csv:row}}),both=(a,b)=>J(S.merge(side(a),side(b)).records.csv);
 const early={step:3,at:"2026-01-05"},late={step:1,at:"2026-01-08"},miss={step:0,at:"2026-01-08"};
 for(const [a,b,want] of [[early,late,late],[late,early,late],[late,miss,miss],[miss,late,miss],[undefined,early,early],[early,undefined,early]])
  assert.deepEqual(both({rep:a},{rep:b}).rep,want);
 assert.equal(both({guess:"PC"},{guess:"iPhone",teach:"chỉ iPhone"}).guess,"PC\n——\niPhone");
 assert.equal(both({guess:"PC"},{teach:"chỉ iPhone"}).teach,"chỉ iPhone");
 assert.equal(S.changes(S.texts({learning:side({guess:"a"})}),S.texts({learning:side({guess:"b"})}))[0].label,S.name("csv")+" · Dự đoán");
 // A copy written by a version without these fields must be noticed before it replaces this device.
 for(const row of [{guess:"a"},{teach:"a"},{rep:early}])assert.equal(S.stripped(side(row),side({viewed:true})),true);
 assert.equal(S.stripped(side({guess:"a",note:"b"}),side({guess:"c"})),false);
});
test("Every prerequisite is an earlier lesson with a reason, so no branch can wait for itself",()=>{
 for(const [i,t] of C.tasks.entries()){assert.equal(B.at(B.code(t)),t);assert.equal(B.index(t),i);}
 assert.deepEqual([B.regionHook.length,B.hook.length],[6,18]);
 for(const [n,list] of Object.entries(B.needs))for(const [code,why] of list)assert.ok(B.at(code).n<n&&why.length>10,n+" "+code);
 for(const [id,[code,why]] of Object.entries(B.needTask))assert.ok(B.index(B.at(code))<B.index(S.tasks.get(id))&&why,id);
 for(const code of B.setup)assert.ok(B.at(code),code);
 for(const [id,x] of Object.entries(B.special)){
  assert.ok(S.tasks.has(id)&&x.options[x.right]&&x.hints.length===4&&x.steps.length>2,id);
  assert.equal(new Set(x.options).size,x.options.length);
  for(const [title,note,url] of x.deep)assert.ok(title&&note&&/^https:\/\//.test(url));
 }
});
test("The next steps are at most three, explained, ready to start and led by one due recall",()=>{
 let seed=7;const random=()=>(seed=seed*16807%2147483647)/2147483647,day="2026-12-22";
 const empty={learning:S.restore(),done:new Set(),proof:{}};
 assert.deepEqual(B.next(empty,day).map(r=>r.action).join(),"go:pay-w01-1,go:pay-w07-1,go:pay-w10-1");
 for(let round=0;round<200;round++){
  const s={learning:S.restore(),done:new Set(),proof:{}},share=random();
  for(const [i,t] of C.tasks.entries()){
   if(random()<share)s.done.add(i);
   if(random()<.1){S.visit(s.learning,t.id).rep={step:Math.floor(random()*5),at:"2026-12-"+String(1+Math.floor(random()*22)).padStart(2,"0")};if(random()<.5)s.proof[i]={reason:"x"};}
  }
  const rows=B.next(s,day),late=C.tasks.filter(t=>B.due(s,t,day));
  assert.ok(rows.length<=3&&rows.every(r=>r.label&&r.why));
  assert.equal(rows.filter(r=>r.action.startsWith("again:")).length,late.length?1:0);
  if(late.length)assert.ok(rows[0].action.startsWith("again:"));
  const lessons=rows.filter(r=>r.action.startsWith("go:")).map(r=>S.tasks.get(r.action.slice(3)));
  assert.equal(new Set(lessons.map(t=>t.site)).size,lessons.length);
  for(const t of lessons)assert.ok(!B.known(s,t)&&!B.missing(s,t.n).length,t.id);
  if(s.done.size===72)assert.equal(lessons.length,0);
 }
 assert.equal(B.next({...empty,done:new Set(C.tasks.keys())},day).length,0);
});
