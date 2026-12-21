
const {chromium}=require('playwright'),assert=require("node:assert/strict"),fs=require("fs"),path=require("path"),{pathToFileURL}=require('url');
const entry=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,"../tests/fixtures/classic.html"))).href;
const dir=process.env.PAY_TEST_DIR||fs.mkdtempSync(path.join(require("node:os").tmpdir(),"payai-"));
fs.mkdirSync(dir,{recursive:true});
const key='hoang-backend-tracker-v2';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});
 const sizes=process.env.PAY_QUICK?[1440]:[1440,1280,1024,768,390,320];
 for(const width of sizes){
 const p=await b.newPage({viewport:{width,height:width>=1300?900:width>940?768:844},reducedMotion:process.env.PAY_MOTION?'no-preference':'reduce',hasTouch:width<800});
 const errors=[];
 p.on("pageerror",e=>{errors.push(e.message);console.error(e);});
 p.setDefaultTimeout(process.env.PAY_MOTION?16000:7000);
 if(!process.argv[2])await p.route(entry,route=>route.fulfill({
  contentType:"text/html",
  body:fs.readFileSync(new URL(entry),"utf8").replace("<head>",'<head><base href="../../">')
   .replaceAll('href="#payai"','href="'+entry+'#payai"')
 }));
 await p.route(/^https?:/,route=>route.abort());
 const click=async s=>p.locator(s).first().click(), cmd=async s=>click((await p.locator("#payDialog[open]").count()?"#payDialog ":"#pay ")+`[data-cmd="${s}"]:visible`),esc=async()=>{await p.keyboard.press('Escape');await p.waitForSelector("#payDialog",{state:"hidden"});};
 const snap=async name=>p.screenshot({path:`${dir}/${name}-${width}.png`,fullPage:true});
 const fit=async name=>{
 const check=await p.evaluate(()=>({width:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll("#payDialog[open] .dcontent,#payAside,.gamegrid")].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.className)}));
 assert(check.width<=width,name+" width "+JSON.stringify(check));assert.deepEqual(check.overflow,[],name+" overflow");
 };
 const load=async()=>{await p.goto(entry);await p.waitForSelector("#village[data-tile]");await p.evaluate(()=>document.fonts.ready);};
 await load();
 try{
 await fit("start");await snap("start");
 const original=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 if(width<600)await p.locator('[data-dir="right"]').tap();else await p.keyboard.press("ArrowRight");

 await p.waitForSelector('#village[data-tile="3,6"]');
 await p.keyboard.press("ArrowLeft");await p.waitForSelector('#village[data-tile="2,6"]');
 const to=async scene=>{await click("#missionBar button");await p.waitForSelector('#village[data-scene="'+scene+'"]');};
 const travel=async i=>{await p.keyboard.press("b");await cmd("go:"+i);await p.waitForSelector("#floor");};
 await to("hall");await to("field");await fit("field");await snap("outdoor");
 const cam=await p.locator("#village").getAttribute("data-camera");
 await p.keyboard.press("ArrowRight");await p.waitForSelector('#village[data-tile="17,59"]');await p.waitForFunction(c=>document.querySelector('#village').dataset.camera!==c,cam);assert.notEqual(await p.locator("#village").getAttribute("data-camera"),cam);
 await to("prof");await p.keyboard.press("z");await p.waitForSelector(".choose");await fit("choice");await snap("choice");
 const n=width===390?7:width===768?1:4;
 await cmd("choose:"+n);await cmd("professor");await cmd("choose:"+n);await cmd("begin:"+n);
 assert.equal(await p.evaluate(()=>data.proof["pay-w01-1"].started),true);
 await cmd("outside");await p.waitForSelector('#village[data-scene="field"]');await p.reload();await p.waitForSelector('#village[data-scene="field"]');
 await cmd("team");assert.equal(await p.locator(".team button").count(),1);await esc();await p.keyboard.press('b');await snap("atlas");await fit('atlas');await esc();
 await travel(0);
 await fit("school");await snap("indoor");await p.keyboard.press('z');await p.waitForSelector('.speech');await cmd("meet:0");await fit("site");
 await cmd('task:pay-w01-1');await fit("mission");await snap("task");
 const preview=p.locator("#payDialog a.learn-preview");
 assert.equal(await preview.getAttribute("href"),"./payai/learn/index.html#pay-w01-1");
 await preview.locator("img").evaluate(img=>img.decode());
 await p.locator("#payProof").fill("test");
 const pageCount=p.context().pages().length,route=p.url();
 await preview.click();
 const reader=p.locator("#payDialog .study-side");
 await reader.locator('figure img[src$="/art/pay-w01-1.svg"]').evaluate(img=>img.decode());
 await reader.locator("#next").click();await reader.locator("#returnTask").click();
 assert.equal(await reader.locator("#pick").inputValue(),"pay-w01-1");
 await reader.locator(".study-cap button").click();
 assert.equal(p.url(),route);assert.equal(p.context().pages().length,pageCount);
 assert.equal(await p.locator("#payProof").inputValue(),"test");
 await click("#proofPay input");await click("#proofPay button");
 await p.waitForSelector('#payStatus:not(:empty)');
 assert.equal(await p.evaluate(()=>isDone("pay-w01-1")),false);
 await p.locator("#payProof").fill("MockMvc GET /api/status = 200. <input id=notreal>");
 await click('#proofPay button');
 assert.equal(await p.locator("#notreal").count(),0);
 await p.waitForSelector('[data-cmd="undo:pay-w01-1"]');
 await esc();
 await p.reload();await p.waitForSelector("#village[data-tile]");
 assert.match(await p.locator("#payProfile").textContent(),/100 \/ 400/);
 for(let i=1;i<6;i++){
   await travel(i);await fit('classroom '+i);
   if(i===2){
      await snap("class");await cmd("lab");await cmd("train:10-20");await cmd("train:80-20");await cmd("train:80-5");
      await fit("AI lab");await snap("model");await cmd("room:2");
   }
   await cmd('talk');await p.waitForSelector('.speech');await cmd("meet:"+i);
   await fit("site "+i);
   const number=await p.locator('#payDialog .taskline').count();assert.equal(number,12);
   if(i===2)await snap('lab');
   await esc();
 }
 await cmd("plan");await fit("plan");
 assert.equal(await p.locator("#payDialog details.week").count(),10);
 assert.equal(await p.locator("#payDialog a.learn-extra").count(),90);
 assert.equal(await p.locator('#payDialog details.week [data-cmd^="task:"]').count(),72);
 assert.equal(await p.locator(".planrow .taskline").count(),18);await snap("plan");
 await cmd("week:18");await cmd("task:pay-w18-4");await fit("task18");await esc();
 await cmd("grass");await p.waitForSelector('#payDialog[open] .stage');
 await fit("battle");await snap("fight");
 await cmd("items");await cmd("menu");assert(await p.locator('[data-cmd="swap"]').isDisabled());await p.keyboard.press("z");await p.waitForSelector('.qa h3');await snap('quiz');
 const pick=async correct=>{
  const idx=await p.evaluate(c=>{
    const words=document.querySelector('.qa h3').textContent,s=PayQuestions.find(q=>q.q===words);
    return [...document.querySelectorAll('.answers button')].findIndex(el=>(el.textContent.trim().slice(2)===s.answer)===c);
  },correct);
  assert(idx>=0);await p.keyboard.press(String(idx+1));await p.waitForSelector("#feedback:not(:empty)");
 };
 await pick(false);await cmd("next");await cmd("items");await cmd("heal");await cmd("strike");await pick(false);await cmd("next");await cmd("strike");await pick(false);assert.match(await p.locator("#feedback").innerText(),/Hết HP/);
 await esc();await cmd("arena");await cmd("battle:review");
 await cmd("strike");await pick(true);await cmd("next");await cmd("strike");await pick(true);await cmd("catch");
 assert.match(await p.locator(".qa").innerText(),/thu phục/);
 await cmd("team");assert.equal(await p.locator('.team button').count(),2);await fit("team");await cmd("partner:"+n);
 await cmd("dex");await fit("dex");await snap("dex");
 assert.equal(await p.locator("#dexGrid button[data-cmd^='species:']").count(),12);
 await cmd("dexpage:1");await cmd("filter:owned");assert.equal(await p.locator(".dexgrid button").count(),2);
 await cmd("filter:all");await p.locator("#lookup").fill("Mewtwo");await cmd("species:150");
 await fit("dex detail");assert.match(await p.locator("#payTitle").innerText(),/Mewtwo/);await esc();
 await cmd("arena");await cmd("battle:2");await cmd("swap");await click(".qa .team button");await cmd("flee");
 await cmd("journal");const download=p.waitForEvent("download");await cmd("report");assert.match((await download).suggestedFilename(),/\.md$/);await cmd("task:pay-w01-1");await cmd("undo:pay-w01-1");await esc();
 await p.reload();await p.waitForSelector("#village[data-tile]");
 assert.match(await p.locator("#payProfile").textContent(),/20 \/ 400/);
 await cmd("options");await fit("settings");const backup=p.waitForEvent('download');await cmd("backup");assert.match((await backup).suggestedFilename(),/\.json$/);await esc();
 const after=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 for(const k of ["done","at","proof","notes","reviews","hrSprint"]){
   for(const field in original[k]||{})assert.deepEqual(after[k][field],original[k][field]);
 }
 await cmd("nv");await p.waitForSelector("#studyModules button");
 await click("#studyModules button");await p.waitForSelector("#planetPanel:not([hidden])");await p.keyboard.press("Escape");await click(".brand");await p.waitForSelector("#village");
 await cmd("guide");await fit("guide");await esc();
 await cmd("story");await fit("story");await esc();
 await p.evaluate(n=>{data.proof["pay-w01-2"]={trainer:n,exp:545};data.done["pay-w01-2"]=1;PayGame.refresh();},n);
 await cmd("plan");await cmd("week:1");await cmd("task:pay-w01-3");await cmd("accept:pay-w01-3");
 await p.locator("#payProof").fill("Temporary test of the evolution threshold");await click("#proofPay input");await click("#proofPay button");
 await p.waitForSelector('[data-cmd="undo:pay-w01-3"]');await p.keyboard.press("Escape");await p.waitForSelector(".evo");await snap("evolution");await esc();
 await p.reload();await p.waitForSelector("#village[data-tile]");assert.match(await p.locator("#steps").innerText(),/Ivysaur|Charmeleon|Wartortle/);

 // This isolated browser context only lives for one viewport.
 await p.evaluate(()=>{for(const t of PayCourse.tasks){data.done[t.id]=1;data.at[t.id]="2027-05-01";} PayGame.refresh();});
 for(let i=0;i<6;i++){
   await cmd("story");await cmd("exam:"+i);
   for(let j=0;j<3;j++){await cmd("strike");await pick(true);if(j<2)await cmd("next");}
   assert.match(await p.locator('#feedback').innerText(),/Đã nhận huy hiệu/);await esc();
 }
 await cmd("story");assert.match(await p.locator('#payTitle').innerText(),/Bảng vàng/);await snap("end");await esc();
 // Extend a fight to round 10, past a region's nine unique prompts.
 if(width===1440){
   await p.evaluate(n=>{
     const second=Number(Object.keys(data.done).find(k=>k.startsWith("pay-catch-")).slice(10));
     for(const trainer of [n,second])data.proof["pay-training-"+trainer]={trainer,exp:2300};
     PayGame.refresh();
   },n);
   await cmd("arena");await cmd("battle:0");
   assert.equal(await p.locator(".allyHP span").innerText(),"4/4");
   for(let j=0;j<10;j++){
     if(j===1){await cmd("items");await cmd("heal");}
     if(j===4){await cmd("swap");await click(".qa .team button");}
     await cmd("strike");await pick(j>=7);
     if(j<9)await cmd("next");
   }
   assert.match(await p.locator("#feedback").innerText(),/Chiến thắng/);await esc();
 }
 assert.deepEqual(errors,[]);
 console.log("PASS",width,"home, stairs, camera, starter, evolution, Pokédex, 6 schools, task receipt, reload, journal, 10 weeks, 18 chapters, defeat, capture, XP, partner, old data, export, NVIDIA, lab, six exams, finale");
 }catch(e){await snap("failure");throw e;}
 await p.close();
 }
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
