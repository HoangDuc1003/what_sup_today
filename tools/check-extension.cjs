"use strict";
// Integration gate using an isolated unpacked extension and a temporary Chromium profile.
const assert=require("node:assert/strict"),fs=require("node:fs"),os=require("node:os"),path=require("node:path");
const {chromium}=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,"playwright"):"playwright");
const root=path.resolve(__dirname,".."),{build}=require("./build-extension.cjs");
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"payai-test-"));
const shots=process.env.PAY_TEST_DIR||tmp;
async function checkSearchLayout(page,images){
 const form=page.locator("#findForm");
 assert.equal(await form.getAttribute("action"),"https://www.google.com/search");
 assert.equal(await form.getAttribute("method"),"get");
 assert.equal(await page.locator(".googleWord").innerText(),"Google");
 const actual=await page.locator("#apps a").evaluateAll(list=>list.map(a=>a.href));
 assert.deepEqual(actual,["https://www.facebook.com/","https://www.youtube.com/","https://chatgpt.com/","https://gemini.google.com/","https://codeforces.com/","https://leetcode.com/","https://translate.google.com/"]);
 for(const [width,height] of [[1920,942],[1366,768],[1280,720],[1024,768],[960,540],[768,1024],[390,842],[360,740],[1440,900]]){
  await page.setViewportSize({width,height});
  await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  const layout=await page.evaluate(()=>{
   const controls=[...document.querySelectorAll("#shortcuts a,#shortcuts button")];
   const buttons=[...controls,document.querySelector("#query"),document.querySelector("#findForm button"),...document.querySelectorAll(".campus")];
   const hidden=buttons.filter(el=>{
    const {left,top,width,height}=el.getBoundingClientRect();
    return !el.contains(document.elementFromPoint(left+width/2,top+height/2));
   });
   const ys=controls.map(el=>el.getBoundingClientRect().top);
   const f=document.querySelector("#findForm").getBoundingClientRect();
   return {hidden:hidden.map(el=>el.title||el.id),count:controls.length,rows:Math.max(...ys)-Math.min(...ys),
    offCenter:Math.abs(f.left+f.width/2-innerWidth/2),campus:document.querySelectorAll(".campus").length};
  });
  assert.deepEqual(layout.hidden,[],width+"x"+height+" obstructed "+layout.hidden);
  assert.equal(layout.count,9);assert.equal(layout.campus,images?6:0);
  assert.ok(layout.rows<1&&layout.offCenter<2,JSON.stringify(layout));
 }
 const q=page.locator("#query");
 await page.keyboard.press("/");
 assert.equal(await page.evaluate(()=>document.activeElement.id),"query");
 const tile=await page.locator("#land").getAttribute("data-tile");
 await page.keyboard.type("wasd 123 gqe /");
 assert.equal(await q.inputValue(),"wasd 123 gqe /");
 assert.equal(await page.locator("#land").getAttribute("data-tile"),tile);
 assert.equal(await page.locator("dialog[open]").count(),0);
 await q.fill("   ");await q.press("Enter");assert.equal(await q.inputValue(),"");
 await q.press("Escape");
 if(images){
  assert.equal(await form.isVisible(),false);
  await page.locator("#find").click();
  assert.equal(await form.isVisible(),true);
 }
 await q.blur();
}
async function check(images){
 const dir=path.join(tmp,images?"full":"desk");
 const built=build(dir,images,null);
 const ctx=await chromium.launchPersistentContext("",{
  ...(process.env.EXT_CHROME?{executablePath:process.env.EXT_CHROME}:{channel:"chromium"}),
  headless:true,viewport:{width:1440,height:900},timezoneId:"Asia/Ho_Chi_Minh",
  args:[`--disable-extensions-except=${dir}`,`--load-extension=${dir}`]
 });
 const errors=[],p=await ctx.newPage();
 const snap=k=>p.screenshot({path:path.join(shots,`${images?"game":"desk"}-${k}.png`)});
 try{
  const worker=ctx.serviceWorkers()[0]||await ctx.waitForEvent("serviceworker",{timeout:10000});
  const id=new URL(worker.url()).host;
  p.setDefaultTimeout(7000);p.on("pageerror",e=>errors.push(e.message));
  p.on("console",m=>{if(m.type()==="error"&&/Content Security Policy|Uncaught/.test(m.text()))errors.push(m.text());});
  await p.goto("chrome://newtab/");
  await p.waitForSelector("#loading",{state:"hidden"});
  assert.equal(await p.evaluate(()=>chrome.runtime?.id),id);
  const click=async key=>p.locator((await p.locator("#window[open]").count()?"#window ":"#stage ")+`[data-action="${key}"]:visible`).first().click();
  const close=()=>click("close");
  const see=s=>p.waitForSelector(s);
  const check=async()=>{assert.deepEqual(errors,[]);};
  if(images){
   if(await p.locator("#homepic").count()){
    await click("stairs");await click("toProf");await see(".teamgrid");await click("lead:4");
   }
   await see('#land[data-zone="lobby"]');await p.waitForTimeout(400);
   assert.equal(await p.locator(".campus:visible").count(),6);
   assert.ok(await p.evaluate(()=>plaza.doors.every(([a,b])=>route(-1,x,y,a,b)?.length>0)));
   await snap("lobby");
   for(const i of [0,1,2,5,4,3]){
    await click("campus:"+i);await see(`#land[data-zone="${i}"]`);
    if(i%2===0)await click("lobby");else await p.keyboard.press("g");
    await see('#land[data-zone="lobby"]');await see("#query");
   }
   await p.keyboard.press("e");await see('#land[data-zone="3"]');
   await click("lobby");await p.keyboard.press("g");
   await p.waitForFunction(()=>inLobby&&x===plaza.spawn[0]&&y===plaza.spawn[1]);
  }else await see("#desk .deskGrid");
  await p.waitForTimeout(500);await snap("start");
  assert.equal(await p.locator("#apps a").count(),7);
  await click("mail");await see('a[href^="https://mail.google.com"]');await snap("mail");await close();
  await checkSearchLayout(p,images);
  if(images){
   const startTile=await p.locator("#land").getAttribute("data-tile");
   await p.keyboard.press("ArrowRight");
   await p.waitForFunction(t=>!walking&&document.querySelector("#land").dataset.tile!==t,startTile);
   assert.equal(await p.locator("#findForm").isVisible(),false);
   await p.keyboard.press("/");await see("#query");
  }
  assert.equal(await worker.evaluate(async()=>(await chrome.alarms.get("payai:hourly"))?.periodInMinutes),60);
  // Test an inbox response without OAuth, accounts or personal data.
  await worker.evaluate(()=>chrome.storage.session.set({payMail:{configured:true,connected:true,updatedAt:Date.now(),items:[{from:"QA",subject:"<img src=x> kiểm thử",date:Date.now(),url:"https://mail.google.com/mail/u/0/#all/abc"}]}}));
  await p.waitForFunction(()=>document.getElementById("mailCount").textContent==="1");
  await click("mail");assert.equal(await p.locator("#outlist a").count(),1);assert.equal(await p.locator("#outlist img").count(),0);await close();
  await worker.evaluate(()=>chrome.storage.session.remove("payMail"));
  await click("events");await click("filter:1");await close();
  if(images){
   for(const n of [1,2,3,4,5,0]){
    await p.locator(`#pins [data-action="region:${n}"]`).click();await see(`#land[data-zone="${n}"]`);
    await p.waitForTimeout(420);
    if([0,2,4].includes(n))await snap("region"+n);
   }
  }else{
   await click("region:2");await snap("ai");await click("region:0");
  }
  await click("current");await see("#proof");await click("test:0");await see("#validation:not(:empty)");
  await click("chapter:0");await click("recall:1");
  for(const k of [0,1,2])await p.locator("#skill"+k).check();
  await click("mark-recall:1");await click("source:1");await click("task:0");
  await p.locator("#proof").fill("QA only · MockMvc test GET /api/status = 200");await p.locator("#verified").check();
  const [book]=await Promise.all([p.waitForEvent("popup"),p.locator("#window a.learn-preview").click()]);
  await book.waitForURL("chrome-extension://"+id+"/learn/index.html#pay-w01-1",{timeout:7000});
  await book.waitForSelector('figure img[src="art/pay-w01-1.svg"]',{timeout:7000});
  await book.locator('figure img').evaluate(img=>img.decode());
  assert.equal(await book.locator("#pick option").count(),162);
  for(const [id,key] of Object.entries({"01-2":"A","02-2":"B","04-2":"C","04-4":"D","06-2":"E","14-1":"F","15-2":"G"})){
    await book.selectOption("#pick","pay-w"+id);
    const example=book.locator(".panel.full details").first();
    await book.waitForSelector('figure img[src="art/pay-w'+id+'.svg"]');
    assert.ok((await example.innerText()).includes("Tự kiểm "+key+" ·"));
    await example.locator("summary").click();
    assert.ok((await example.locator("pre").innerText()).length>120);
  }
  await book.close();
  assert.equal(await p.locator("#proof").inputValue(),"QA only · MockMvc test GET /api/status = 200");
  await snap("evidence");await click("test:0");await see(".answers");
  const i=await p.evaluate(()=>quiz.options.indexOf(quiz.q.answer));await click("pick:"+i);await click("claim:0");await see(".collect");await close();
  await p.reload();await p.waitForSelector("#loading",{state:"hidden"});
  assert.deepEqual(await p.evaluate(()=>[S.xp,S.zoneStep[0],S.done.size,S.claim.size,S.coins]),[100,1,1,0,230]);
  if(images){
   await see('#land[data-zone="lobby"]');
   assert.match(await p.locator('[data-action="campus:0"]').innerText(),/1\/12/);
  }
  await click("quests");await click("schedule");
  const weeks=p.locator("#window details.week");
  assert.equal(await weeks.count(),10);
  assert.equal(await weeks.locator("a.learn-extra").count(),90);
  assert.equal(await weeks.locator('[data-action^="study:"]').count(),72);
  assert.equal(await weeks.locator('[data-action^="recall:"]').count(),18);
  assert.match(await weeks.first().innerText(),/1\/8 bài/);
  await weeks.last().evaluate(el=>el.open=true);
  await snap("calendar");await click("study:71");
  await see('[data-action="chapter:2"]');
  assert.match(await p.locator("#window").innerText(),/10 · 06\/03 · Chương 18/);
  await close();await click("quests");await click("schedule");
  await weeks.first().evaluate(el=>el.open=true);await click("recall:1");await click("source:1");
  await see('[data-action="task:0"]');await close();
  assert.deepEqual(await p.evaluate(()=>[S.area,S.xp,S.done.size,S.recall[1].mask]),[0,100,1,7]);
  await click("quests");await click("reviews");await click("review:3");
  for(const k of [0,1,2])await p.locator("#check-"+k).check();
  await p.locator("#measure-0").fill("6");await p.locator("#measure-1").fill("1");
  await p.locator("#review-cmd").fill("./mvnw verify");await p.locator("#review-commit").fill("abcd1234");
  await p.locator("#review-notes").fill("QA · Testcontainers <img src=x>");
  await click("review-save:3");
  assert.match(await p.locator('.reviews [role=status]').innerText(),/Cần sửa/);
  assert.equal(await p.locator(".reviews img").count(),0);
  await p.locator("#measure-1").fill("0");await click("review-save:3");await click("reviews");
  assert.match(await p.locator(".reviews .paper").innerText(),/1\/6 tự kiểm/);
  await snap("review");
  const report=p.waitForEvent("download");await click("review-export");
  const note=fs.readFileSync(await (await report).path(),"utf8");
  assert(note.includes("abcd1234")&&!note.includes("mail.google.com"));
  await close();await click(images?"settings":"data");
  const down=p.waitForEvent("download");await click("export");const file=await (await down).path();
  const snapshot=fs.readFileSync(file,"utf8");assert(!snapshot.includes("mail.google.com"));assert.equal(JSON.parse(snapshot).newtab.recall[1].mask,7);assert.equal(JSON.parse(snapshot).newtab.reviews[3].commit,"abcd1234");assert.equal(JSON.parse(snapshot).data.done["pay-w01-1"],1);
  await p.locator("#restore").setInputFiles(file);await click("restore-ok");
  await p.waitForTimeout(400);
  assert.equal(await p.evaluate(()=>S.reviews[3].values[1]),"0");
  if(images)await p.keyboard.press("/");
  await click("events");await snap("events");await close();
  const eventCache=await worker.evaluate(async()=>{const {payEvents}=await chrome.storage.local.get("payEvents");return {count:payEvents?.items?.length,errors:payEvents?.errors};});
  // Intercept the navigation before it leaves the test profile.
  const term="Java + kiểm thử & SQL";
  await p.route("https://www.google.com/search?*",route=>route.fulfill({status:200,contentType:"text/plain",body:"ok"}));
  const search=p.waitForRequest(r=>r.url().startsWith("https://www.google.com/search?"));
  await p.locator("#query").fill("  "+term+"  ");
  if(images)await p.locator("#query").press("Enter");else await p.locator("#findForm button").click();
  const request=await search;
  assert.equal(request.method(),"GET");
  assert.equal(new URL(request.url()).searchParams.get("q"),term);
  await check();
  console.log("PASS",built.images,"sheets, Chrome newtab",id,"inline Google, 9 layouts, links, persistence, backup, mock mail, event cache",eventCache);
 }catch(e){
  // Diagnostic collection must not replace a crash or the original assertion.
  console.error("test failure",p.isClosed()?"page closed":p.url().split("?")[0],errors);
  if(!p.isClosed())await snap("error").catch(()=>{});
  throw e;
 }
 finally{await ctx.close();}
}
(async()=>{console.log("screenshots",shots);await check();if(process.argv[2])await check(process.argv[2]);})().catch(e=>{console.error(e);process.exitCode=1;});
