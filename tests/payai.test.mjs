import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const context=vm.createContext({});
const read=p=>fs.readFileSync(new URL("../"+p,import.meta.url),"utf8");
for(const file of ["course","questions","world"])vm.runInContext(read("payai/"+file+".js"),context);
const {tasks,weeks,sites,refs,schedule,focus,phaseFor}=vm.runInContext("PayCourse",context);
const W=vm.runInContext("PayWorld",context),Q=vm.runInContext("PayQuestions",context);
const legacy=read("index.html");
test("PayAI covers 18 chapters and links to existing IDs, with 72 unique proof requirements",()=>{
 assert.equal(weeks.length,18);
 assert.equal(tasks.length,72);
 assert.equal(new Set(tasks.map(t=>t.id)).size,72);
 for(const w of weeks){
   assert.equal(w.rows.length,4);
   assert.equal(w.drills.length,2);
   assert.ok(w.english.endsWith("?"));
   for(const [,url] of w.drills)assert.ok(url.startsWith("https://leetcode.com/problems/"));
   assert(w.out&&w.topic&&w.refs.length>=2);
   for(const r of w.refs)assert.match(refs[r][1],/^https:\/\//);
   for(const t of w.rows)assert(t.verify.length>30&&t.build.length>30&&/^pay-w\d\d-[1-4]$/.test(t.id));
 }
 for(const s of sites){
   assert.equal(tasks.filter(t=>t.site===s.i).length,12);
   for(const id of s.legacy)assert(legacy.includes('"'+id+'"'),id);
 }
});
test("PayAI schedules up to two tasks per study day and leaves Tet and days off free",()=>{
 const holidays={};
 for(let d=4;d<=10;d++)holidays["2027-02-"+String(d).padStart(2,0)]=1;
 const dates=Object.values(W.plan("2026-12-20",{},{},{},holidays));
 assert.equal(dates[0],"2026-12-28");assert.equal(dates.at(-1),"2027-03-06");
 assert.equal(new Set(dates).size,36);
 for(const d of dates)assert(!holidays[d]&&d!=="2027-01-01"&&dates.filter(x=>x===d).length<=2);
 const first=tasks[0].id;
 const updated=W.plan("2027-01-04",{[first]:1},{[first]:"2027-01-04"},{"2027-01-05":1},holidays);
 assert.equal(updated[first],"2027-01-04");assert.equal(updated[tasks[1].id],"2027-01-04");
 assert.equal(updated[tasks[2].id],"2027-01-06");
});
test("ten calendar weeks retain the full 270 hours and the original task and review order",()=>{
 const days=schedule.calendar.flatMap(w=>w.days),base=W.plan(schedule.start,{},{},{},{});
 assert.equal(days.length,70);
 assert.equal(days.at(-1).iso,"2027-03-07");
 assert.deepEqual(Array.from(schedule.calendar,w=>w.hours),[30,30,30,30,30,15,15,30,30,30]);
 assert.deepEqual(days.flatMap(d=>d.jobs),tasks);
 const extras=days.flatMap(d=>d.extras.map(e=>({...e,iso:d.iso})));
 const tests=extras.filter(e=>e.kind==="transfer"),drills=extras.filter(e=>e.kind==="drill");
 assert.equal(extras.length,90);
 assert.equal(tests.length,18);assert.equal(drills.length,18);
 for(const [i,w] of weeks.entries()){
   const speaking=extras.filter(e=>e.kind==="english"&&e.n===w.n);
   assert.equal(speaking.length,3);
   assert.equal(new Set(speaking.map(e=>e.iso)).size,3);
   assert.equal(new Set(speaking.map(e=>e.label)).size,3);
   assert.equal(tests[i].n,w.n);assert.equal(drills[i].n,w.n);
   if(i)assert(Date.parse(tests[i].iso)-Date.parse(drills[i-1].iso)>=7*86400000);
   for(const [j,t] of w.rows.entries())assert.equal(t.id,"pay-w"+String(i+1).padStart(2,"0")+"-"+(j+1));
 }
 for(const [i,d] of days.entries()){
   assert.equal(Date.parse(d.iso),Date.parse(schedule.start)+i*86400000);
   assert.equal(d.week,1+Math.floor(i/7));
   assert.equal(d.minutes,180*d.jobs.length+d.extras.reduce((n,e)=>n+(e.kind==="english"?30:45),0));
   assert(d.minutes<=435);
   if(d.jobs.length){
     assert.ok(["T2","T4","T5","T7"].includes(d.weekday));
     assert.equal(d.jobs.length,2);
   }else if(d.minutes){
     assert.equal(d.minutes,75);
     assert.ok(["T3","T6"].includes(d.weekday)||d.iso==="2027-01-03");
     assert.equal(d.extras.filter(e=>e.kind==="english").length,1);
     assert.equal(d.extras.length,2);
   }
   if(d.iso==="2027-01-01"||d.iso>="2027-02-04"&&d.iso<="2027-02-10")assert.equal(d.minutes,0);
   for(const t of d.jobs){
     assert.equal(base[t.id],d.iso);assert.equal(schedule.byId[t.id],d);
   }
 }
 assert.deepEqual(Array.from(weeks.filter(w=>w.gate),w=>schedule.byId[w.rows[3].id].week),[2,3,5,7,9,10]);
});
test("rolling schedule preserves past dates and fills only unused sessions on a double day",()=>{
 const [a,b,c,d]=tasks.map(t=>t.id);
 const done=Object.freeze({[a]:1,[b]:1}),at=Object.freeze({[a]:"2026-10-20",[b]:"2026-12-28"});
 const dates=W.plan("2026-12-28",done,at,{"2026-12-30":1},{});
 assert.equal(dates[a],at[a]);assert.equal(dates[b],at[b]);
 assert.equal(dates[c],"2026-12-28");assert.equal(dates[d],"2026-12-31");
 assert.equal(Object.keys(dates).length,72);
});
test("core budget is 50/30/10/10 every week and all 24 labs precede ML",()=>{
 const questions=new Set();
 for(const w of schedule.calendar.slice(0,3)){
   const hours={backend:0,systems:0,dsa:0,english:0};
   for(const d of w.days){
     for(const t of d.jobs){
       const {backend,systems,question}=t.core;
       assert.equal(phaseFor(t.n).id,"core");
       assert.equal(backend+systems,180);
       assert.ok(question.endsWith("?"));
       questions.add(question);
       hours.backend+=backend/60;hours.systems+=systems/60;
       assert.doesNotMatch([t.name,t.verify,t.build,...weeks[t.n-1].refs].join(" "),/CS50|Python|torch|xgb|karpathy|cs336/i);
     }
     for(const e of d.extras)hours[e.kind==="english"?"english":"dsa"]+=e.minutes/60;
   }
   assert.deepEqual(hours,{backend:15,systems:9,dsa:3,english:3});
 }
 assert.equal(questions.size,24);
 for(const [i,r] of [[7,"cs50p"],[8,"cs50ai"],[9,"karpathy"],[14,"cs336"]])
   assert.ok(weeks[i-1].refs.includes(r));
 assert.match(tasks[18].build,/80\.000 VND/);
 assert.match(tasks[19].verify,/p99/);
 assert.match(tasks[23].verify,/C5\.4/);
});
test("progress, not the calendar, determines the phase even with non-contiguous saves",()=>{
 const done=new Set(tasks.slice(0,32).map(t=>t.id));
 const has=t=>done.has(t.id);
 assert.equal(focus(has).phase.id,"systems");
 done.delete(tasks[31].id);
 assert.equal(focus(has).phase.id,"ml");
 done.delete(tasks[19].id);
 const {phase,next,completed,total}=focus(has);
 assert.equal(phase.id,"core");assert.equal(next.id,"pay-w05-4");
 assert.equal(completed,23);assert.equal(total,24);
 const html=W.scheduleHTML("2027-01-26",has,()=>"");
 assert.match(html,/Payment Core · 23\/24/);
 assert.match(html,/<details class="week" data-week="3" open><summary>Tuần 3/);
 const light=schedule.lightDay("2027-01-26",next);
 assert.equal(light.extras.find(e=>e.kind==="english").n,5);
 assert.match(W.lightLinks("2027-01-26",next),/english-5-2/);
 assert.equal(schedule.lightDay("2027-02-05",next),null);
 assert.equal(schedule.lightDay("2027-01-25",next),null);
 assert.equal(focus(()=>true).next,null);
 assert.equal(focus(()=>true).phase,null);
});
test("delayed projects only roll into non-school days even beyond the ten-week plan",()=>{
 const dates=W.plan("2027-03-09",{},{},{"2027-03-10":1},{});
 assert.equal(dates[tasks[0].id],"2027-03-11");
 for(const date of Object.values(dates))assert.ok([1,3,4,6].includes(new Date(date).getUTCDay()));
});
test("daily guide, original content, links and MiniPay crosswalk agree with the course",()=>{
 const guide=read("reports/payai-roadmap.md"),audit=read("docs/minipay-payai.md");
 const lines=guide.split("\n").filter(s=>/^\| (?:T[2-7]|CN) \d\d\//.test(s));
 assert.equal(lines.length,70);
 for(const [i,d] of schedule.calendar.flatMap(w=>w.days).entries()){
   const row=lines[i];
   assert(row.startsWith("| "+d.weekday+" "+d.date+" |"));
   for(const t of d.jobs)assert(row.includes(t.name+"](#"+t.id+")"));
   for(const e of d.extras)assert(row.includes(e.label+" · C"+e.n+"](#c"+e.n+")"));
 }
 for(const w of weeks){
   for(const text of [w.out,w.english,w.transfer,...w.drills.map(a=>a[1]),...w.refs.map(k=>refs[k][1])])assert(guide.includes(text),text);
 }
 for(const t of tasks){
   assert.equal(guide.split('<a id="'+t.id+'">').length,2);
   assert(guide.includes("**"+schedule.byId[t.id].date+" · "+t.name+"**"));
 }
 for(const [,id] of (guide+"\n"+audit+"\n"+read("reports/payai-ledger.md")).matchAll(/\]\((?:\.\.\/reports\/)?(?:payai-roadmap\.md)?#([\w-]+)\)/g)){
   assert(guide.includes('<a id="'+id+'">'),id);
 }
 assert.equal((audit.match(/^## Nhóm /gm)||[]).length,15);
 assert.equal((audit.match(/^\| (?:\d+|B) · Anh /gm)||[]).length,44);
 assert.equal((audit.match(/^\| (?:\d+|B) · Mock /gm)||[]).length,9);
});
test("PayAI map finds a safe walk to each school, respects walls and rivers",()=>{
 for(const [x,y] of [[20,56],[24,44],[50,36],...W.houses.map(h=>[h[4],h[5]+1])]){
   for(const [,,,,tx,ty] of W.houses){
     let prev=[x,y];
     const steps=W.route(x,y,tx,ty+1);
     assert(steps,[x,y,tx,ty+1].join(","));
     for(const [a,b] of steps){
       assert(W.can(a,b));assert.equal(Math.abs(prev[0]-a)+Math.abs(prev[1]-b),1);
       if(!W.grass(...prev))assert(!W.grass(a,b));
       prev=[a,b];
     }
     assert.equal(prev[0],tx);assert.equal(prev[1],ty+1);
     assert(!W.can(tx,ty));
   }
 }
 assert(!W.can(36,30));assert(W.can(36,27));assert(W.grass(19,56));assert(!W.can(-1,1));
 assert.equal(W.width,108);assert.equal(W.height,76);
 assert.notEqual(W.camera(16,59)[0],W.camera(17,59)[0]);
 assert.equal(W.camera(0,0)[0],0);
 assert.equal(W.camera(108,76)[1],76*16-160);
});
test("All open tiles, pickups, signs, people and regional encounters are reachable from home",()=>{
 const [,,,,x,y]=W.houses[6],todo=[[x,y+1]],offsets=[[1,0],[0,1],[-1,0],[0,-1]];
 const key=(x,y)=>x+","+y,visited=new Set([key(x,y+1)]);
 const grassAreas=new Set();
 for(const [x,y] of todo){
   if(W.grass(x,y))grassAreas.add(W.area(x,y));
   for(const [dx,dy] of offsets){
     const a=x+dx,b=y+dy,id=key(a,b);
     if(W.can(a,b)&&!visited.has(id)){visited.add(id);todo.push([a,b]);}
   }
 }
 for(let y=0;y<W.height;y++)for(let x=0;x<W.width;x++)assert.equal(W.can(x,y),visited.has(key(x,y)),key(x,y));
 for(const [x,y] of W.pickups)assert(visited.has(key(x,y)));
 for(const [x,y] of [...W.people,...W.signposts])assert(offsets.some(([dx,dy])=>visited.has(key(x+dx,y+dy))),key(x,y));
 const interactives=[...W.people,...W.signposts,...W.pickups];
 assert.equal(new Set(interactives.map(([x,y])=>key(x,y))).size,interactives.length);
 for(const s of sites)assert(grassAreas.has(s.i));
});
test("PayAI battle pool covers every week with 54 distinct prompts and 4 choices",()=>{
 assert.equal(new Set(Q.map(q=>q.q)).size,54);
 assert.equal(new Set(Q.map(q=>q.id)).size,54);
 for(const w of weeks)assert.equal(Q.filter(q=>q.week===w.n&&q.site===w.site).length,3);
 for(const q of Q){
   assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));assert(q.why&&q.q);
 }
 assert(W.wild.flat().every(n=>W.species[n]));
});

test("Each classroom door connects to its mentor, and grass encounters can be deferred",()=>{
 assert.equal(W.rooms.length,6);
 for(const [,,,,,top,door,mx,my,,rows] of W.rooms){
   const stack=[[door,rows.length-1]],reachable=new Set();
   while(stack.length){
     const [x,y]=stack.pop(),id=x+32*y;
     if(rows[y]?.[x]!=="."||reachable.has(id))continue;
     reachable.add(id);
     stack.push([x-1,y],[x+1,y],[x,y-1],[x,y+1]);
   }
   assert(reachable.has(mx+32*(my-top)));
 }
 assert.equal(W.encounter(.5,1),false);
 assert.equal(W.encounter(.1,1),true);
 assert.equal(W.encounter(.99,6),true);
});

test("Browser logistic training lowers loss and compares equal daily alert budgets",()=>{
 const result=vm.runInContext("PayCourse.coach(80,20)",context);
 assert(result.losses[80]<result.losses[0]);
 assert(result.hits<=40&&result.hits>0&&result.hits<=result.positives);
 assert(result.rule<=40&&result.rule<=result.positives);
 const other=vm.runInContext("PayCourse.coach(80,5)",context);
 assert.deepEqual(other.weights,result.weights);
 assert(other.hits<=10&&other.hits<=result.hits);
});

test("Starter and wild forms have a valid sprite at all evolution thresholds",()=>{
 for(const [n,a,b,last] of [[1,2,3,32],[4,5,6,36],[7,8,9,36]]){
   assert.equal(W.form(n,15),n);assert.equal(W.form(n,16),a);assert.equal(W.form(n,last-1),a);assert.equal(W.form(n,last),b);
 }
 for(const [n,line] of Object.entries(W.lineages))for(const [min,id] of line){
   assert(W.species[id]);assert(W.species[n]);assert.equal(W.form(+n,min),id);
 }
});

test("The complete 151-species roster can be found or evolved, respecting badge unlocks",()=>{
 assert.equal(Object.keys(W.species).length,151);
 assert.equal(new Set(Object.values(W.species)).size,151);
 for(let i=1;i<=151;i++){
   const region=W.sourceRegion(i);
   assert.ok(region>=0&&region<6,W.species[i]);
   assert.ok(W.accessible(region,6).some(n=>n===i||W.lineages[n]?.some(([,e])=>e===i)),W.species[i]);
 }
 assert(!W.accessible(5,5).includes(151));assert(W.accessible(5,6).includes(151));
 for(let i=0;i<6;i++)assert.ok(W.accessible(i,0).length);
});
