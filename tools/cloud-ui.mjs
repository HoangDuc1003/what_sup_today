import assert from "node:assert/strict";
import path from "node:path";
import fs from "node:fs";

// Isolated PostgREST double. Never contacts a real project or receives real credentials.
export async function checkCloud(browser,origin,artifacts){
 let row=null,images=null,collision=false,lostReply=false,offline=false,downloads=0,writes=0;
 const contexts=[],errors=[];
 async function device(width){
  const context=await browser.newContext({viewport:{width,height:844},hasTouch:width<600});
  contexts.push(context);
  const p=await context.newPage();
  p.on("pageerror",e=>errors.push(e.message));p.setDefaultTimeout(5500);
  await context.route("**/*",async route=>{
   const req=route.request(),url=new URL(req.url());
   if(url.origin===origin)return route.continue();
   if(url.host!=="exampleinvalid.supabase.co"||offline)return route.abort();
   const headers={"access-control-allow-origin":"*","access-control-allow-headers":"*","access-control-allow-methods":"POST, PATCH, GET, OPTIONS"};
   const respond=(data,status=200)=>route.fulfill({status,headers,contentType:"application/json",body:JSON.stringify(data)});
   if(req.method()==="OPTIONS")return respond({});
   if(url.pathname.includes("/auth/v1/token"))return respond({user:{id:"mock-user"},access_token:"mock",refresh_token:"mock",expires_in:3600,token_type:"bearer"});
   if(req.headers().authorization!=="Bearer mock")return respond({},401);
   if(url.pathname.endsWith("/payai_maps")){
    if(req.method()==="GET")return respond(images?[{pack:images}]:[]);
    if(req.method()==="PATCH"&&!images)return respond([]);
    images=req.postDataJSON().pack;
    return req.method()==="PATCH"?respond([{user_id:"mock-user"}]):route.fulfill({status:204,headers});
   }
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
  await p.goto(origin+"/payai/play.html");
  await p.waitForFunction(()=>gameReady);
  return p;
 }
 const click=async(p,k)=>{await p.locator('[data-action="'+k+'"]:visible').last().click();await p.evaluate(()=>navigator.locks.request(STATE_KEY,()=>{}));};
 const close=async p=>{await p.keyboard.press("Escape");await p.waitForFunction(()=>!modal.open);};
 const status=(p,phrase)=>p.waitForFunction(t=>document.querySelector("#syncStatus")?.innerText.includes(t),phrase);
 async function connect(p){
  await click(p,"sync");
  await p.fill("#cloudUrl","https://exampleinvalid.supabase.co");
  await p.fill("#cloudKey",["sb","publishable","invalid","test","fixture"].join("_"));
  await p.fill("#cloudEmail","mock@example.invalid");
  await p.fill("#cloudPass","mock");
  await p.click("#cloudForm button");
  await status(p,"Chọn bản");
 }
 try{
  const a=await device(1280),b=await device(390);
  await click(a,"daily");await click(a,"stamp");await a.evaluate(()=>Daily.stamp());await close(a);
  await connect(a);assert.equal(row,null);
  await click(a,"sync-push");await status(a,"Đã đồng bộ");
  assert.equal(row.backup.newtab.days.length,1);
  assert.ok(!JSON.stringify(row).includes("mock@example.invalid"));
  await connect(b);await b.screenshot({path:path.join(artifacts,"supabase-390.png")});
  await click(b,"sync-pull");await status(b,"Đã đồng bộ");await close(b);
  await click(b,"daily");assert.equal(await b.locator('[data-action="stamp"]').isDisabled(),true);
  await b.screenshot({path:path.join(artifacts,"daily-390.png")});
  await close(b);
  await b.evaluate(()=>{completeTask(16,true);hud();});
  await a.evaluate(()=>{completeTask(4,true);hud();});
  await click(a,"sync-now");await status(a,"Đã đồng bộ");
  await click(b,"sync");await click(b,"sync-now");await status(b,"Chọn bản");
  await click(b,"sync-merge");await status(b,"Đã đồng bộ");
  assert.deepEqual(row.backup.newtab.done.sort((x,y)=>x-y),[4,16]);
  assert.equal(row.backup.newtab.days.length,1);
  await click(a,"sync-now");await status(a,"Đã đồng bộ");
  await a.waitForFunction(()=>S.done.size===2);
  // An idle check and a one-sided edit read the revision only. A lost reply is not a conflict.
  const note=(p,id,text)=>p.evaluate(([id,text])=>editState(()=>{(S.learning.records[id]??={}).note=text;saveState();}),[id,text]);
  const notes=()=>Object.fromEntries(["csv","race","regex"].map(id=>[id,row.backup.newtab.learning.records[id]?.note]));
  const read=downloads,written=writes;
  await click(a,"sync-now");await status(a,"Đã đồng bộ");
  assert.deepEqual([downloads,writes],[read,written]);
  await note(a,"csv","Mẫu gốc");await click(a,"sync-now");await status(a,"Đã đồng bộ");
  lostReply=true;await note(a,"csv","Mẫu gốc có dấu phẩy");await click(a,"sync-now");await status(a,"Chưa đồng bộ được");
  assert.equal(downloads,read);
  await note(a,"csv","Mẫu gốc có dấu phẩy.");await click(a,"sync-now");await status(a,"Đã đồng bộ");
  assert.equal(await a.locator('[data-action="sync-push"]').count(),0);assert.equal(notes().csv,"Mẫu gốc có dấu phẩy.");
  // Both devices edit: each text is compared, one-sided edits are taken whole and two edits are joined.
  await click(b,"sync-now");await status(b,"Đã đồng bộ");await b.waitForFunction(()=>S.learning.records.csv?.note);
  await note(b,"csv","Mẫu gốc có dấu phẩy. Điện thoại <img src=x>");await note(b,"race","Chỉ điện thoại");
  await click(b,"sync-now");await status(b,"Đã đồng bộ");
  await note(a,"csv","Mẫu gốc có dấu phẩy. Máy tính");await note(a,"regex","Chỉ máy tính");
  await click(a,"sync-now");await status(a,"Chọn bản");
  const rows=await a.locator(".change").allInnerTexts();
  assert.equal(rows.length,3);assert.ok(rows.some(t=>t.includes("giữ cả hai")&&t.includes("Điện thoại <img src=x>")));
  assert.deepEqual(await a.locator(".change mark").allInnerTexts(),["Máy tính","Điện thoại <img src=x>","Chỉ máy tính","Chỉ điện thoại"]);
  assert.equal(await a.locator(".change img").count(),0);
  await a.screenshot({path:path.join(artifacts,"supabase-compare-1280.png")});
  await click(a,"sync-merge");await status(a,"Đã đồng bộ");
  const merged={csv:"Mẫu gốc có dấu phẩy. Máy tính\n——\nMẫu gốc có dấu phẩy. Điện thoại <img src=x>",race:"Chỉ điện thoại",regex:"Chỉ máy tính"};
  assert.deepEqual(notes(),merged);
  await click(b,"sync-now");await status(b,"Đã đồng bộ");await b.waitForFunction(()=>S.learning.records.regex?.note);
  // The replaced copies stay on this device. Restoring one reaches the store like any other edit.
  await click(a,"history");
  assert.deepEqual((await a.locator('#window [data-action^="version:"] small').allInnerTexts()).slice(0,2).map(t=>t.split(" · ")[0]),["Supabase trước khi gộp","Máy này trước khi gộp"]);
  await a.locator('#window [data-action^="version:"]').nth(1).click();await a.waitForSelector('[data-action="restore-ok"]');
  await a.screenshot({path:path.join(artifacts,"history-1280.png")});
  await click(a,"restore-ok");await click(a,"sync");await click(a,"sync-now");await status(a,"Đã đồng bộ");
  assert.deepEqual(notes(),{csv:"Mẫu gốc có dấu phẩy. Máy tính",race:undefined,regex:"Chỉ máy tính"});
  await click(a,"history");await a.locator('#window [data-action^="version:"]').first().click();await click(a,"restore-ok");
  await click(a,"sync");await click(a,"sync-now");await status(a,"Đã đồng bộ");assert.deepEqual(notes(),merged);
  await click(b,"sync-now");await status(b,"Đã đồng bộ");
  assert.deepEqual(await b.evaluate(()=>[S.done.size,S.days.length,S.xp]),await a.evaluate(()=>[S.done.size,S.days.length,S.xp]));
  // The stored copy is gone while this device believes it is up to date: starting again must send it.
  // A count that restarted at 1 could meet the number another device still remembers.
  row=null;await click(a,"sync-now");await status(a,"Chọn bản");await click(a,"sync-push");await status(a,"Đã đồng bộ");
  assert.ok(row?.revision>1e9);assert.deepEqual(notes(),merged);
  await click(b,"sync-now");await status(b,"Đã đồng bộ");
  collision=true;
  await a.evaluate(()=>{completeTask(5,true);hud();});await click(a,"sync-now");
  await status(a,"vừa thay đổi");
  assert.ok(!row.backup.newtab.done.includes(5)&&await a.evaluate(()=>S.done.has(5)));
  // Opened without a network and with an expired token: the account is kept, no new login is asked.
  await b.evaluate(()=>{const key=Object.keys(localStorage).find(k=>k.startsWith("payai-auth-v1")),session=JSON.parse(localStorage[key]);session.expires_at=1;localStorage[key]=JSON.stringify(session);});
  offline=true;await b.reload();await b.waitForFunction(()=>gameReady);await click(b,"sync");
  assert.equal(await b.locator("#cloudForm").count(),0);
  await b.evaluate(()=>{const key=Object.keys(localStorage).find(k=>k.startsWith("payai-auth-v1")),session=JSON.parse(localStorage[key]);session.expires_at=Date.now()/1000+3600;localStorage[key]=JSON.stringify(session);});
  offline=false;await b.reload();await b.waitForFunction(()=>gameReady);await b.waitForTimeout(850);
  assert.equal(await b.evaluate(()=>S.days.length),1);
  if(process.env.PAYAI_TEST_MEDIA){
   images=JSON.parse(fs.readFileSync(process.env.PAYAI_TEST_MEDIA,"utf8").trim().slice("const PayMedia=".length,-1));
   await click(b,"sync");await click(b,"map-download");await b.waitForSelector("#homepic",{timeout:15000});
   assert.ok(await b.evaluate(()=>withArt&&S.done.size===2));
   images=null;let approved=false;b.once("dialog",dialog=>{approved=true;return dialog.accept();});
   await close(b);await click(b,"settings");await click(b,"sync");await click(b,"map-upload");
   await status(b,"Đã lưu").catch(async e=>{console.log("Map status",await b.locator("#syncStatus").textContent(),!!images,errors);throw e;});
   assert.ok(approved);assert.equal(Object.keys(images).length,25);
  }
  // A copy saved before an update lacks the newer fields. It is still listed and opens.
  await b.evaluate(()=>{const {learning,...old}=packed();keepVersion("Trước khi cập nhật",JSON.stringify(old));control("history");});
  await b.locator('#window [data-action^="version:"]',{hasText:"Trước khi cập nhật"}).click();await b.waitForSelector('[data-action="restore-ok"]');
  assert.deepEqual(errors,[]);
  console.log("PASS two-device PayAI sync, revision check, lost reply, note comparison, merge, older copies, attendance, offline start and optional map",{downloads,writes});
 }finally{for(const ctx of contexts)await ctx.close();}
}
