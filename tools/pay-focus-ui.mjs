import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {build} from "./build-extension.cjs";

// Signs and controls may never hide a resident for good. Safari's toolbars leave an iPhone about 660px.
async function checkResidents(browser,origin,pack,artifacts){
 for(const [width,height] of [[390,664],[390,844],[1280,840]]){
  const phone=width<600,context=await browser.newContext({viewport:{width,height},isMobile:phone,hasTouch:phone,reducedMotion:"reduce"});
  const page=await context.newPage();
  await page.route("**/*",route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
  await page.goto(origin+"/payai/play.html");
  await page.locator('#desk [data-action="web-map"]').click();
  await page.setInputFiles("#mapFile",pack);
  await page.waitForSelector("#homepic",{timeout:15000});
  for(let zone=5;zone>=-1;zone--){
   const hidden=await page.evaluate(zone=>{
    if(zone<0)enterLobby();else changeRegion(zone);
    $("context").hidden=true;
    const seen=(a,s)=>document.elementFromPoint(...overhead(a.u+s*a.dx+.5,a.v+s*a.dy+.4))===canvas;
    return Residents.list().filter(a=>!seen(a,0)&&!seen(a,a.len)).map(a=>a.name);
   },zone);
   assert.deepEqual(hidden,[],`${width}×${height}, zone ${zone}`);
  }
  await page.screenshot({path:path.join(artifacts,`pay-lobby-${width}x${height}.png`)});
  await context.close();
 }
 console.log("PASS every resident can be reached on phone and desktop maps");
}
// No personal media, Chrome profile or OAuth configuration is needed. The full
// MV3 lifecycle and optional map pack are covered separately by check-extension.
export async function checkPayFocus(browser,origin,artifacts){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),"pay-focus-"));
 try{
  build(dir,undefined,null);
  for(const width of [375,1280]){
   const context=await browser.newContext({viewport:{width,height:840},timezoneId:"Asia/Ho_Chi_Minh",reducedMotion:"reduce"});
   const page=await context.newPage(),errors=[];
   page.setDefaultTimeout(5000);
   page.on("pageerror",err=>errors.push(err.message));
   await page.route("**/*",route=>{
    const url=new URL(route.request().url());
    // Simulate Vercel's clean URL. Relative scripts must still load under /payai/learn/.
    if(url.origin===origin&&url.pathname==="/payai/learn"){
     return route.fulfill({path:fileURLToPath(new URL("../payai/learn/index.html",import.meta.url)),contentType:"text/html"});
    }
    if(url.pathname.endsWith("/media.local.js"))return route.fulfill({contentType:"text/javascript",body:""});
    return url.origin===origin||url.protocol==="file:"?route.continue():route.abort();
   });
   const capture=async name=>{
    assert.deepEqual(errors,[]);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name);
    await page.screenshot({path:path.join(artifacts,"pay-"+name+"-"+width+".png")});
   };
   await page.clock.setFixedTime(new Date("2027-01-26T19:00:00+07:00"));
   await page.goto(origin+"/classic.html#nvidia");
   await page.locator('a.nav-btn[href="#payai"]').click();
   await page.waitForSelector(".pay-study .pay-light");
   assert.equal(await page.locator(".pay-study .week").count(),10);
   assert.equal(await page.locator(".pay-study .taskline").count(),72);
   assert.match(await page.locator(".pay-study .pay-light a").first().getAttribute("href"),/#read-1$/);
   const light=await page.locator(".study-current .pay-light").boundingBox();
   assert.ok(light.y>=0&&light.y+light.height<=840,"Both short reviews should be visible on entry");
   assert.equal(await page.locator(".pay-study .pay-light a").count(),2);
   await page.evaluate(()=>tickTimer());
   assert.match(await page.title(),/^PayAI/);
   await capture("school");
   const verifyBook=async (link,container)=>{
     const route=page.url(),tabs=context.pages().length;
     const id=await link.evaluate(a=>a.hash.slice(1));
     await link.click();
     const side=page.locator(container+" .study-side");
     await side.locator("figure img").evaluate(img=>img.decode());
     assert.equal(await side.locator("#pick").inputValue(),id);
     assert.equal(page.url(),route);
     assert.equal(context.pages().length,tabs);
     await side.locator(".study-cap button").click();
     await page.keyboard.press("Escape");
     await page.locator(container).waitFor({state:"hidden"});
   };
   await verifyBook(page.locator(".study-current .pay-light a").first(),"#payDialog");
   await page.locator(".study-current .go").click();
   await page.locator('[data-cmd="accept:pay-w01-1"]').click();
   await page.fill("#payProof","QA only · GET /api/status returned HTTP 200");
   await page.check("#proofPay input");
   await page.click("#proofPay button");
   await page.waitForSelector('[data-cmd="undo:pay-w01-1"]');
   await page.clock.setFixedTime(new Date("2027-01-27T09:00:00+07:00"));
   await page.reload();
   await page.waitForSelector('.study-current [data-cmd="task:pay-w01-2"]');
   assert.equal(await page.locator(".pay-light").count(),0);
   await capture("core");
   await page.locator(".study-weeks .week").nth(3).locator("summary").click();
   await page.click('[data-cmd="task:pay-w07-1"]');
   await page.waitForSelector('#payDialog [data-cmd="accept:pay-w07-1"]');
   await page.keyboard.press("Escape");
   await page.locator(".study-current .go").click();
   await page.waitForSelector('#payDialog [data-cmd="accept:pay-w01-2"]');
   await page.keyboard.press("Escape");
   const oldSave=await page.evaluate(()=>localStorage.getItem("hoang-backend-tracker-v2"));
   await page.goto(origin+"/#nvidia");
   await page.waitForSelector("#desk .deskGrid");
   assert.equal(new URL(page.url()).pathname,"/payai/play.html");
   await page.locator(".desk-figure").evaluate(img=>img.decode());
   await capture("web-game");
   for(let i=0;i<2;i++){
    assert.deepEqual(await page.evaluate(()=>[S.done.size,S.proof[0]?.reason,S.xp]),[1,"QA only · GET /api/status returned HTTP 200",100]);
    if(!i){await page.reload();await page.waitForSelector("#desk .deskGrid");}
   }
   assert.equal(await page.evaluate(()=>localStorage.getItem("hoang-backend-tracker-v2")),oldSave);
   await page.click('#desk [data-action="schedule"]');
   await page.waitForSelector("#window .week");
   assert.equal(await page.locator('#window [data-action^="study:"]').count(),72);
   await page.keyboard.press("Escape");
   await page.click('#desk [data-action="current"]');
   await page.waitForSelector('[data-action="test:1"]');
   await verifyBook(page.locator('#window a[href$="#pay-w01-2"]').first(),"#window");
   await page.click('#desk [data-action="web-map"]');
   await page.setInputFiles("#mapFile",{name:"media.js",mimeType:"text/javascript",buffer:Buffer.from("const PayMedia={};window.bad=true;")});
   await page.waitForFunction(()=>document.querySelector("#mapStatus").textContent.includes("khớp"));
   assert.equal(await page.evaluate(()=>!!window.bad||withArt),false);
   await page.keyboard.press("Escape");
   const pack=process.env.PAYAI_TEST_MEDIA;
   if(pack&&width===1280){
    assert.equal(new URL(page.url()).hostname,"127.0.0.1");
    await page.click('[data-action="web-map"]');
    await page.waitForSelector("#window[open] #mapFile");
    await page.setInputFiles("#mapFile",pack);
    await page.waitForSelector("#homepic",{timeout:15000});
    const act=key=>page.locator('[data-action="'+key+'"]:visible').first().click();
    await act("stairs");await act("toProf");await act("lead:4");
    await page.waitForSelector('#land[data-zone="lobby"]');
    assert.equal(await page.locator(".campus:visible").count(),6);
    await capture("web-lobby");
    await act("campus:0");await page.click('#window [data-action="region:0"]');
    await page.waitForSelector('#land[data-zone="0"]');
    await act("explore");await act("current");
    await verifyBook(page.locator('#window a[href$="#pay-w01-2"]').first(),"#window");
    await page.reload();
    await page.waitForSelector('#land[data-zone="lobby"]');
    await act("settings");await act("web-map");await act("web-forget");
    await page.waitForSelector("#desk .deskGrid");
    assert.deepEqual(await page.evaluate(()=>[withArt,S.done.size,S.xp]),[false,1,100]);
    console.log("PASS local web map import, game, cache, removal and same save");
    await checkResidents(browser,origin,pack,artifacts);
   }
   await page.goto(origin+"/docs/payai-review.html");
   assert.equal(await page.locator('a[href*="/learn/index.html#pay-w"]').count(),72);
   await page.evaluate(()=>document.querySelectorAll("details").forEach(el=>el.open=true));
   await capture("report");
   await page.goto(origin+"/payai/learn#pay-w01-1");
   await page.locator("#page .hero").waitFor();
   assert.equal(await page.locator("#pick option").count(),162);
   assert.match(await page.title(),/Khởi tạo PayAI/);
   await page.locator("figure img").evaluate(img=>img.decode());
   await page.click("#next");
   await page.waitForURL(origin+"/payai/learn#pay-w01-2");
   await page.getByRole("heading",{name:"Định nghĩa lệnh chuyển tiền"}).waitFor();
   await page.goto(pathToFileURL(path.join(dir,"learn","index.html")).href+"#fault-1");
   await page.locator("#page .hero").waitFor();
   await page.locator("figure img").evaluate(img=>img.decode());
   await page.goto(pathToFileURL(path.join(dir,"newtab.html")).href);
   await page.waitForSelector("#desk .deskGrid");
   for(const key of ["branch:r2","branch:c7","branch:pay-w07-1","task:24"])await page.locator('[data-action="'+key+'"]:visible').last().click();
   await page.locator("#proof").waitFor({state:"attached"});
   assert.equal(await page.locator("#proof").count(),1);
   await page.click('[data-action="done:24"]');
   await page.waitForSelector('[data-action="undo:24"]');
   assert.deepEqual(await page.evaluate(()=>[S.done.has(24),S.proof[24]||null,S.zoneStep[2]]),[true,null,1]);
   await capture("extension-task");
   // Simulate an existing v1 save at the boundary, with an older proof.
   await page.evaluate(()=>{
     const state=JSON.parse(localStorage.getItem("payai-newtab-v1"));
     state.done=Array.from({length:24},(_,i)=>i);
     for(const i of state.done)state.proof[i]={at:"2027-01-16",reason:"old proof "+i,trainer:state.lead};
     localStorage.setItem("payai-newtab-v1",JSON.stringify(state));
   });
   await page.reload();
   await page.waitForSelector("#desk .deskGrid");
   assert.deepEqual(await page.evaluate(()=>[S.area,S.done.size,S.proof[23].reason]),[2,24,"old proof 23"]);
   await page.click('[data-action="current"]');
   await page.waitForSelector("#proof",{state:"attached"});
   assert.match(await page.locator("#window").textContent(),/CS50P/);
   // A gap in a previous phase is a suggestion, never a forced navigation.
   await page.evaluate(()=>{
     const state=JSON.parse(localStorage.getItem("payai-newtab-v1"));
     state.done.splice(19,1);
     delete state.proof[19];
     localStorage.setItem("payai-newtab-v1",JSON.stringify(state));
   });
   await page.clock.setFixedTime(new Date("2027-01-29T19:00:00+07:00"));
   await page.reload();
   await page.waitForSelector("#desk .deskGrid");
   await page.click('[data-action="current"]');
   await page.waitForSelector('[data-action="test:24"]');
   await page.keyboard.press("Escape");
   await page.click('#desk [data-action="study:19"]');
   await page.waitForSelector('[data-action="test:19"]');
   assert.match(await page.locator("#window").textContent(),/p99/);
   await page.keyboard.press("Escape");
   await page.click('#desk [data-action="schedule"]');
   assert.match(await page.locator("#window .pay-light a").first().getAttribute("href"),/#read-5$/);
   await verifyBook(page.locator("#window .pay-light a").last(),"#window");
   assert.deepEqual(errors,[]);
   await context.close();
   console.log("PASS PayAI",width,"web schedule, evidence, free exploration and offline extension save");
  }
 }finally{
  fs.rmSync(dir,{recursive:true,force:true});
 }
}
