"use strict";
// Integration gate using an isolated unpacked extension and a temporary Chromium profile.
const assert=require("node:assert/strict"),fs=require("node:fs"),os=require("node:os"),path=require("node:path");
const {chromium}=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,"playwright"):"playwright");
const root=path.resolve(__dirname,".."),{build}=require("./build-extension.cjs");
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"payai-test-"));
const shots=process.env.PAY_TEST_DIR||tmp;
async function checkSearchLayout(page,images){
 const actual=await page.locator("#apps a").evaluateAll(list=>list.map(a=>a.href));
 assert.deepEqual(actual,["https://www.facebook.com/","https://www.youtube.com/","https://chatgpt.com/","https://gemini.google.com/","https://codeforces.com/","https://leetcode.com/","https://translate.google.com/"]);
 for(const [width,height] of [[1920,942],[1366,768],[1280,720],[1024,768],[960,540],[768,1024],[390,842],[360,740],[1440,900]]){
  await page.setViewportSize({width,height});
  await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  const layout=await page.evaluate(()=>{
   const buttons=[...document.querySelectorAll("#apps a,#utilities button,.campus")];
   const hidden=buttons.filter(el=>{
    const {left,top,width,height}=el.getBoundingClientRect();
    return !el.contains(document.elementFromPoint(left+width/2,top+height/2));
   });
   return {hidden:hidden.map(el=>el.title||el.id||el.innerText),count:buttons.length};
  });
  assert.deepEqual(layout.hidden,[],width+"x"+height+" obstructed "+layout.hidden);
  assert.equal(layout.count,images?16:10);
 }
 await page.locator("#find").click();
 await page.locator(".search-mark").evaluate(i=>i.decode());
 const q=page.locator("#quickForm input");
 assert.equal(await q.evaluate(el=>document.activeElement===el),true);
 await q.fill("   ");await q.press("Enter");assert.equal(await q.inputValue(),"");
 await q.press("Escape");await page.waitForSelector("#window",{state:"hidden"});
 await page.keyboard.press("/");await q.waitFor();
 const tile=await page.locator("#land").getAttribute("data-tile");
 await page.keyboard.type("wasd 123 gqe /");
 assert.equal(await q.inputValue(),"wasd 123 gqe /");
 assert.equal(await page.locator("#land").getAttribute("data-tile"),tile);
 // The first Escape clears a populated native search input.
 await q.press("Escape");assert.equal(await q.inputValue(),"");
 await q.press("Escape");await page.waitForSelector("#window",{state:"hidden"});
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
  await p.clock.setFixedTime(new Date("2027-01-04T10:00:00+07:00"));
  await p.goto("chrome://newtab/");
  await p.waitForSelector("#loading",{state:"hidden"});
  assert.equal(await p.evaluate(()=>chrome.runtime?.id),id);
  const click=async key=>{await p.locator((await p.locator("#window[open]").count()?"#window ":"#stage ")+`[data-action="${key}"]:visible`).first().click();await p.evaluate(()=>navigator.locks.request(STATE_KEY,()=>{}));};
  const close=()=>click("close");
  const see=s=>p.waitForSelector(s);
  const check=async()=>{assert.deepEqual(errors,[]);};
  assert.equal(await p.locator("#playNow,#findForm").count(),0);
  await p.waitForFunction(()=>gameReady);
  if(images){
   await see("#homepic");
   await click("stairs");await click("toProf");await see(".teamgrid");await click("lead:4");
   await see('#land[data-zone="lobby"]');await p.waitForTimeout(400);
   assert.equal(await p.locator(".campus:visible").count(),6);
   assert.ok(await p.evaluate(()=>plaza.doors.every(([a,b])=>route(-1,x,y,a,b)?.length>0)));
   await snap("lobby");
   for(const i of [0,1,2,5,4,3]){
    await click("campus:"+i);await see(`#window.real [data-id="r${i}"][aria-expanded="true"]`);
    await click("region:"+i);await see(`#land[data-zone="${i}"]`);
    if(i%2===0)await click("lobby");else await p.keyboard.press("g");
    await see('#land[data-zone="lobby"]');await see("#find");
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
   await p.keyboard.press("/");await see("#quickForm");await close();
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
   await click("branch:r2");await snap("ai");await click("branch:r0");await close();
  }
  if(images)await click("explore");
  await click("current");await click("test:0");await see(".answers");
  await click("pick:0");await click("study:0");assert.equal(await p.evaluate(()=>S.done.size),0);
  await click("chapter:0");await click("recall:1");
  for(const k of [0,1,2])await p.locator("#skill"+k).check();
  await click("mark-recall:1");await click("source:1");await click("branch:pay-w01-1");await click("task:0");
  await p.locator(".evidence summary").click();
  await p.locator("#proof").fill("QA only · MockMvc test GET /api/status = 200");
  const tabs=ctx.pages().length,url=p.url(),book=p.locator(".study-side");
  const preview=p.locator("#window a.learn-preview");
  await preview.scrollIntoViewIfNeeded();
  const scroll=()=>p.locator("#window .inside").evaluate(el=>el.scrollTop);
  await preview.evaluate(el=>el.scrollIntoView({block:"center"}));
  const startScroll=await scroll();
  await preview.click();
  await book.locator('figure img[src$="/art/pay-w01-1.svg"]').evaluate(img=>img.decode());
  await book.locator("main").waitFor();
  assert.equal(await book.locator("#pick option").count(),162);
  assert.equal(await scroll(),startScroll);
  await snap("handbook");
  for(const [width,height] of [[1920,942],[1024,768],[960,540],[768,1024],[390,842],[320,740],[1440,900]]){
    await p.setViewportSize({width,height});
    const left=await p.locator(".study-task").boundingBox(),right=await book.boundingBox();
    assert.ok(right.x>=0&&right.x+right.width<=width&&right.y+right.height<=height);
    if(width>850)assert.ok(left.x+left.width<=right.x);
    assert.ok(await book.locator("main").evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    if(width===390||width===1920)await snap("handbook-"+width);
  }
  if(!images){
    for(const width of [1440,360]){
      await p.setViewportSize({width,height:900});
      const bad=await book.locator("#pick").evaluate(async picker=>{
        const root=picker.getRootNode(),bad=[];
        for(const {value} of picker.options){
          picker.value=value;picker.dispatchEvent(new Event("change"));
          const img=root.querySelector("figure img");
          await img.decode();
          for(const el of root.querySelectorAll("details"))el.open=true;
          if(!img.src.endsWith("/art/"+value+".svg")||img.naturalWidth!==840||
            root.querySelectorAll(".panel").length!==(value.startsWith("pay-")?9:5)||
            [...root.querySelectorAll("nav,main,.panel,pre,table")].some(el=>el.scrollWidth>el.clientWidth+2))bad.push(value);
        }
        return bad;
      });
      assert.deepEqual(bad,[],width+"px "+bad);
    }
    await p.setViewportSize({width:1440,height:900});
    await book.locator("#returnTask").click();
  }
  await book.locator("figure img").click();await book.locator("figure.large img").click();
  await book.locator("#next").click();await book.locator("#returnTask").click();
  assert.equal(await book.locator("#pick").inputValue(),"pay-w01-1");
  for(const [id,key] of Object.entries({"01-2":"A","02-2":"B","04-2":"C","04-4":"D","06-2":"E","14-1":"F","15-2":"G"})){
    await book.locator("#pick").selectOption("pay-w"+id);
    const example=book.locator(".panel.full details").first();
    await book.locator('figure img[src$="/art/pay-w'+id+'.svg"]').waitFor();
    assert.ok((await example.innerText()).includes("Tự kiểm "+key+" ·"));
    await example.locator("summary").click();
    assert.ok((await example.locator("pre").innerText()).length>120);
  }
  await p.keyboard.press("Escape");
  await book.waitFor({state:"detached"});
  assert.equal(await p.locator(".evidence").evaluate(e=>e.open),true);
  assert.equal(p.url(),url);assert.equal(ctx.pages().length,tabs);
  await preview.click();await book.locator("#pick").waitFor();
  const top=await scroll();
  await book.locator("main").evaluate(el=>el.scrollTop=600);
  assert.equal(await scroll(),top);
  await book.locator(".study-cap button").click();
  assert.equal(await scroll(),top);
  assert.equal(await preview.getAttribute("aria-expanded"),"false");
  assert.equal(await p.locator("#proof").inputValue(),"QA only · MockMvc test GET /api/status = 200");
  await snap("evidence");await click("test:0");await see(".answers");
  const i=await p.evaluate(()=>quiz.options.indexOf(quiz.q.answer));await click("pick:"+i);assert.equal(await p.evaluate(()=>S.done.size),0);await click("study:0");await p.locator(".evidence summary").click();await click("evidence:0");await click("done:0");await click("claim:0");await see(".collect");await close();
  await p.reload();await p.waitForSelector("#loading",{state:"hidden"});
  await p.waitForFunction(()=>gameReady);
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
  await weeks.first().evaluate(el=>el.open=true);
  const extra=weeks.first().locator(".learn-extra").first();
  await extra.click();
  await book.locator("#pick").waitFor();
  assert.equal(await book.locator("#pick").inputValue(),await extra.evaluate(el=>el.hash.slice(1)));
  await book.locator(".study-cap button").click();
  await weeks.last().evaluate(el=>el.open=true);
  await snap("calendar");await click("study:71");
  await see('[data-action="chapter:2"]');
  assert.match(await p.locator("#window").innerText(),/C18\.4/);
  await close();await click("quests");await click("schedule");
  await weeks.first().evaluate(el=>el.open=true);await click("recall:1");await click("source:1");
  await see('#window [data-id="c1"][aria-expanded="true"]');await close();
  assert.deepEqual(await p.evaluate(()=>[S.area,S.xp,S.done.size,S.audit[1].mask]),[0,100,1,7]);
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
  const snapshot=fs.readFileSync(file,"utf8");assert(!snapshot.includes("mail.google.com"));assert.equal(JSON.parse(snapshot).newtab.audit[1].mask,7);assert.equal(JSON.parse(snapshot).newtab.reviews[3].commit,"abcd1234");assert.equal(JSON.parse(snapshot).data.done["pay-w01-1"],1);
  await p.locator("#restore").setInputFiles(file);await see('#window[open] [data-action="restore-ok"]');await click("restore-ok");
  await p.waitForTimeout(400);
  assert.equal(await p.evaluate(()=>S.reviews[3].values[1]),"0");
  await click("events");await snap("events");await close();
  if(images){
   await click("team");await click("companion");await click("evolve:0");await close();
   await p.reload();await p.waitForFunction(()=>gameReady);
   assert.equal(await p.evaluate(()=>S.lead===Companion.id),true);
   await click("explore");await click("study:1");await click("done:1");
   await click("companion");await click("evolve:1");await click("fight");await see(".match .ally");
   assert.equal(await p.evaluate(()=>fight.shield),true);
   await snap("companion");await close();
   await p.evaluate(()=>enterLobby());
   const position=()=>p.evaluate(()=>Residents.list().map(a=>[a.x,a.y]));
   const start=await position();
   await p.waitForFunction(first=>Residents.list()[0].offset>0&&Residents.list()[0].x+Residents.list()[0].y!==first[0]+first[1],start[0]);
   async function meet(name){
    const coords=await p.evaluate(name=>{
     const a=Residents.list().find(a=>a.name===name);
     return overhead(a.x+.5,a.y);
    },name);
    await p.mouse.click(...coords);await see("#window[open]");
   }
   await meet("Linh giữ đèn");
   await see(".village");assert.match(await p.locator("#window").innerText(),/Ba tiếng chuông/);
   const paused=await position();await p.waitForTimeout(350);assert.deepEqual(await position(),paused);
   await close();await p.keyboard.press("e");await see(".village");await close();
   // Wild guests change on every visit. Pressing one starts a battle with that one.
   const [guest,n]=await p.evaluate(()=>{const a=Residents.list().find(a=>a.guest);return [a.name,a.n];});
   await meet(guest);await see(".match");
   assert.equal(await p.evaluate(()=>fight.n),n);
   await close();await click("team");await click("forge");await see(".buddyPanel");
   if(process.env.PAYAI_TEST_FORGE){
    await p.setInputFiles("#forgeFiles",[0,1,2,3,4].map(i=>path.join(process.env.PAYAI_TEST_FORGE,"forge"+i+".local.png")));
    await p.waitForFunction(()=>Forge.names.every((_,i)=>ForgeArt.has(i)));
    assert.ok(await p.evaluate(()=>[0,1,2].every(i=>{
     const render=(dir,phase)=>ForgeArt.frame(i,false,true,phase,dir).toDataURL();
     return new Set([0,1,2,3].map(dir=>render(dir,0))).size===4&&render(0,0)!==render(0,1);
    })));
   }
   await click("armor:0");await close();await p.evaluate(()=>enterLobby());
   await p.waitForFunction(()=>Residents.list().find(a=>a.guest).offset>0);
   await snap("roaming");
   await p.evaluate(()=>{S.calm=true;});
   const still=await position();await p.waitForTimeout(450);assert.deepEqual(await position(),still);
   await p.evaluate(()=>{S.calm=false;Residents.story(0);});
   await click("study:0");await click("story:0");await see(".village");
   assert.match(await p.locator("#title").innerText(),/Linh giữ đèn/);await close();
   await p.evaluate(()=>control("study:2"));await click("done:2");await click("forge");await click("armor:1");
   await snap("forge");await close();
   await p.reload();await p.waitForFunction(()=>gameReady);
   assert.deepEqual(await p.evaluate(()=>[S.lead, S.forge.form,S.buddy.form,checkedState(backup().newtab).forge.form]),[10004,1,1,1]);
   if(process.env.PAYAI_TEST_FORGE)assert.ok(await p.evaluate(()=>Forge.names.every((_,i)=>ForgeArt.has(i))));
  }
  const eventCache=await worker.evaluate(async()=>{const {payEvents}=await chrome.storage.local.get("payEvents");return {count:payEvents?.items?.length,errors:payEvents?.errors};});
  await p.clock.setFixedTime(new Date("2027-01-26T19:00:00+07:00"));
  await p.reload();await p.waitForFunction(()=>gameReady);
  await click("quests");await click("schedule");
  await p.locator("#window .pay-light a").first().click();
  await see(".study-side #pick");
  assert.equal(await p.locator(".study-side #pick").inputValue(),"read-1");
  await p.locator(".study-cap button").click();await close();
  // Intercept the navigation before it leaves the test profile.
  const term="Java + kiểm thử & SQL";
  await p.route("https://www.google.com/search?*",route=>route.fulfill({status:200,contentType:"text/plain",body:"ok"}));
  const search=p.waitForRequest(r=>r.url().startsWith("https://www.google.com/search?"));
  await p.keyboard.press("/");await see("#quickForm");
  await p.locator("#quickForm input").fill("  "+term+"  ");
  if(images)await p.locator("#quickForm input").press("Enter");
  else await p.locator("#quickForm button").click();
  const request=await search;
  assert.equal(request.method(),"GET");
  assert.equal(new URL(request.url()).searchParams.get("q"),term);
  await check();
  console.log("PASS",built.images,"sheets, Chrome newtab",id,"direct PayAI, 9 layouts, inline handbook, links, persistence, backup, mock mail, event cache",eventCache);
 }catch(e){
  // Diagnostic collection must not replace a crash or the original assertion.
  console.error("test failure",p.isClosed()?"page closed":p.url().split("?")[0],errors);
  if(!p.isClosed())await snap("error").catch(()=>{});
  throw e;
 }
 finally{await ctx.close();}
}
(async()=>{console.log("screenshots",shots);await check();if(process.argv[2])await check(process.argv[2]);})().catch(e=>{console.error(e);process.exitCode=1;});
