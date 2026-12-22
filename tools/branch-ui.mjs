import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const read=file=>fs.readFileSync(fileURLToPath(new URL("../"+file,import.meta.url)),"utf8");
// The picture pack stays on the learner's machine. Blank sheets are enough to test where the branches stand.
const keys=["payai/pictures.json","extension/assets.json"].flatMap(file=>JSON.parse(read(file)).map(([key])=>key));
const blank="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";
const withPack=read("payai/web.js")+`\nPayWeb.loadMap=async()=>{Object.assign(PayMedia,${JSON.stringify(Object.fromEntries(keys.map(key=>[key,blank])))});return true;};`;

export async function checkBranches(browser,origin,artifacts){
 await Promise.all([false,true].map(async art=>{for(const [width,height] of [[1440,900],[1024,768],[390,664],[750,342]]){
  const phone=width===390||height===342,name=`${art?"map":"drawing"}-${width}x${height}`;
  const context=await browser.newContext({viewport:{width,height},isMobile:phone,hasTouch:phone,reducedMotion:"reduce"});
  const page=await context.newPage(),errors=[];
  page.setDefaultTimeout(5000);page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",route=>{
   const url=new URL(route.request().url());
   if(url.origin!==origin)return route.abort();
   return art&&url.pathname.endsWith("/payai/web.js")?route.fulfill({contentType:"text/javascript",body:withPack}):route.continue();
  });
  await page.goto(origin+"/payai/play.html");await page.waitForFunction(()=>gameReady);
  const idle=()=>page.evaluate(()=>navigator.locks.request(STATE_KEY,()=>{}));
  const at=id=>`#window [data-id="${id}"]`;
  const tap=async selector=>{await page.locator(selector).first().click();await idle();};
  const active=()=>page.evaluate(()=>document.activeElement.dataset.id);
  if(art){
   for(const key of ["stairs","toProf"])await tap(`#window [data-action="${key}"]:visible`);
   await tap('#window [data-action="lead:4"]');await page.waitForFunction(()=>inLobby&&!modal.open);
   // Press the bank itself. The plaza stays, the house moves onto its mark and the branches open.
   const [px,py]=await page.evaluate(()=>{const [a,b,,,,h]=plazaBuildings[1];return overhead(a+.5,b-h/32);});
   await page.mouse.click(px,py);
  }else await page.locator('#desk [data-id="r1"]').click();
  await page.waitForFunction(()=>PayTree.opened());await idle();
  if(art){
   const seen=await page.evaluate(()=>{
    const spot=modal.querySelector(".spot").getBoundingClientRect(),sign=modal.querySelector(".sign").getBoundingClientRect(),[a,b,,,w,h,dx]=plazaBuildings[S.area];
    const [left,floor]=overhead(a+.5+dx/16,b),[,roof]=overhead(a,b-h/16);
    return {off:Math.abs(left-spot.left-spot.width/2)+Math.abs(floor-spot.bottom),roof:roof-spot.top,sign:sign.top-floor,hud:getComputedStyle($("hud")).visibility,stage:inLobby};
   });
   assert.ok(seen.off<4&&seen.roof>-3&&seen.sign>=0,name+" the branches grow from the pressed house "+JSON.stringify(seen));
   assert.deepEqual([seen.hud,seen.stage],["hidden",true]);
  }
  assert.equal(await page.locator("#window .limbs>li").count(),3);
  await tap(at("c5"));await tap(at("pay-w05-3"));
  const layout=await page.evaluate(()=>({
   wide:[...document.querySelectorAll("#desk,.inside")].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1).length,
   small:[...modal.querySelectorAll("button")].filter(e=>e.offsetHeight&&(e.offsetHeight<44||e.offsetWidth<44)&&!e.closest(".cap")).map(e=>e.dataset.id),
   under:innerWidth<1240||innerHeight<=530?0:[...modal.querySelectorAll(".knot,.aside,li.picks,.sign")].filter(e=>{const r=e.getBoundingClientRect();return r.top<modal.querySelector(".treeBar").getBoundingClientRect().bottom-1||r.bottom>modal.querySelector(".onward").getBoundingClientRect().top+1;}).length
  }));
  assert.deepEqual(layout,{wide:0,small:[],under:0},name);
  await page.screenshot({path:path.join(artifacts,`payai-branch-${name}.png`)});
  // Guess, run, recall. The answer stays closed until the learner has said how sure they are.
  await tap(at("guess:0"));assert.match(await page.locator("#window .leafBody").innerText(),/Chưa đúng/);
  await tap('#window .leafBody [data-action="leaf:try"]');await tap(at("ran:18"));
  assert.match(await page.locator("#window .leafBody").innerText(),/ít nhất 10 ký tự/);
  await page.fill("#proof","UPDATE 1, rồi 0 dòng <img src=x>");await tap(at("ran:18"));
  await tap(at("l-teach"));assert.equal(await page.isDisabled(at("reveal")),true);
  await page.fill(at("f-teach"),"Đếm lệnh được chấp nhận");await tap(at("sure:1"));
  assert.equal(await page.inputValue(at("f-teach")),"Đếm lệnh được chấp nhận");
  await tap(at("reveal"));await tap(at("recalled:1"));
  assert.match(await page.locator(at("pay-w05-3")).innerText(),/ôn sau 1 ngày/);
  // Escape folds one level at a time. Over the real map the last one closes the dialog.
  for(const id of ["l-teach","pay-w05-3","c5"]){await page.keyboard.press("Escape");await idle();assert.equal(await active(),id,name);}
  await page.keyboard.press("Escape");
  if(!art){assert.equal(await active(),"r1");await page.keyboard.press("Escape");}
  await page.waitForFunction(()=>!modal.open);
  if(art){
   await page.waitForFunction(()=>!shot);
   assert.equal(await page.evaluate(()=>inLobby&&cam.t===defaultScale()),true,name+" the camera comes back");
   // Travel, then a chapter house of that region.
   await page.evaluate(()=>editState(()=>control("campus:3")));await tap('#window [data-action="region:3"]');
   await page.waitForFunction(()=>!modal.open&&!inLobby&&S.area===3);
   await page.evaluate(()=>editState(()=>control("door:"+loc().doors.findIndex(d=>d[2]===1))));
   assert.equal(await page.locator(at("c11")).getAttribute("aria-expanded"),"true");
   await tap(at("r4"));assert.equal(await page.evaluate(()=>S.area),4,name+" the map follows the branch");
   await page.evaluate(()=>closePanel());
  }
  await page.reload();await page.waitForFunction(()=>gameReady);
  assert.deepEqual(await page.evaluate(()=>{const r=S.learning.records["pay-w05-3"];return [r.rep.step,!!r.guess,r.teach,S.proof[18].reason,S.done.size];}),[1,true,"Đếm lệnh được chấp nhận","UPDATE 1, rồi 0 dòng <img src=x>",0]);
  if(width===1440&&!art){
   await tap('#desk [data-id="r1"]');
   const path=[];for(const key of ["ArrowRight","ArrowDown","ArrowRight","ArrowRight","ArrowLeft"]){await page.keyboard.press(key);await idle();path.push(await active());}
   assert.deepEqual(path,["c4","c5","c5","pay-w05-1","c5"]);
   await page.fill("#lookup","khong co gi khop");assert.match(await page.locator("#hits").innerText(),/Chưa thấy/);
   await page.fill("#lookup","DEADLOCK");await tap('#hits [data-action^="go:"]');assert.equal(await page.isVisible("#hits"),false);
   await tap(at("clues"));assert.equal(await page.locator("#window .paper img").count(),0);
   const broken=await page.evaluate(()=>{const bad=[];for(const t of PayCourse.tasks)for(const leaf of ["guess","try","hint","teach","deep"]){PayTree.open(t.id,leaf);if(modal.querySelector(".leafBody").textContent.length<20||/undefined|NaN/.test(modal.querySelector(".sheet").textContent))bad.push(t.id+leaf);}return bad;});
   assert.deepEqual(broken,[]);
   await page.evaluate(()=>{S.learning.records["pay-w05-3"].rep.at="2026-01-02";saveState();closePanel();desk();});
   await tap("#desk .suggest");assert.equal(await page.isVisible(at("f-teach")),true,"a due recall is the first suggestion");
  }
  assert.deepEqual(errors,[],name);
  await context.close();
 }}));
 console.log("PASS PayAI branches grow from the drawing and from the houses on the map, on four screens");
}
