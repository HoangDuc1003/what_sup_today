import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read=f=>fs.readFileSync(new URL("../payai/"+f+".js",import.meta.url),"utf8");
const J=v=>JSON.parse(JSON.stringify(v));
// One browser with its own storage, clock and quota. No lock manager, so an edit runs at once.
function browser({save,planner,clock=Date.parse("2026-12-25T10:00:00+07:00"),quota=5e6}={}){
 const disk=new Map(),env={clock,quota,messages:[]};
 const localStorage={getItem:k=>disk.get(k)??null,removeItem:k=>disk.delete(k),setItem(k,v){
  let used=v.length;for(const [key,text] of disk)if(key!==k)used+=text.length;
  if(used>env.quota)throw Error("QuotaExceededError");disk.set(k,v);
 }};
 if(save!==undefined)disk.set("payai-newtab-v1",typeof save==="string"?save:JSON.stringify(save));
 if(planner)disk.set("hoang-backend-tracker-v2",JSON.stringify(planner));
 class Clock extends Date{constructor(...a){super(...(a.length?a:[env.clock]));}static now(){return env.clock;}}
 const quiet={addEventListener(){}};
 const app=vm.runInNewContext(["course","learn/notes","model","study","plan","todo","store","sync"].map(read).join("\n")+";({Store,PaySync,PayStudy})",
  {localStorage,Date:Clock,URL,navigator:{},document:quiet,addEventListener(){},setInterval(){}});
 app.Store.start({tell:m=>env.messages.push(m),changed(){}});
 return Object.assign(env,app,{disk,saved:()=>JSON.parse(disk.get("payai-newtab-v1"))});
}
const {PayStudy:S,PaySync}=browser();

// Saved by version 1.6.0 on the website, shortened.
const old={days:["2026-12-21"],forge:{form:2,built:[1]},buddy:{form:0},paid:[0,1],completedAt:{0:"2026-12-20",1:"2026-12-22"},
 proof:{0:{reason:"mvnw test xanh",at:"2026-12-20",trainer:939}},reviews:{3:{commit:"abcd1234",cmd:"./mvnw verify",notes:"",peer:"",values:["6",""],checks:[true,false,false],blocked:false,at:""}},
 recall:{1:{mask:3,at:"2026-12-22"}},audit:{},learning:{records:{csv:{viewed:true,note:"DictReader"},"pay-w01-1":{rep:{step:1,at:"2026-12-20"},guess:"200"}},
 prefs:{device:0,intent:0,time:0,energy:0},recent:["csv"],focus:"",essentials:false},coins:240,xp:300,lead:939,hp:3,max:3,bag:{potion:2},owned:[4,939],exp:{4:0,939:200},done:[0,1],taken:["0-1"],claim:[1],sound:false,intro:true};

test("An old save opens whole, and an edit changes nothing but what was edited",async()=>{
 const b=browser({save:old});
 assert.deepEqual(J(b.Store.state),old);
 await b.Store.edit(s=>{s.done.push(2);(s.learning.records["pay-w01-3"]??={}).steps=[0,2];});
 const want=J(old);want.done.push(2);want.learning.records["pay-w01-3"]={steps:[0,2]};
 assert.deepEqual(b.saved(),want);
});
test("Broken fields are dropped on the way in, unknown ones are carried along",()=>{
 const at="2026-01-05",rows={"pay-w01-1":{note:"x".repeat(5000),draft:7,steps:[0,"1",12,2],star:true},constructor:{note:"a"},"KHÔNG":{note:"a"}};
 for(const [i,rep] of [null,7,{},{step:5,at},{step:-1,at},{step:1.5,at},{step:"1",at},{step:1,at:"2026-02-30"},{step:1,at:"9999-01-01"},{step:1,at:20260105}].entries())rows["bad-"+i]={rep};
 const s=browser({save:{done:[0,0,84,-1,"3",5.5],proof:{0:{reason:" "},1:{reason:"y".repeat(5000),at:"hôm qua"},99:{reason:"a"}},completedAt:{0:"2026-13-01",1:"2026-12-22"},days:["2026-12-24","2026-12-24","2027-05-01","x"],learning:{records:rows},mới:{a:1}}}).Store.state;
 assert.deepEqual(J([s.done,s.completedAt,s.days,s["mới"]]),[[0],{1:"2026-12-22"},["2026-12-24"],{a:1}]);
 assert.deepEqual(Object.keys(s.proof),["1"]);assert.deepEqual([s.proof[1].reason.length,s.proof[1].at],[4000,""]);
 const {note,...first}=J(s.learning.records["pay-w01-1"]);
 assert.equal(note.length,4000);assert.deepEqual(first,{steps:[0,2],star:true});
 assert.equal(Object.keys(s.learning.records).length,11);
 for(const [id,r] of Object.entries(s.learning.records))if(id.startsWith("bad-"))assert.deepEqual(J(r),{},id);
});
test("An unreadable save is never written over by a click, only by a copy the learner chose",async()=>{
 const text='{"done":[0,1],"proof":',b=browser({save:text});
 assert.equal(b.Store.broken,true);
 await assert.rejects(b.Store.edit(s=>{s.done.push(5);}),/broken/);
 assert.equal(b.disk.get("payai-newtab-v1"),text);assert.equal(b.Store.pack(),text);
 await b.Store.edit(()=>b.Store.checked(old),b.Store.raw);
 assert.equal(b.Store.broken,false);assert.deepEqual(b.saved().done,[0,1]);
});
test("Another tab's change is kept, and a decision made on a stale copy is refused",async()=>{
 const b=browser({save:old}),seen=b.Store.raw,other={...old,done:[0,1,9]};
 b.disk.set("payai-newtab-v1",JSON.stringify(other));
 await assert.rejects(b.Store.edit(()=>({done:[]}),seen),/conflict/);
 await b.Store.edit(s=>{s.done.push(2);});
 assert.deepEqual(b.saved().done,[0,1,9,2]);
});
test("The planner's finished lessons are read once, on a browser with no save",async()=>{
 const planner={done:{"pay-w01-1":1,"w01-oop":1},at:{"pay-w01-1":"2026-12-19"},proof:{"pay-w01-1":{reason:"xanh",url:"https://example.org/pr/1"}}};
 const b=browser({planner});
 assert.deepEqual(J([b.Store.state.done,b.Store.state.proof,b.Store.state.completedAt]),[[0],{0:{reason:"xanh\nhttps://example.org/pr/1",at:"2026-12-19"}},{0:"2026-12-19"}]);
 assert.equal(b.disk.has("payai-newtab-v1"),false);
 assert.deepEqual(J(browser({planner,save:old}).Store.state.done),[0,1]);
 // The same data inside an older backup file. A full backup comes back as it was.
 const {next,whole}=b.Store.unpack(JSON.stringify({version:2,data:planner}));
 assert.deepEqual([J(next.done),whole],[[0],false]);
 const full=browser({save:old}).Store;
 assert.deepEqual(J(b.Store.unpack(full.pack())),{next:old,whole:true});
 for(const text of ["{}","null",'{"version":1,"newtab":{"done":[]}}','{"version":2,"newtab":{}}','{"version":2}'])assert.throws(()=>b.Store.unpack(text));
});
test("Older copies are capped, never duplicated, and give way to the main save",async()=>{
 const b=browser(),raw=(n,size=0)=>JSON.stringify({done:[n],learning:{records:{}},pad:"x".repeat(size)});
 const kept=()=>[...b.Store.versions()].map(v=>v.state.done[0]),note=text=>b.Store.edit(s=>{(s.learning.records.csv??={}).note=text;});
 for(let n=0;n<12;n++)assert.ok(b.Store.keep("QA",raw(n)));
 assert.deepEqual(kept(),[11,10,9,8,7,6,5,4,3,2]);
 assert.ok(b.Store.keep("QA",raw(5)));assert.equal(kept().length,10);
 assert.equal(new Set([...b.Store.versions()].map(v=>v.at)).size,10);
 for(let n=20;n<24;n++)assert.ok(b.Store.keep("QA",raw(n,300000)));
 assert.deepEqual(kept(),[23,22,21]);assert.ok(b.disk.get("payai-history-v1").length<=1e6);
 // One copy above the cap is refused and the earlier copies stay.
 assert.equal(b.Store.keep("QA",raw(30,1e6)),false);assert.deepEqual(kept(),[23,22,21]);
 assert.equal(b.Store.keep("QA","not JSON"),false);
 // The first change of a day keeps how the last day ended, once.
 b.disk.clear();await note("ngày đầu");await note("cuối ngày đầu");assert.equal(b.Store.versions().length,0);
 b.clock+=864e5;await note("hôm sau");await note("hôm sau, thêm");
 assert.deepEqual([...b.Store.versions()].map(v=>v.state.learning.records.csv.note),["cuối ngày đầu"]);
 // A full disk drops the older copies, never the save itself. With nothing left to drop, the text stays in the tab.
 b.Store.keep("QA",raw(1,200000));b.quota=b.disk.get("payai-history-v1").length+300;
 await note("ghi chú dài "+"y".repeat(400));
 assert.equal(b.Store.versions().length,0);assert.match(b.disk.get("payai-newtab-v1"),/ghi chú dài/);assert.match(b.messages.at(-1),/hết chỗ/);
 b.quota=500;await assert.rejects(note("z".repeat(900)),/Quota/);
 b.quota=5e6;await b.Store.edit(()=>{});assert.match(b.disk.get("payai-newtab-v1"),/zzz/);
});
test("Merging two copies keeps every lesson, text and day, and leaves the old game alone",()=>{
 const b=browser({save:old}),next=b.Store.checked({...J(old),done:[0,2],completedAt:{0:"2026-12-20",2:"2026-12-23"},days:["2026-12-23"],xp:9,owned:[4],lead:4,
  proof:{0:{reason:"mvnw test xanh, CI xanh",at:"2026-12-23"},2:{reason:"202",at:"2026-12-23"}},
  learning:{records:{csv:{note:"đọc theo cột",later:true},"pay-w01-3":{steps:[1]}}}});
 const m=J(b.Store.merged(next));
 assert.deepEqual([m.done,m.days,m.completedAt],[[0,1,2],["2026-12-21","2026-12-23"],{0:"2026-12-20",1:"2026-12-22",2:"2026-12-23"}]);
 assert.deepEqual([m.proof[0].reason,m.proof[2].reason],["mvnw test xanh, CI xanh","202"]);
 assert.deepEqual(m.learning.records.csv,{viewed:true,note:"DictReader\n——\nđọc theo cột",later:true});
 assert.deepEqual([m.xp,m.lead,m.owned,m.reviews],[300,939,[4,939],old.reviews]);
 assert.deepEqual(J(b.Store.state),old);
 next.learning.records.csv.note="x".repeat(4000);
 assert.throws(()=>b.Store.merged(next),/csv, ghi chú.*4\.000/);
});
test("The daily list travels with the save: the newer tick wins and two notes are joined",()=>{
 const todo={"2026-12-28-EN":{t:2,ok:"2026-12-28",note:"phát âm"},xa:{t:1,name:"Mua sạc",day:"2026-12-28"}},b=browser({save:{...old,todo:{...todo,"tên lạ":{t:1},xb:{}}}});
 assert.deepEqual(J(b.Store.state.todo),todo);
 const next=b.Store.checked({...J(old),todo:{"2026-12-28-EN":{t:1,note:"ngữ điệu"},xa:{t:5,name:"Mua sạc",day:"2026-12-28",ok:"2026-12-29"},xc:{t:1,name:"Nộp bài",day:"2026-12-30"}}});
 assert.deepEqual(J(b.Store.merged(next).todo),{"2026-12-28-EN":{t:2,ok:"2026-12-28",note:"phát âm\n——\nngữ điệu"},xa:{t:5,name:"Mua sạc",day:"2026-12-28",ok:"2026-12-29"},xc:{t:1,name:"Nộp bài",day:"2026-12-30"}});
 assert.equal(S.label("todo:2026-12-28-EN"),"Nói tiếng Anh 28/12, ghi chú");assert.equal(S.label("todo:xa",todo),"Mua sạc, ghi chú");
 // Version 1 drops the list, so its copy must be noticed.
 assert.equal(S.stripped(b.Store.state,b.Store.checked(J(old))),true);assert.equal("todo" in browser({save:old}).Store.state,false);
});
test("A three-way merge takes the edited side, joins two edits once and never erases a text",()=>{
 assert.equal(S.resolve("cũ","mới","cũ"),"theirs");assert.equal(S.resolve("mới","cũ","cũ"),"mine");
 assert.equal(S.resolve("a","b","cũ"),"both");assert.equal(S.resolve("a","b"),"both");
 assert.equal(S.resolve("cũ",undefined,"cũ"),"mine");assert.equal(S.resolve("",undefined),"mine");assert.equal(S.resolve(undefined,"mới"),"theirs");
 // The second round of conflicts repeats neither the shared part nor a text that was only continued.
 assert.equal(S.join("a\n——\nb pc","a\n——\nb iPhone"),"a\n——\nb pc\n——\nb iPhone");
 assert.equal(S.join("abc","abc def"),"abc def");
 const state=note=>S.restore({records:{csv:{note}}}),before={"note:csv":"gốc"},merge=(a,b)=>S.merge(state(a),state(b),before).records.csv.note;
 assert.equal(merge("gốc","gốc, sửa trên iPhone"),"gốc, sửa trên iPhone");
 assert.equal(merge("gốc, sửa trên iPhone","gốc"),"gốc, sửa trên iPhone");
 assert.equal(merge("gốc, PC","gốc, sửa trên iPhone"),"gốc, PC\n——\ngốc, sửa trên iPhone");
 const both=S.merge(state("PC"),state("iPhone"));assert.deepEqual(J(S.merge(both,state("iPhone"))),J(both));
});
test("The comparison lists each differing text, what a merge does with it and only the words that differ",()=>{
 const side=(note,reason,cmd)=>S.texts({learning:S.restore({records:{csv:{note}}}),proof:{25:{reason}},reviews:{3:{...old.reviews[3],cmd}}});
 const mine=side("a".repeat(2500),"chung","./mvnw test"),rows=S.changes(mine,side("b".repeat(2500),"chung","./mvnw verify"));
 assert.deepEqual(J(rows.map(r=>[r.label,r.long,r.strict,r.keep])),[["csv, ghi chú",true,false,"both"],["Nghiệm thu chương 3",false,true,"mine"]]);
 const [proof]=S.changes(side("","test xanh"),side("","test xanh và log"));
 assert.match(proof.label,/^C7\.2 .+, kết quả$/);assert.equal(proof.keep,"theirs");
 assert.equal(S.changes(mine,mine).length,0);
 assert.equal(JSON.stringify(S.difference("Đọc tệp 😀 rồi đếm","Đọc tệp 😁 rồi đếm")),JSON.stringify([["Đọc tệp ","😀"," rồi đếm"],["Đọc tệp ","😁"," rồi đếm"]]));
 assert.equal(JSON.stringify(S.difference("a a","a a a").map(v=>v.join(""))),JSON.stringify(["a a","a a a"]));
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
test("Two devices keep the later recall, never hide a miss and add up their ticked steps",()=>{
 const side=row=>S.restore({records:{csv:row}}),both=(a,b)=>J(S.merge(side(a),side(b)).records.csv);
 const early={step:3,at:"2026-01-05"},late={step:1,at:"2026-01-08"},miss={step:0,at:"2026-01-08"};
 for(const [a,b,want] of [[early,late,late],[late,early,late],[late,miss,miss],[miss,late,miss],[undefined,early,early],[early,undefined,early]])
  assert.deepEqual(both({rep:a},{rep:b}).rep,want);
 assert.deepEqual(both({steps:[0]},{steps:[0,2]}).steps,[0,2]);
 // A copy written by a version without these fields must be noticed before it replaces this device.
 const copy=(row,done=[])=>({done,learning:side(row)});
 for(const row of [{guess:"a"},{teach:"a"},{rep:early},{steps:[1]}])assert.equal(S.stripped(copy(row),copy({viewed:true})),true);
 assert.equal(S.stripped(copy({},[3,72]),copy({},[3])),true);
 assert.equal(S.stripped(copy({guess:"a",note:"b"},[3]),copy({guess:"c"})),false);
});
test("Sync never overwrites automatically on a first meeting, a stale edit, a deleted row or a rollback",()=>{
 const base={hash:"same",revision:8},row={revision:8},remote={revision:9};
 assert.equal(PaySync.direction({},"same",row),"compare");
 assert.equal(PaySync.direction(base,"same",null),"compare");
 assert.equal(PaySync.direction(base,"same",{revision:7}),"compare");
 assert.equal(PaySync.direction(base,"same",row),"same");
 assert.equal(PaySync.direction(base,"same",remote),"pull");
 assert.equal(PaySync.direction(base,"changed",row),"push");
 assert.equal(PaySync.direction(base,"changed",remote),"compare");
});
test("Login is limited to a Supabase project and its public key",()=>{
 const url="https://exampleinvalid.supabase.co",key=["sb","publishable","testfixtureonly"].join("_");
 assert.ok(PaySync.valid(url,key));
 for(const host of ["http://exampleinvalid.supabase.co",url+".example.invalid",url+"/redirect"])assert.ok(!PaySync.valid(host,key));
 for(const bad of ["secret","service_role","anon",""])assert.ok(!PaySync.valid(url,bad));
});
