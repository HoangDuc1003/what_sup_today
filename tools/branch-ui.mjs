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
  const context=await browser.newContext({viewport:{width,height},isMobile:phone,hasTouch:phone,deviceScaleFactor:phone?3:1,reducedMotion:"reduce"});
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
  const lesson=(art?"#window .field .node":"#window .knot")+'[data-id="pay-w05-3"]';
  if(art){
   for(const key of ["stairs","toProf"])await tap(`#window [data-action="${key}"]:visible`);
   await tap('#window [data-action="lead:4"]');await page.waitForFunction(()=>inLobby&&!modal.open);
   // Press the bank itself: its region opens at once.
   const [px,py]=await page.evaluate(()=>{const [a,b,,,,h]=plazaBuildings[1];return overhead(a+.5,b-h/32);});
   await page.mouse.click(px,py);await page.waitForFunction(()=>!inLobby&&S.area===1);await idle();
   // Twelve lessons stand on their tiles on every map, and nothing covers one.
   assert.deepEqual(await page.evaluate(()=>{
    const bad=[];
    for(const r of [0,2,3,4,5,1]){
     changeRegion(r);const coins=[...document.querySelectorAll("#tags .node")],dots=parseFloat(document.body.style.getPropertyValue("--px"))*devicePixelRatio;
     if(Math.abs(dots-Math.round(dots))>.01)bad.push(r+": "+dots+" screen dots to a sprite pixel");
     if(coins.length!==12)bad.push(r+": "+coins.length);
     for(const e of coins){
      const q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,[a,b]=loc().nodes[e.dataset.at],[u,v]=overhead(a+.5,b+.5);
      if(Math.hypot(x-u,y-v)>4||q.width<24||!e.contains(document.elementFromPoint(x,y)))bad.push(e.title);
     }
    }
    return bad;
   }),[],name);
   // The coin in yellow corners is this region's first lesson in the shared list of next steps.
   const [marked,first]=await page.evaluate(()=>[document.querySelector("#tags .node.next")?.dataset.id,nextSteps().map(n=>n.action.split(":")[1]).find(id=>PayStudy.tasks.get(id)?.site===S.area)]);
   assert.equal(marked,first,name);
   // The house is the root of its branch.
   const [hx,hy]=await page.evaluate(()=>{const [a,b,,h]=loc().doors[1];return overhead(a+.5,b-h/2);});
   await page.mouse.click(hx,hy);
  }else await page.locator('#desk [data-id="r1"]').click();
  await page.waitForFunction(()=>PayTree.opened());await idle();
  if(art){
   assert.equal(await page.locator(at("c5")).getAttribute("aria-expanded"),"true",name);
   assert.equal(await page.locator("#window .slate .knot").count(),4);
   assert.equal(await page.evaluate(()=>getComputedStyle($("hud")).visibility),"hidden");
  }else{assert.equal(await page.locator("#window .limbs>li").count(),3);await tap(at("c5"));}
  await tap(lesson);
  const steps=await page.evaluate(()=>[...modal.querySelectorAll(".kid,.stem")].map(e=>[e.textContent,e.querySelectorAll(".lv .on").length]));
  assert.equal(steps.length,6);["Đoán thử","Xem mẫu","Tự làm","Kiểm chứng","Giảng lại","Đào sâu"].forEach((step,i)=>assert.ok(steps[i][0].includes(`${i+1}. ${step}`)));
  assert.deepEqual(steps.map(([,lit])=>lit),[1,1,2,3,3,4],"from easy to hard");
  assert.equal(await page.locator("#window .disc .icon").count(),6);assert.equal(await page.locator('.px [fill="undefined"]').count(),0,"every letter of a sprite has a colour");
  assert.deepEqual(await page.evaluate(()=>[...modal.querySelectorAll(".lv svg")].filter(e=>{const dots=e.getBoundingClientRect(),name=e.closest(".lv").parentElement.getBoundingClientRect();return dots.height>20||dots.top<name.top-1||dots.bottom>name.bottom+1;}).map(e=>e.parentElement.textContent)),[],name+" the dots stand beside their step");
  if(art)assert.deepEqual(await page.evaluate(()=>{
   const box=e=>e.getBoundingClientRect(),hit=(p,q)=>Math.min(p.right,q.right)-Math.max(p.left,q.left)>1&&Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top)>1;
   const parts=[...modal.querySelectorAll(".kid")].map(k=>[...k.children].map(box)),edge=[...modal.querySelectorAll(".treeBar>*,.cap button,.slate,.node[aria-expanded=true]")].map(box);
   return parts.flatMap((p,i)=>[...p.some(q=>q.left<0||q.top<0||q.right>innerWidth||q.bottom>innerHeight||edge.some(e=>hit(q,e)))?["edge "+i]:[],...parts.slice(i+1).flatMap((o,j)=>p.some(q=>o.some(r=>hit(q,r)))?[i+"-"+(i+j+1)]:[])]);
  }),[],name+" the six steps stand clear of each other and of the bars");
  const layout=await page.evaluate(()=>({
   wide:[...document.querySelectorAll("#desk,.inside,.slate")].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1).length,
   small:[...modal.querySelectorAll("button")].filter(e=>e.offsetHeight&&(e.offsetHeight<44||e.offsetWidth<44)&&!e.closest(".cap,.field")).map(e=>e.dataset.id),
   under:document.querySelector("#window.real")||innerWidth<1240||innerHeight<=530?0:[...modal.querySelectorAll(".knot,.aside,li.picks")].filter(e=>{const r=e.getBoundingClientRect();return r.top<modal.querySelector(".treeBar").getBoundingClientRect().bottom-1||r.bottom>modal.querySelector(".onward").getBoundingClientRect().top+1;}).length
  }));
  assert.deepEqual(layout,{wide:0,small:[],under:0},name);
  await page.screenshot({path:path.join(artifacts,`payai-branch-${name}.png`)});
  // Guess, run, recall. The answer stays closed until the learner has said how sure they are.
  const share=()=>page.evaluate(()=>PayTree.share(PayStudy.tasks.get("pay-w05-3")));
  await tap(at("l-guess"));await tap(at("guess:0"));assert.match(await page.locator("#window .leafBody").innerText(),/Chưa đúng/);
  assert.equal(await share(),25);
  for(const step of ["build","verify"])await tap(`#window .leafBody [data-action="leaf:${step}"]`);
  await tap(at("ran:18"));
  assert.match(await page.locator("#window .leafBody").innerText(),/ít nhất 10 ký tự/);
  await page.fill("#proof","UPDATE 1, rồi 0 dòng <img src=x>");await tap(at("ran:18"));assert.equal(await share(),75);
  await tap(at("l-teach"));assert.equal(await page.isDisabled(at("reveal")),true);
  await page.fill(at("f-teach"),"Đếm lệnh được chấp nhận");await tap(at("sure:1"));
  assert.equal(await page.inputValue(at("f-teach")),"Đếm lệnh được chấp nhận");
  await tap(at("reveal"));await tap(at("recalled:1"));
  assert.match(await page.locator(art?"#window .slate>.mark":lesson).innerText(),/ôn sau 1 ngày/);
  assert.equal(await share(),100);
  if(art)assert.match(await page.locator(lesson).getAttribute("class"),/gold/);
  // Escape folds one level at a time. Over the real map the last one closes the dialog.
  for(const id of ["l-teach","pay-w05-3",...art?[]:["c5"]]){await page.keyboard.press("Escape");await idle();assert.equal(await active(),id,name);}
  await page.keyboard.press("Escape");
  if(!art){assert.equal(await active(),"r1");await page.keyboard.press("Escape");}
  await page.waitForFunction(()=>!modal.open);
  if(art){
   await page.waitForFunction(()=>!shot);
   assert.equal(await page.evaluate(()=>!inLobby&&cam.t===defaultScale()),true,name+" the camera comes back");
   assert.equal(await page.locator('#tags .node.gold').getAttribute("data-id"),"pay-w05-3");
   // Another region, then a lesson straight from its coin. A link to a lesson elsewhere takes the map along.
   await page.evaluate(()=>editState(()=>control("region:3")));await tap('#tags [data-id="pay-w11-2"]');
   assert.equal(await page.locator("#window .kid").count(),6);
   await page.evaluate(()=>editState(()=>control("go:pay-w14-1")));assert.equal(await page.evaluate(()=>S.area),4,name+" the map follows the branch");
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
   const broken=await page.evaluate(()=>{const bad=[];for(const t of PayCourse.tasks)for(const leaf of ["guess","hint","build","verify","teach","deep"]){PayTree.open(t.id,leaf);if(modal.querySelector(".leafBody").textContent.length<20||/undefined|NaN/.test(modal.querySelector(".sheet").textContent))bad.push(t.id+leaf);}return bad;});
   assert.deepEqual(broken,[]);
   await page.evaluate(()=>{S.learning.records["pay-w05-3"].rep.at="2026-01-02";saveState();closePanel();desk();});
   await tap("#desk .suggest");assert.equal(await page.isVisible(at("f-teach")),true,"a due recall is the first suggestion");
  }
  assert.deepEqual(errors,[],name);
  await context.close();
 }}));
 console.log("PASS PayAI branches, lessons and six steps from easy to hard on the six maps and on the drawing, on four screens");
}
