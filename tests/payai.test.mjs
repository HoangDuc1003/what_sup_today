import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read=p=>fs.readFileSync(new URL("../"+p,import.meta.url),"utf8").replaceAll("\r\n","\n");
const load=(...files)=>vm.runInNewContext(files.map(f=>read("payai/"+f+".js")).join("\n")+";({C:PayCourse,N:PayNotes,S:PayStudy,labFor,P:typeof PayPlan==='undefined'?[]:PayPlan})");
const {C,N,S,labFor}=load("course","learn/notes","learn/lab","study");
const {tasks,weeks,sites,refs,schedule}=C,days=schedule.calendar.flatMap(w=>w.days);

test("PayAI covers 18 chapters and links to existing IDs, with 72 unique proof requirements",()=>{
 const legacy=read("tests/fixtures/classic.html");
 assert.equal(weeks.length,18);
 assert.equal(new Set(tasks.map(t=>t.id)).size,72);
 for(const w of weeks){
  assert.equal(w.rows.length,4);
  assert.ok(w.out&&w.topic&&w.refs.length>=2);
  for(const r of w.refs)assert.match(refs[r][1],/^https:\/\//);
  for(const t of w.rows)assert.ok(t.verify.length>30&&t.build.length>30);
 }
 for(const [i,t] of tasks.entries()){
  // A save knows a lesson by its position, its ID or its code.
  assert.equal(t.id,"pay-w"+String(t.n).padStart(2,"0")+"-"+(t.i+1));
  assert.equal(S.index(t),i);assert.equal(S.at(S.code(t)),t);assert.equal(S.tasks.get(t.id),t);
 }
 for(const s of sites)for(const id of s.legacy)assert.ok(legacy.includes('"'+id+'"'),id);
});
test("Every lesson has steps, expected results, a question to recall and commands to run",()=>{
 assert.equal(Object.keys(N).length,72);
 for(const t of tasks){
  const a=N[t.id];
  for(const k of ["ask","why","tip","quiz","answer","pic","code"])assert.ok(a[k].trim(),t.id+" "+k);
  assert.ok(a.steps.length>=3&&a.steps.length<9&&a.rows.length>=3&&a.rows.every(r=>r.length===a.rows[0].length),t.id);
  const lab=labFor(t);
  assert.ok(lab.length&&lab.every(l=>l.title&&l.note&&l.code),t.id);
 }
});
test("The twelve model lessons follow the first 72, so no saved position moves",()=>{
 const {C:all,N:notes,S:study}=load("course","learn/notes","learn/lab","model","study");
 assert.equal(all.tasks.slice(0,72).map(t=>t.id).join(),tasks.map(t=>t.id).join());
 assert.equal(all.tasks.slice(72).map(study.code).join(),"G1.1,G1.2,G1.3,G1.4,G2.1,G2.2,G2.3,G2.4,G3.1,G3.2,G3.3,G3.4");
 for(const [i,t] of all.tasks.entries()){assert.equal(study.index(t),i);assert.equal(study.at(study.code(t)),t);}
 for(const t of all.tasks.slice(72)){
  const a=notes[t.id];
  for(const k of ["why","tip","quiz","answer","pic","code"])assert.ok(a[k].trim(),t.id+" "+k);
  assert.ok(t.build&&t.verify&&a.steps.length>=3&&a.steps.length<9&&a.rows.length>=3&&a.rows.every(r=>r.length===a.rows[0].length),t.id);
  assert.ok(a.lab.length&&a.lab.every(l=>l.title&&l.note&&l.code),t.id);
  // Backticks come in pairs, and no lesson asks for a token or a password.
  for(const s of [t.build,t.verify,a.why,a.tip,a.quiz,a.answer,...a.steps,...a.rows.flat()])assert.equal(s.split("`").length%2,1,t.id+" "+s);
  assert.doesNotMatch(JSON.stringify(a),/HF_TOKEN|NGC_API_KEY|password: [^$]/i);
  for(const k of all.weeks[t.n-1].refs)assert.match(all.refs[k][1],/^https:\/\//,k);
 }
});
test("The plan runs forward in time, never on 1 January or Tet, and holds each lesson once",()=>{
 const {P,S}=load("course","learn/notes","learn/lab","model","plan","study");
 assert.equal(new Set(P.map(r=>r[0])).size,P.length);
 assert.deepEqual([P.filter(r=>r[0][0]==="C").length,P.filter(r=>r[0][0]==="G").length],[29,12]);
 let last="";
 for(const [code,day,what,why,done] of P){
  assert.ok(S.at(code),code);
  assert.ok(new Date(day).toISOString().startsWith(day)&&day>=last,code);last=day;
  assert.ok(day!=="2027-01-01"&&!(day>="2027-02-04"&&day<="2027-02-10"),code);
  // Two short sentences lead a lesson. Longer text belongs under a fold.
  for(const s of [what,why,done])assert.ok(s.endsWith(".")&&s.length<=110,code+" "+s.length);
 }
 // On each track, lessons of a chapter keep their order. Python comes before the first Python test.
 for(const track of "CG"){
  const codes=P.map(r=>r[0]).filter(c=>c[0]===track);
  for(const c of codes)for(const d of codes)if(c.split(".")[0]===d.split(".")[0]&&c<d)assert.ok(codes.indexOf(c)<codes.indexOf(d),c+" "+d);
 }
 const place=c=>P.findIndex(r=>r[0]===c);
 assert.ok(place("C7.1")<place("G2.1")&&place("G1.3")<P.findIndex(r=>r[1]>"2027-01-22"));
});
test("The first ten-week calendar still holds 270 hours in the original order",()=>{
 assert.equal(days.length,70);assert.equal(days.at(-1).iso,"2027-03-07");
 assert.equal(schedule.calendar.map(w=>w.hours).join(),"30,30,30,30,30,15,15,30,30,30");
 assert.equal(days.flatMap(d=>d.jobs).map(t=>t.id).join(),tasks.map(t=>t.id).join());
 assert.equal(days.flatMap(d=>d.extras).length,90);
 for(const d of days){
  assert.ok(d.minutes<=435);
  if(d.iso==="2027-01-01"||d.iso>="2027-02-04"&&d.iso<="2027-02-10")assert.equal(d.minutes,0);
 }
});
test("The six core chapters split 450 minutes of building and 270 of systems work",()=>{
 const questions=new Set();
 for(const w of weeks.slice(0,6)){
  assert.equal(w.rows.reduce((n,t)=>n+t.core.backend,0),450);
  assert.equal(w.rows.reduce((n,t)=>n+t.core.systems,0),270);
  for(const t of w.rows){
   assert.ok(t.core.question.endsWith("?"));questions.add(t.core.question);
   assert.doesNotMatch([t.name,t.verify,t.build,...w.refs].join(" "),/CS50|Python|torch|xgb|karpathy|cs336/i);
  }
 }
 assert.equal(questions.size,24);
 assert.match(tasks[18].build,/80\.000 VND/);assert.match(tasks[19].verify,/p99/);assert.match(tasks[23].verify,/C5\.4/);
});
test("The roadmap report, its links and the MiniPay crosswalk agree with the course",()=>{
 const guide=read("reports/payai-roadmap.md"),audit=read("docs/minipay-payai.md");
 const lines=guide.split("\n").filter(s=>/^\| (?:T[2-7]|CN) \d\d\//.test(s));
 assert.equal(lines.length,70);
 for(const [i,d] of days.entries()){
  assert.ok(lines[i].startsWith("| "+d.weekday+" "+d.date+" |"));
  for(const t of d.jobs)assert.ok(lines[i].includes(t.name+"](#"+t.id+")"));
  for(const e of d.extras)assert.ok(lines[i].includes(e.label+" · C"+e.n+"](#c"+e.n+")"));
 }
 for(const w of weeks)for(const text of [w.out,...w.refs.map(k=>refs[k][1])])assert.ok(guide.includes(text),text);
 for(const t of tasks){
  assert.equal(guide.split('<a id="'+t.id+'">').length,2);
  assert.ok(guide.includes("**"+schedule.byId[t.id].date+" · "+t.name+"**")&&guide.includes(t.verify),t.id);
  assert.ok(guide.includes("(https://what-sup-today.vercel.app/payai/play.html#"+t.id+")"),t.id);
 }
 for(const [,id] of (guide+"\n"+audit+"\n"+read("reports/payai-ledger.md")).matchAll(/\]\((?:\.\.\/reports\/)?(?:payai-roadmap\.md)?#([\w-]+)\)/g))
  assert.ok(guide.includes('<a id="'+id+'">'),id);
 assert.equal((audit.match(/^## Nhóm /gm)||[]).length,15);
 assert.equal((audit.match(/^\| (?:\d+|B) · Anh /gm)||[]).length,44);
 assert.equal((audit.match(/^\| (?:\d+|B) · Mock /gm)||[]).length,9);
});
test("The 80/20 review accounts for each of the 80 unassigned legacy IDs once",()=>{
 const rows=f=>read("docs/"+f+".md").split("\n").filter(l=>l.startsWith("| `"));
 const keys=items=>items.map(l=>l.split("|")[1].trim()).sort();
 const prev=rows("minipay-payai").filter(l=>l.includes("| — |")),review=rows("payai-80-20");
 assert.equal(new Set(keys(prev)).size,80);assert.deepEqual(keys(prev),keys(review));
 assert.equal(review.filter(l=>/^[A-G]$/.test(l.split("|")[3].trim())).length,10);
});
test("Seven approved checks fit inside existing sessions and have worked examples",()=>{
 const checked=tasks.filter(t=>t.check),report=read("docs/payai-80-20.md");
 assert.equal(checked.map(t=>t.check.key).join(""),"ABCDEFG");
 assert.equal(checked.reduce((sum,t)=>sum+t.check.minutes,0),120);
 for(const t of checked){
  const {key,minutes,goal}=t.check,lab=labFor(t)[0];
  assert.ok(report.includes("| "+schedule.byId[t.id].week+" · ["+S.code(t)+"](../reports/payai-roadmap.md#"+t.id+") | "+minutes+" | "+key+" ·"));
  assert.ok(t.verify.includes(goal)&&lab.title.startsWith("Tự kiểm "+key+" · "+minutes+" phút")&&lab.code.length>120);
 }
});
