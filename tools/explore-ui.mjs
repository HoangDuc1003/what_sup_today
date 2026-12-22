import assert from "node:assert/strict";
import path from "node:path";

export async function checkExplore(browser,origin,artifacts){
 for(const [width,height] of [[390,844],[393,852],[1440,900]]){
  const context=await browser.newContext({viewport:{width,height},isMobile:width<500,hasTouch:width<500});
  const errors=[];
  context.on("page",page=>page.on("pageerror",e=>errors.push(e.message)));
  await context.route("**/*",route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
  const page=await context.newPage();
  page.setDefaultTimeout(5000);
  const ready=async p=>p.waitForFunction(()=>globalThis.document.querySelector("#desk .deskGrid")&&gameReady);
  const click=async (action,p=page)=>{
   const root=await p.locator("dialog[open]").count()?"#window":"#desk";
   await p.locator(root+' [data-action="'+action+'"]:visible').first().click({timeout:5000});
   await p.evaluate(()=>navigator.locks.request(STATE_KEY,()=>{}));
  };
  const shot=async name=>{
   const overflow=await page.evaluate(()=>[...document.querySelectorAll("#desk,.journey,.deskGrid,#window[open],.inside,.studyTools,.principles,.paths,.prefs,.catalog")].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.id||e.className));
   assert.deepEqual(overflow,[],name);
   await page.screenshot({path:path.join(artifacts,`payai-${name}-${width}.png`)});
  };
  await page.goto(origin+"/#nvidia");await ready(page);
  assert.doesNotMatch(await page.locator("#desk").innerText(),/NVIDIA|DSA|tiếng Anh/i);
  await shot("home");
  await click("library");await click("course:cs50p");
  assert.equal(await page.locator('#window [data-action^="node:"]').count(),10);
  await shot("course");
  await click("node:python");
  for(const id of ["python","conditions","loops","exceptions","libraries","unit-tests","csv"]){
   await click("mark:viewed");await click("finish-node:"+id);
   if(id!=="csv")await page.locator('#window .menu [data-action^="node:"]').first().click();
   if(id!=="csv")await page.evaluate(()=>navigator.locks.request(STATE_KEY,()=>{}));
  }
  assert.equal(await page.evaluate(()=>S.done.size),0);
  await click("mark:star");await click("mark:later");
  await page.fill("[data-note]","Dòng trống và dấu phẩy");
  await click("focus");await shot("csv");await click("close");
  await page.reload();await ready(page);
  await click("resume:csv");
  assert.equal(await page.inputValue("[data-note]"),"Dòng trống và dấu phẩy");
  await click("study:24");await click("done:24");await click("close");
  await page.reload();await ready(page);
  assert.deepEqual(await page.evaluate(()=>[S.area,S.zoneStep[2],S.done.has(24),!!S.proof[24]]),[2,1,true,false]);
  await click("current");await click("claim:24");await click("close");
  const reward=()=>page.evaluate(()=>[S.xp,S.coins,S.bag.ball,S.exp[S.lead]]);
  const once=await reward();assert.deepEqual(once,[100,280,5,90]);
  await click("current");await click("undo:24");await click("done:24");
  assert.equal(await page.locator('[data-action="claim:24"]').count(),0);
  assert.deepEqual(await reward(),once);
  await click("close");await click("branch:r0");await click("branch:c1");await click("branch:pay-w01-1");await click("done:0");await click("close");
  await click("branch:r1");await click("branch:c5");await click("branch:pay-w05-3");await click("task:18");
  assert.equal(await page.locator(".principles>details").count(),12);
  await shot("hot-wallet");
  await page.locator(".evidence summary").click();await page.fill("#proof","Nội dung đang viết");
  await page.locator(".learn-preview").click();await page.locator(".study-side #pick").waitFor();
  await page.locator(".study-cap button").click();assert.equal(await page.inputValue("#proof"),"Nội dung đang viết");
  await click("done:18");await click("chapter:1");
  assert.match(await page.locator('#window [data-id="c5"]').innerText(),/1\/4/);
  await page.fill("#lookup","deadlock");await shot("graph");await click("node:deadlock");
  await click("close");await click("saved");assert.match(await page.locator("#window").innerText(),/đối chiếu với SQL/);
  await click("close");
  if(width===1440){
   const tab=await context.newPage();await tab.goto(origin+"/");await ready(tab);
   await click("branch:r3",tab);await click("close",tab);await click("current",tab);
   await click("branch:r4");await click("close");await click("current");
   await Promise.all([click("done:48"),click("done:36",tab)]);
   await tab.close();await page.reload();await ready(page);
   const before=await page.evaluate(()=>backup());
   assert.deepEqual(before.newtab.done.sort((a,b)=>a-b),[0,18,24,36,48]);
   assert.equal(before.newtab.learning.records["pay-w05-3"].draft,"Nội dung đang viết");
   await click("data");
   const download=page.waitForEvent("download");await click("export");
   const file=await (await download).path();
   await page.evaluate(()=>localStorage.removeItem(STATE_KEY));await page.reload();await ready(page);
   await page.setInputFiles("#restore",file);await page.waitForSelector('#window[open] [data-action="restore-ok"]');await click("restore-ok");
   const restored=await page.evaluate(()=>packed());
   assert.deepEqual(restored.learning.records.csv,before.newtab.learning.records.csv);
   assert.deepEqual(restored.paid,[24]);assert.equal(restored.xp,100);
   assert.equal(restored.learning.recent[0],before.newtab.learning.recent[0]);
   const old={version:2,data:{done:{"pay-w01-2":1,"pay-w01-3":1},proof:{"pay-w01-2":{reason:"legacy"}}}};
   await page.setInputFiles("#restore",{name:"old.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(old))});
   await page.waitForSelector('#window[open] [data-action="restore-ok"]');await click("restore-ok");
   assert.deepEqual(await page.evaluate(()=>[S.done.size,S.proof[1].reason,!!S.proof[2],S.xp]),[7,"legacy",false,300]);
  }
  await click("companion");await click("evolve:0");
  assert.equal(await page.locator('[data-action="evolve:1"]').isDisabled(),true);
  await click("library");await click("course:cs50p");await click("node:oop");
  await click("mark:viewed");await click("node:etc");await click("finish-node:etc");await click("companion");
  assert.equal(await page.locator('[data-action="evolve:2"]').isEnabled(),true);
  await click("evolve:2");await click("fight");await click("strike");await click("illuminate");
  assert.equal(await page.locator(".answers button:disabled").count(),2);
  assert.equal(await page.evaluate(()=>[...modal.querySelectorAll(".answers button")][fight.options.indexOf(fight.question.answer)].disabled),false);
  await click("close");await click("branch:r5");await click("close");await click("current");await click("done:60");
  await click("companion");await click("evolve:1");await shot("companion");
  await click("fight");await click("strike");
  const wrong=()=>page.evaluate(()=>fight.options.findIndex(v=>v!==fight.question.answer));
  await click("hit:"+await wrong());
  assert.equal(await page.evaluate(()=>S.hp),3);
  await click("combat");await click("strike");await click("hit:"+await wrong());
  assert.equal(await page.evaluate(()=>S.hp),2);
  await page.reload();await ready(page);
  assert.deepEqual(await page.evaluate(()=>[S.lead===Companion.id,S.buddy.form,S.buddy.built.length,S.buddy.read.length]),[true,1,1,2]);
  await click("companion");await page.locator(".buddyPanel summary").click();
  await page.setInputFiles("#buddyFile",{name:"bad.png",mimeType:"image/png",buffer:Buffer.from("not PNG")});
  await page.waitForFunction(()=>document.getElementById("artStatus").textContent.includes("Không lưu"));
  const png=await page.locator(".forms canvas").first().screenshot();
  await page.setInputFiles("#buddyFile",{name:"sample.png",mimeType:"image/png",buffer:png});
  await page.waitForFunction(()=>document.getElementById("artStatus").textContent.includes("Đã lưu"));
  assert.ok(!await page.evaluate(()=>JSON.stringify(backup()).includes("data:image")));
  await click("reset-skin");
  assert.deepEqual(errors,[]);
  await context.close();
  console.log("PASS PayAI exploration",width,height);
 }
}
