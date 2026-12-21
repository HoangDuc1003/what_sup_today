import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import os from "node:os";
import path from "node:path";
import art from "../tools/learn-art.cjs";
import bundle from "../tools/build-extension.cjs";
import ledger from "../tools/check-payai-ledger.cjs";

const read=f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8").replaceAll("\r\n","\n");
const source=["course","learn/notes","learn/practice","learn/cpp","learn/java","learn/lab","world"].map(f=>read("payai/"+f+".js")).join("\n");
const {PayCourse:C,PayNotes,PayPractice,PayCpp,PayJava,PayChecks,labFor,PayWorld}=vm.runInNewContext(source+";({PayCourse,PayNotes,PayPractice,PayCpp,PayJava,PayChecks,labFor,PayWorld})");
const extras=C.schedule.calendar.flatMap(w=>w.days.flatMap(d=>d.extras));
const ids=[...C.tasks,...extras].map(t=>t.id);
test("Study guide maps all 72 tasks and 90 practice sessions to the roadmap",()=>{
 assert.equal(ids.length,162);
 assert.equal(new Set(ids).size,162);
 assert.equal(Object.keys(PayNotes).length,72);
 assert.equal(PayPractice.length,18);
 assert.equal(PayJava.length,18);
 assert.equal(PayCpp.length,18);
 for(const ref of PayCpp){
   assert.ok(ref.code.includes("int main()")&&ref.result);
 }
 assert.equal(PayChecks.length,18);
 const guide=read("reports/payai-roadmap.md");
 const links=[...guide.matchAll(/\(\.\.\/payai\/learn\/index.html#([\w-]+)\)/g)].map(m=>m[1]);
 assert.deepEqual(links.sort(),ids.slice().sort());
 for(const d of C.schedule.calendar.flatMap(w=>w.days)){
   const row=guide.split("\n").find(line=>line.startsWith("| "+d.weekday+" "+d.date+" |"));
   for(const e of d.extras)assert.ok(row.includes(e.label+" · C"+e.n+"](#c"+e.n+") · [Học qua hình](../payai/learn/index.html#"+e.id+")"));
 }
 for(const t of C.tasks){
   const line=guide.split("\n").find(l=>l.startsWith("- [ ]")&&l.includes(t.id));
   assert.ok(line.includes("learn/index.html#"+t.id+")"),t.id);
 }
 const extraLinks=PayWorld.scheduleHTML("",()=>false,()=>"");
 for(const e of extras){
   assert.ok(extraLinks.includes("index.html#"+e.id+'"'));
   assert.ok(Object.values(PayPractice[e.n-1]).every(v=>v.trim()));
 }
 for(const t of C.tasks){
   const a=PayNotes[t.id];
   assert.ok(PayWorld.studyCard(t).includes("art/"+t.id+".svg"));
   for(const k of ["ask","why","tip","quiz","answer","pic","code"])assert.ok(a[k].trim(),t.id+" "+k);
   assert.ok(a.steps.length>=3&&a.rows.length>=3&&a.rows.every(r=>r.length===a.rows[0].length),t.id);
   const lab=labFor(t);
   assert.ok(lab.length&&lab.every(l=>l.title&&l.note&&l.code),t.id);
 }
 const fixture=labFor({n:6,i:3}).find(l=>l.title.includes("week6.json"));
 assert.deepEqual(ledger.audit(JSON.parse(fixture.code)),[]);
});
test("All diagrams match the generator and extension, including fonts and scripts",t=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),"study-check-"));
 t.after(()=>fs.rmSync(temp,{force:true,recursive:true}));
 const images=art.build(path.join(temp,"art"));
 const out=path.join(temp,"extension");
 bundle.build(out,undefined,null);
 const get=f=>fs.readFileSync(path.join(out,"learn",f),"utf8");
 assert.equal(new Set([...images.values()].map(s=>s.replace(/<title.*title>/g,""))).size,162);
 for(const id of ids){
   const file="art/"+id+".svg",svg=images.get(id);
   assert.equal(read("payai/learn/"+file),svg);
   assert.equal(get(file),svg);
   assert.ok(svg.includes("<text")&&!/NaN|undefined|<script|<image|<foreignObject/i.test(svg));
 }
 for(const m of get("index.html").matchAll(/(?:src|href)="([^"]+)"/g)){
   if(m[1].endsWith(".png"))assert.deepEqual(fs.readFileSync(path.join(out,"learn",m[1])),fs.readFileSync(new URL("../payai/learn/"+m[1],import.meta.url)));
   else assert.equal(get(m[1]),read("payai/learn/"+m[1]));
 }
 for(const m of get("book.css").matchAll(/url\(([^)]+)\)/g))assert.ok(fs.statSync(path.join(out,"learn",m[1])).size>0);
});
test("PayAI review accounts for each of the 80 unassigned legacy IDs once",()=>{
 const rows=f=>read("docs/"+f+".md").split("\n").filter(l=>l.startsWith("| `"));
 const prev=rows("minipay-payai").filter(l=>l.includes("| — |"));
 const review=rows("payai-80-20");
 const keys=items=>items.map(l=>l.split("|")[1].trim()).sort();
 assert.equal(new Set(keys(prev)).size,80);
 assert.deepEqual(keys(prev),keys(review));
 assert.equal(review.filter(l=>/^[A-G]$/.test(l.split("|")[3].trim())).length,10);
 const sessions=[...read("docs/payai-80-20.md").matchAll(/^\| \d+ · .*?\| (\d+) \| [A-G] ·/gm)];
 assert.equal(sessions.length,7);
 assert.equal(sessions.reduce((n,m)=>n+Number(m[1]),0),120);
});

test("Seven approved checks fit inside existing sessions and have worked examples",()=>{
 const tasks=C.tasks.filter(t=>t.check);
 const report=read("docs/payai-80-20.md");
 const guide=read("reports/payai-roadmap.md");
 assert.deepEqual(Array.from(tasks,t=>t.check.key),Array.from("ABCDEFG"));
 assert.equal(tasks.reduce((sum,t)=>sum+t.check.minutes,0),120);
 assert.equal(C.schedule.calendar.reduce((sum,w)=>sum+w.hours,0),270);
 for(const t of tasks){
   const {key,minutes,goal}=t.check;
   const w=C.schedule.byId[t.id].week;
   assert.ok(report.includes("| "+w+" · [C"+t.n+"."+(1+t.i)+"](../reports/payai-roadmap.md#"+t.id+") | "+minutes+" | "+key+" ·"));
   assert.ok(minutes>0&&minutes<90&&t.verify.includes(goal)&&guide.includes(t.verify));
   const lab=labFor(t)[0];
   assert.ok(lab.title.startsWith("Tự kiểm "+key+" · "+minutes+" phút"));
   assert.ok(lab.note.length>80&&lab.code.length>120);
 }
});
