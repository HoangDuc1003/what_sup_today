// PayAI in a real browser: a day from morning to midnight, an old save, copies, and sync between two devices.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const KEY="payai-newtab-v1",page0="/payai/play.html";
// Saved by version 1.6.0 on the website, shortened.
const old={days:["2026-12-21"],owned:[4,939],lead:939,exp:{4:0,939:200},xp:300,coins:240,forge:{form:2},buddy:{form:0},done:[0,1,2],paid:[0],claim:[1,2],
 completedAt:{0:"2026-12-20",1:"2026-12-22",2:"2026-12-27"},proof:{0:{reason:"mvnw test xanh",at:"2026-12-20",trainer:4}},reviews:{},recall:{},audit:{},
 learning:{records:{"pay-w01-1":{rep:{step:1,at:"2026-12-20"},note:"Mở cổng 8080"},"pay-w01-2":{rep:{step:1,at:"2026-12-22"}},csv:{viewed:true,note:"DictReader <b>"}},prefs:{device:0},recent:["csv"],focus:"",essentials:false}};
const idle=p=>p.evaluate(()=>navigator.locks.request(Store.KEY,()=>{}));
const saved=p=>idle(p).then(()=>p.evaluate(()=>JSON.parse(localStorage.getItem(Store.KEY))));
const act=async(p,name)=>{await p.locator(`[data-do="${name}"]:visible`).first().click();await idle(p);};

async function open(browser,origin,{width=1366,height=768,save,hash="",errors,time="2026-12-28T09:00:00+07:00"}={}){
 const context=await browser.newContext({viewport:{width,height},hasTouch:width<600,isMobile:width<600,timezoneId:"Asia/Ho_Chi_Minh",reducedMotion:"reduce",acceptDownloads:true});
 await context.clock.setFixedTime(new Date(time));
 await context.route("**/*",route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
 if(save)await context.addInitScript(([k,v])=>{if(!localStorage.getItem(k))localStorage.setItem(k,v);},[KEY,typeof save==="string"?save:JSON.stringify(save)]);
 const p=await context.newPage();
 p.on("pageerror",e=>errors.push(e.message));p.setDefaultTimeout(6000);
 await p.goto(origin+page0+hash);
 return p;
}

export async function checkPay(browser,origin,artifacts){
 const errors=[],shot=(p,name,fullPage=false)=>p.screenshot({path:path.join(artifacts,"pay-"+name+".png"),fullPage});
 // The first timed task is on the first screen. Nothing is wider than the window, nothing is too small to tap.
 for(const [width,height] of [[1366,768],[1025,769],[390,664],[375,812],[664,390],[320,568]])for(const [name,hash] of [["day",""],["week","#tuan"],["one","#C1.4"]]){
  const p=await open(browser,origin,{width,height,save:old,hash,errors});
  const {wide,first,small}=await p.evaluate(()=>({wide:document.documentElement.scrollWidth-innerWidth,first:document.querySelector(".tasks li:has(time) [data-check]")?.getBoundingClientRect().bottom,
   small:[...document.querySelectorAll("main button,main summary,main input:not([type=checkbox]),main select,header a,.strip a,.timetable div>a,.tasks li")].filter(e=>e.offsetParent&&e.getBoundingClientRect().height<43.5&&!e.closest(".code")).map(e=>e.outerHTML.slice(0,80))}));
  assert.ok(wide<=0,`${name} ${width} overflows by ${wide}`);assert.deepEqual(small,[],name+" "+width);
  if(name==="day"&&(height>width&&width>=375||width>1000))assert.ok(first<height,width+"x"+height+" first task at "+first);
  await shot(p,name+"-"+width);await p.context().close();
 }
 // Every lesson, every other task and every day draws on a phone, with all folds open.
 {
  const p=await open(browser,origin,{width:375,height:812,errors});
  const bad=await p.evaluate(()=>{
   const out=[],visit=(hash,want)=>{
    history.replaceState(null,"","#"+hash);App.render(true);
    for(const d of document.querySelectorAll("main details")){d.removeAttribute("name");d.open=true;}
    const text=document.querySelector("main").innerText,wide=document.documentElement.scrollWidth-innerWidth,rows=document.querySelector(".detail").innerText.replace(/^[\s\S]*?Lệnh chạy/,"");
    if(wide>0||/undefined|NaN|\[object/.test(text)&&!/ArrayBlockingQueue/.test(text)||want&&!text.includes(want))out.push(hash+" "+wide);
   };
   for(const t of PayCourse.tasks)visit(PayStudy.code(t),t.name);
   for(const b of [...PayTodo.fixed,...PayTodo.units.C,...PayTodo.units.G].filter(b=>!b.lesson))visit(b.id,b.title);
   for(let d=PayTodo.start;d<=PayTodo.end;d=PayTodo.add(d,1))visit(d);
   for(let d=PayTodo.start;d<=PayTodo.end;d=PayTodo.add(d,7)){history.replaceState(null,"","#tuan-"+d);App.render(true);if(document.documentElement.scrollWidth>innerWidth||/undefined|NaN/.test(document.querySelector("main").innerText))out.push("tuan "+d);}
   return out;
  });
  assert.deepEqual(bad,[]);await p.context().close();
 }
 // One morning: the block of this hour is open, the question that is due comes first, the old game stays untouched.
 const p=await open(browser,origin,{save:old,errors}),box=key=>p.locator(`[data-check="${key}"]`),order=()=>p.locator(".tasks li a b").allInnerTexts();
 assert.equal(await p.title(),"Thiết lập kiểm tra cho mỗi PR, tới 10:45");
 assert.equal(await p.evaluate(()=>document.activeElement===document.body),true,"a new tab leaves the address bar focused");
 assert.equal(await p.locator(".tasks .now em").innerText(),"còn 1 giờ 45");assert.match(await p.locator("#title").innerText(),/Thiết lập kiểm tra/);
 await p.click(".tasks a[href='#nho-C1.1']");await p.waitForSelector("#answer");await p.click("#answer summary");await act(p,"right:pay-w01-1");
 assert.match(await p.locator("#notice").innerText(),/ngày 31\/12/);
 await p.click(".tasks a[href='#nho-C1.2']");await p.waitForSelector("#answer");await p.click("#answer summary");await act(p,"wrong:pay-w01-2");
 assert.equal(await p.locator(".ask").count(),0);
 // A lesson: tick its steps, write a result, finish it from the list, take it back, finish it again.
 for(const step of await p.locator("[data-tick]").all())await step.check();
 await p.fill("#proof","CI #1 đỏ, CI #2 xanh <img src=x>");await idle(p);
 await p.reload();assert.equal(await p.locator("[data-tick]:checked").count(),3);assert.equal(await p.inputValue("#proof"),"CI #1 đỏ, CI #2 xanh <img src=x>");
 await box("C1.4-1").check();await idle(p);await p.waitForSelector(".tasks .k-C.done");
 assert.match(await p.locator("#notice").innerText(),/Xong C1\.4/);assert.match(await p.locator("#title").innerText(),/Luyện C\+\+/);assert.match(await p.locator(".sum").first().innerText(),/còn 1 giờ 30/);await shot(p,"ticked");
 await box("C1.4-1").uncheck();await idle(p);
 let s=await saved(p);assert.ok(!s.done.includes(3)&&s.proof[3].reason.includes("CI #2"));
 await p.goto(origin+page0+"#C1.4");await act(p,"finish:3");await p.waitForFunction(()=>!location.hash);s=await saved(p);
 assert.deepEqual([s.done,s.completedAt[3],s.learning.records["pay-w01-4"].rep,s.learning.records["pay-w01-4"].draft],[[0,1,2,3],"2026-12-28",{step:1,at:"2026-12-28"},undefined]);
 assert.deepEqual([s.xp,s.lead,s.owned,s.forge,s.learning.records.csv],[old.xp,old.lead,old.owned,old.forge,old.learning.records.csv]);
 // Own tasks: added with and without an hour, renamed, moved to another day, dropped and brought back.
 await p.fill("#newName","Họp nhóm <b>");await p.fill("#newAt","20:00");await p.selectOption("#newMin","45");await p.press("#newName","Enter");await p.waitForFunction(()=>document.querySelectorAll(".tasks li").length===4);
 await p.fill("#newName","Mua sạc");await p.press("#newName","Enter");await p.waitForFunction(()=>document.querySelectorAll(".tasks li").length===5);
 assert.deepEqual(await order(),["Mua sạc","Thiết lập kiểm tra cho mỗi PR","Luyện C++","Nói tiếng Anh","Họp nhóm <b>"]);
 await p.click(".tasks li:last-child a");await p.click("#gio summary");await p.fill("#setName","Họp nhóm CSD");await p.fill("#setAt","18:00");await idle(p);await p.waitForFunction(()=>document.querySelector(".tasks").innerText.includes("18:45"));
 assert.deepEqual((await order()).slice(-2),["Họp nhóm CSD","Nói tiếng Anh"]);await shot(p,"edit");
 await p.goto(origin+page0+"#2026-12-28-EN");await p.click("#gio summary");await p.fill("#memo","phát âm");await act(p,"drop:2026-12-28-EN");await p.waitForFunction(()=>document.querySelectorAll(".tasks li").length===4);
 await p.locator("#notice button").click();await p.waitForFunction(()=>location.hash==="#2026-12-28-EN");await idle(p);assert.equal(await p.inputValue("#memo"),"phát âm");
 // The hour goes by: what is left can start again from now. After midnight the page turns to the new day by itself.
 const clock=async time=>{await p.context().clock.setFixedTime(new Date(time));await p.evaluate(()=>{document.activeElement.blur();document.dispatchEvent(new Event("visibilitychange"));});};
 await p.goto(origin+page0+"#");await clock("2026-12-28T18:50:00+07:00");await p.waitForSelector(".over");assert.match(await p.locator(".over").innerText(),/^2 việc đã qua giờ/);await shot(p,"late");
 await act(p,"reflow");await p.waitForFunction(()=>!document.querySelector(".over"));
 assert.deepEqual(await p.locator(".tasks li:not(.done) time").allInnerTexts(),["18:50","19:50","20:35"]);
 await clock("2026-12-29T00:01:00+07:00");await p.waitForFunction(()=>document.querySelector("#day").innerText==="Thứ Ba 29/12");
 assert.deepEqual((await order()).slice(0,4),["Gửi thầy bốn câu hỏi","Họp nhóm CSD","Mua sạc","Nhớ lại C1.2"]);assert.match(await p.locator(".tasks").innerText(),/từ 28\/12/);
 // The week: seven days, a block opens its task, the lessons without an hour are still there.
 await p.click("header a[href='#tuan']");await p.waitForSelector(".timetable");assert.equal(await p.locator(".timetable section").count(),7);await shot(p,"week");
 await p.click("#rest summary");assert.equal(await p.locator("#rest a").count(),43);
 await p.click(".timetable a[href='#C2.1']");await p.waitForFunction(()=>document.querySelector("#title").innerText==="Khởi động PostgreSQL");assert.equal(await p.locator("#day").innerText(),"Thứ Năm 31/12");
 // A school day: class fills it in the timetable and in the list, and every task comes after five.
 {
  const m=await open(browser,origin,{errors,hash:"#tuan-2027-01-04",time:"2027-01-05T15:00:00+07:00"});
  assert.deepEqual((await m.locator(".timetable .school p").allInnerTexts()).map(t=>t.replace(/\s+/g," ")),Array(2).fill("07:00 – 17:00 Học ở trường"));
  assert.ok(await m.evaluate(()=>[...document.querySelectorAll(".timetable .school a time")].every(t=>t.innerText>="17:00")));await shot(m,"school-week");
  await m.click("header a[href='#']");await m.waitForSelector(".tasks");await shot(m,"school-day");
  assert.match(await m.locator(".tasks").innerText(),/07:00\s+17:00\s+Học ở trường\s+19:15/);assert.equal(await m.locator(".school input").count(),0);assert.equal(await m.title(),"19:15 Nói tiếng Anh");
  await m.context().close();
 }
 // The data page. Text typed by the learner is never read as HTML.
 await p.click("header a[href='#du-lieu']");await p.click("#notes summary");
 assert.match(await p.locator("#notes").innerText(),/C1\.4 .*kết quả\n+CI #1[\s\S]*csv, ghi chú\n+DictReader <b>[\s\S]*Nói tiếng Anh 28\/12, ghi chú\n+phát âm/);assert.equal(await p.locator("main img").count(),0);await shot(p,"data");
 // Two tabs. The one in the background follows, the one being typed in keeps its text.
 const q=await p.context().newPage();q.on("pageerror",e=>errors.push(e.message));await q.goto(origin+page0+"#G1.1");
 await p.goto(origin+page0+"#G1.1");await q.locator("[data-tick]").first().check();await idle(q);
 await p.waitForFunction(()=>document.querySelector("[data-tick]").checked);await q.close();
 // Export, change, bring the file back, then return to the copy that was replaced.
 await p.goto(origin+page0+"#du-lieu");
 const [file]=await Promise.all([p.waitForEvent("download"),p.click('[data-do="export"]')]),backup=path.join(artifacts,"pay-backup.json");
 await file.saveAs(backup);assert.equal(JSON.parse(fs.readFileSync(backup,"utf8")).newtab.xp,300);
 await p.evaluate(()=>Store.edit(s=>{s.done.push(20);s.learning.records.csv.note="sửa sau";s.todo["2026-12-28-EN"]={t:Date.now()+1,note:"ngữ điệu"};}));
 await p.setInputFiles("#file",backup);await p.waitForSelector(".offer");await p.click("#rows summary");assert.match(await p.locator("#rows").innerText(),/Nói tiếng Anh 28\/12, ghi chú/);await shot(p,"offer");
 await act(p,"take:replace");s=await saved(p);assert.deepEqual([s.done,s.learning.records.csv.note,s.todo["2026-12-28-EN"].note],[[0,1,2,3],"DictReader <b>","phát âm"]);
 await p.click("#old summary");await p.locator('[data-do^="version:"]').first().click();await act(p,"take:merge");
 s=await saved(p);assert.deepEqual([s.done.sort((a,b)=>a-b),s.learning.records.csv.note,s.todo["2026-12-28-EN"].note],[[0,1,2,3,20],"DictReader <b>\n——\nsửa sau","phát âm\n——\nngữ điệu"]);
 await p.setInputFiles("#file",{name:"sai.json",mimeType:"application/json",buffer:Buffer.from("{}")});
 await p.waitForFunction(()=>document.querySelector("#notice").innerText.includes("Không đọc được"));assert.deepEqual(await saved(p),s);
 await p.context().close();
 // On a phone a task opens on its own page and comes back to the list when it is done.
 {
  const m=await open(browser,origin,{width:390,height:664,errors});
  await m.click(".tasks a[href='#C1.1']");await m.waitForSelector(".opened");assert.equal(await m.locator(".tasks").isVisible(),false);
  await act(m,"finish:0");await m.waitForSelector(".tasks .k-C.done");assert.equal(await m.locator(".detail").isVisible(),false);
  await m.click(".tasks .k-OA a");await m.waitForSelector(".opened");await m.click(".back");await m.waitForSelector(".tasks",{state:"visible"});await m.context().close();
 }
 // A save that cannot be read is shown as such and left alone. An older planner on this browser is picked up.
 const broken=await open(browser,origin,{save:"{",errors});
 assert.match(await broken.locator("#notice").innerText(),/không đọc được bản lưu/);await broken.locator("[data-tick]").first().check();await idle(broken);
 assert.equal(await broken.evaluate(k=>localStorage.getItem(k),KEY),"{");
 await broken.goto(origin+page0+"#du-lieu");await broken.setInputFiles("#file",backup);await broken.waitForSelector(".offer");await act(broken,"take:replace");
 assert.deepEqual((await saved(broken)).done,[0,1,2,3]);await broken.context().close();
 assert.deepEqual(errors,[]);
 console.log("PASS PayAI day, week and tasks at six sizes, own tasks, moved hours, midnight, older saves, two tabs, backup and copies");
 await checkSync(browser,origin,artifacts);
}

// Isolated PostgREST double. Never contacts a real project or receives real credentials.
async function checkSync(browser,origin,artifacts){
 let row=null,collision=false,lostReply=false,offline=false,downloads=0,writes=0;
 const contexts=[],errors=[];
 async function device(width){
  const context=await browser.newContext({viewport:{width,height:844},hasTouch:width<600});
  contexts.push(context);
  const p=await context.newPage();
  p.on("pageerror",e=>errors.push(e.message));p.setDefaultTimeout(6000);
  await context.route("**/*",async route=>{
   const req=route.request(),url=new URL(req.url());
   if(url.origin===origin)return route.continue();
   if(url.host!=="exampleinvalid.supabase.co"||offline)return route.abort();
   const headers={"access-control-allow-origin":"*","access-control-allow-headers":"*","access-control-allow-methods":"POST, PATCH, GET, OPTIONS"};
   const respond=(data,status=200)=>route.fulfill({status,headers,contentType:"application/json",body:JSON.stringify(data)});
   if(req.method()==="OPTIONS")return respond({});
   if(url.pathname.includes("/auth/v1/token"))return respond({user:{id:"mock-user"},access_token:"mock",refresh_token:"mock",expires_in:3600,token_type:"bearer"});
   if(req.headers().authorization!=="Bearer mock")return respond({},401);
   if(!url.pathname.endsWith("/payai_progress"))return respond({},404);
   if(req.method()==="GET"){
    if(url.searchParams.get("select")==="revision")return respond(row?[{revision:row.revision}]:[]);
    downloads++;return respond(row?[row]:[]);
   }
   writes++;
   if(req.method()==="POST"&&row)return respond({},409);
   if(collision){collision=false;row.revision++;return respond([]);}
   if(row&&url.searchParams.get("revision")!=="eq."+row.revision)return respond([]);
   row=req.postDataJSON();
   if(lostReply){lostReply=false;return route.abort("connectionreset");}
   return respond([{revision:row.revision}]);
  });
  await p.goto(origin+page0+"#du-lieu");
  return p;
 }
 const status=(p,phrase)=>p.waitForFunction(t=>document.querySelector("#syncStatus")?.innerText.includes(t),phrase);
 const now=async(p,phrase="Đã đồng bộ")=>{await act(p,"sync-now");await status(p,phrase);};
 async function connect(p){
  await p.fill("#cloudUrl","https://exampleinvalid.supabase.co");
  await p.fill("#cloudKey",["sb","publishable","invalid","test","fixture"].join("_"));
  await p.fill("#cloudEmail","mock@example.invalid");await p.fill("#cloudPass","mock");
  await p.click("#cloudForm button");
 }
 const finish=(p,i)=>p.evaluate(i=>Store.edit(s=>{s.done.push(i);}),i),differ="Hai bản khác nhau";
 const note=(p,id,text)=>p.evaluate(([id,text])=>Store.edit(s=>{(s.learning.records[id]??={}).note=text;}),[id,text]);
 const notes=()=>Object.fromEntries(["csv","race","regex"].map(id=>[id,row.backup.newtab.learning.records[id]?.note]));
 try{
  const a=await device(1280),b=await device(390);
  await finish(a,0);await connect(a);await status(a,"chưa có bản nào");assert.equal(row,null,"the first copy waits for a choice");
  await act(a,"sync-push");await status(a,"Đã đồng bộ");
  assert.deepEqual(row.backup.newtab.done,[0]);assert.ok(!JSON.stringify(row).includes("mock@example.invalid"));
  await connect(b);await status(b,differ);await b.screenshot({path:path.join(artifacts,"pay-sync-390.png"),fullPage:true});
  await act(b,"sync-pull");await status(b,"Đã đồng bộ");assert.deepEqual((await saved(b)).done,[0]);
  await finish(b,16);await finish(a,4);await now(a);await now(b,differ);await act(b,"sync-merge");await status(b,"Đã đồng bộ");
  assert.deepEqual(row.backup.newtab.done.sort((x,y)=>x-y),[0,4,16]);
  await now(a);assert.equal((await saved(a)).done.length,3);
  // A tick on the daily list travels like a lesson.
  await b.evaluate(()=>Store.edit(s=>{(s.todo??={})["2026-12-28-EN"]={t:Date.now(),ok:"2026-12-28"};}));await now(b);await now(a);
  assert.equal((await saved(a)).todo["2026-12-28-EN"].ok,"2026-12-28");
  // An idle check and a one-sided edit read the revision only. A lost reply is not a conflict.
  const read=downloads,written=writes;
  await now(a);assert.deepEqual([downloads,writes],[read,written]);
  await note(a,"csv","Mẫu gốc");await now(a);
  lostReply=true;await note(a,"csv","Mẫu gốc có dấu phẩy");await now(a,"Chưa đồng bộ được");assert.equal(downloads,read);
  await note(a,"csv","Mẫu gốc có dấu phẩy.");await now(a);
  assert.equal(await a.locator('[data-do="sync-push"]').count(),0);assert.equal(notes().csv,"Mẫu gốc có dấu phẩy.");
  // Both devices edit: each text is compared, one-sided edits are taken whole and two edits are joined.
  await now(b);await note(b,"csv","Mẫu gốc có dấu phẩy. Điện thoại <img src=x>");await note(b,"race","Chỉ điện thoại");await now(b);
  await note(a,"csv","Mẫu gốc có dấu phẩy. Máy tính");await note(a,"regex","Chỉ máy tính");await now(a,differ);
  await a.click("#rows summary");assert.equal(await a.locator("#rows h3").count(),3);
  assert.deepEqual(await a.locator("#rows mark").allInnerTexts(),["Máy tính","Điện thoại <img src=x>","Chỉ máy tính","Chỉ điện thoại"]);
  assert.equal(await a.locator("main img").count(),0);await a.screenshot({path:path.join(artifacts,"pay-sync-1280.png"),fullPage:true});
  await act(a,"sync-merge");await status(a,"Đã đồng bộ");
  const merged={csv:"Mẫu gốc có dấu phẩy. Máy tính\n——\nMẫu gốc có dấu phẩy. Điện thoại <img src=x>",race:"Chỉ điện thoại",regex:"Chỉ máy tính"};
  assert.deepEqual(notes(),merged);await now(b);assert.equal((await saved(b)).learning.records.regex.note,"Chỉ máy tính");
  // The replaced copies stay on this device. Restoring one reaches the store like any other edit.
  await a.click("#old summary");
  assert.deepEqual((await a.locator('[data-do^="version:"] span').allInnerTexts()).slice(0,2),["Supabase trước khi gộp","Máy này trước khi gộp"]);
  await a.locator('[data-do^="version:"]').nth(1).click();await act(a,"take:replace");await now(a);
  assert.deepEqual(notes(),{csv:"Mẫu gốc có dấu phẩy. Máy tính",race:undefined,regex:"Chỉ máy tính"});
  await a.click("#old summary");await a.locator('[data-do^="version:"]').first().click();await act(a,"take:replace");await now(a);assert.deepEqual(notes(),merged);await now(b);
  // A newer copy waits while a text is being typed, and arrives when the field is left.
  await b.goto(origin+page0+"#C2.1");await b.fill("#proof","đang gõ");await finish(a,7);await now(a);
  await b.evaluate(()=>PaySync.command("now"));assert.equal((await saved(b)).done.includes(7),false);
  assert.equal(await b.inputValue("#proof"),"đang gõ");await b.evaluate(()=>document.activeElement.blur());
  await b.waitForFunction(()=>document.querySelector("#notice").innerText.includes("Có hai bản"),null,{timeout:9000});
  await b.click("#notice a");await act(b,"sync-merge");await status(b,"Đã đồng bộ");
  assert.ok(row.backup.newtab.done.includes(7)&&row.backup.newtab.proof[4].reason==="đang gõ");await now(a);
  // The stored copy is gone while this device believes it is up to date: starting again must send it.
  // A count that restarted at 1 could meet the number another device still remembers.
  row=null;await now(a,"chưa có bản nào");await act(a,"sync-push");await status(a,"Đã đồng bộ");
  assert.ok(row?.revision>1e9);assert.deepEqual(notes(),merged);await now(b);
  collision=true;await finish(a,5);await now(a,"vừa thay đổi");
  assert.ok(!row.backup.newtab.done.includes(5)&&(await saved(a)).done.includes(5));
  // Opened without a network and with an expired token: the account is kept, no new login is asked.
  const expire=at=>b.evaluate(at=>{const key=Object.keys(localStorage).find(k=>k.startsWith("payai-auth-v1")),session=JSON.parse(localStorage[key]);session.expires_at=at||Date.now()/1000+3600;localStorage[key]=JSON.stringify(session);},at);
  await expire(1);offline=true;await b.reload();assert.equal(await b.locator("#cloudForm").count(),0);
  await expire(0);offline=false;await b.reload();await now(b);
  // Signing out keeps what is on this device.
  const before=await saved(b);await act(b,"sync-out");await b.waitForSelector("#cloudForm");assert.deepEqual(await saved(b),before);
  assert.deepEqual(errors,[]);
  console.log("PASS PayAI sync on two devices: first choice, lost reply, comparison, typing, deleted row, offline start",{downloads,writes});
 }finally{for(const context of contexts)await context.close();}
}
