import assert from "node:assert/strict";
import path from "node:path";
import fs from "node:fs";

// Isolated PostgREST double. Never contacts a real project or receives real credentials.
export async function checkCloud(browser,origin,artifacts){
 let row=null,images=null,collision=false;
 const contexts=[],errors=[];
 async function device(width){
  const context=await browser.newContext({viewport:{width,height:844},hasTouch:width<600});
  contexts.push(context);
  const p=await context.newPage();
  p.on("pageerror",e=>errors.push(e.message));p.setDefaultTimeout(5500);
  await context.route("**/*",async route=>{
   const req=route.request(),url=new URL(req.url());
   if(url.origin===origin)return route.continue();
   if(url.host!=="exampleinvalid.supabase.co")return route.abort();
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
   if(req.method()==="GET")return respond(row?[row]:[]);
   if(req.method()==="POST"&&row)return respond({},409);
   if(collision){collision=false;row.revision++;return respond([]);}
   if(row&&url.searchParams.get("revision")!=="eq."+row.revision)return respond([]);
   row=req.postDataJSON();
   return respond([{revision:row.revision}]);
  });
  await p.goto(origin+"/payai/play.html");
  await p.waitForFunction(()=>gameReady);
  return p;
 }
 const click=async(p,k)=>{await p.locator('[data-action="'+k+'"]:visible').last().click();await p.evaluate(()=>navigator.locks.request(STATE_KEY,()=>{}));};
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
  await click(a,"daily");await click(a,"stamp");await a.evaluate(()=>Daily.stamp());await a.keyboard.press("Escape");
  await connect(a);assert.equal(row,null);
  await click(a,"sync-push");await status(a,"Đã đồng bộ");
  assert.equal(row.backup.newtab.days.length,1);
  assert.ok(!JSON.stringify(row).includes("mock@example.invalid"));
  await connect(b);await b.screenshot({path:path.join(artifacts,"supabase-390.png")});
  await click(b,"sync-pull");await status(b,"Đã đồng bộ");await b.keyboard.press("Escape");
  await click(b,"daily");assert.equal(await b.locator('[data-action="stamp"]').isDisabled(),true);
  await b.screenshot({path:path.join(artifacts,"daily-390.png")});
  await b.keyboard.press("Escape");
  await b.evaluate(()=>{completeTask(16,true);hud();});
  await a.evaluate(()=>{completeTask(4,true);hud();});
  await click(a,"sync-now");await status(a,"Đã đồng bộ");
  await click(b,"sync");await click(b,"sync-now");await status(b,"Chọn bản");
  await click(b,"sync-merge");await status(b,"Đã đồng bộ");
  assert.deepEqual(row.backup.newtab.done.sort((x,y)=>x-y),[4,16]);
  assert.equal(row.backup.newtab.days.length,1);
  await click(a,"sync-now");await status(a,"Đã đồng bộ");
  await a.waitForFunction(()=>S.done.size===2);
  collision=true;
  await a.evaluate(()=>{completeTask(5,true);hud();});await click(a,"sync-now");
  await status(a,"vừa thay đổi");
  assert.ok(!row.backup.newtab.done.includes(5)&&await a.evaluate(()=>S.done.has(5)));
  await b.reload();await b.waitForFunction(()=>gameReady);await b.waitForTimeout(850);
  assert.equal(await b.evaluate(()=>S.days.length),1);
  if(process.env.PAYAI_TEST_MEDIA){
   images=JSON.parse(fs.readFileSync(process.env.PAYAI_TEST_MEDIA,"utf8").trim().slice("const PayMedia=".length,-1));
   await click(b,"sync");await click(b,"map-download");await b.waitForSelector("#homepic",{timeout:15000});
   assert.ok(await b.evaluate(()=>withArt&&S.done.size===2));
   images=null;let approved=false;b.once("dialog",dialog=>{approved=true;return dialog.accept();});
   await b.keyboard.press("Escape");await click(b,"settings");await click(b,"sync");await click(b,"map-upload");
   await status(b,"Đã lưu").catch(async e=>{console.log("Map status",await b.locator("#syncStatus").textContent(),!!images,errors);throw e;});
   assert.ok(approved);assert.equal(Object.keys(images).length,25);
  }
  assert.deepEqual(errors,[]);
  console.log("PASS two-device PayAI sync, attendance, merge, concurrent edit, reload and optional map");
 }finally{for(const ctx of contexts)await ctx.close();}
}
