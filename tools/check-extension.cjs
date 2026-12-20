"use strict";
// Integration gate using an isolated unpacked extension and a temporary Chromium profile.
const assert=require("node:assert/strict"),fs=require("node:fs"),os=require("node:os"),path=require("node:path");
const {chromium}=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,"playwright"):"playwright");
const root=path.resolve(__dirname,".."),{build}=require("./build-extension.cjs");
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"payai-test-"));
const shots=process.env.PAY_TEST_DIR||tmp;
async function check(images){
 const dir=path.join(tmp,images?"full":"desk");
 const built=build(dir,images);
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
   await see("#land[data-zone]");await p.waitForTimeout(400);
  }else await see("#desk .deskGrid");
  await p.waitForTimeout(500);await snap("start");
  assert.equal(await p.locator("#apps a").count(),7);
  await click("mail");await see('a[href^="https://mail.google.com"]');await snap("mail");await close();
  await click("search");assert.equal(await p.locator("form").getAttribute("action"),"https://www.google.com/search");await close();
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
  await click("mark-recall:1");await click("chapter:0");await click("task:0");
  await p.locator("#proof").fill("QA only · MockMvc test GET /api/status = 200");await p.locator("#verified").check();
  await snap("evidence");await click("test:0");await see(".answers");
  const i=await p.evaluate(()=>quiz.options.indexOf(quiz.q.answer));await click("pick:"+i);await click("claim:0");await see(".collect");await close();
  await p.reload();await p.waitForSelector("#loading",{state:"hidden"});
  assert.deepEqual(await p.evaluate(()=>[S.xp,S.zoneStep[0],S.done.size,S.claim.size,S.coins]),[100,1,1,0,230]);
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
  await click("events");await snap("events");
  const eventCache=await worker.evaluate(async()=>{const {payEvents}=await chrome.storage.local.get("payEvents");return {count:payEvents?.items?.length,errors:payEvents?.errors};});
  await check();
  console.log("PASS",built.images,"sheets, Chrome newtab",id,"persistence, backup, mock mail, actual event cache",eventCache);
 }catch(e){console.error("test failure",await p.title(),errors,(await p.locator('body').innerText()).slice(0,300));await snap("error");throw e;}
 finally{await ctx.close();}
}
(async()=>{console.log("screenshots",shots);await check();if(process.argv[2])await check(process.argv[2]);})().catch(e=>{console.error(e);process.exitCode=1;});
