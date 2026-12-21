// Two isolated profiles. Intercept the only external module, keep the row in memory.
import assert from "node:assert/strict";
import path from "node:path";

const fakeModule=`
export function createClient(){
  return {auth:{getSession:async()=>({data:{session:{user:{id:"test",email:"demo@example.org"}}}})},
    from(table){
      const filters={};
      let op="read",value;
      const send=()=>window.fixtureDb({table,op,filters,value});
      return {select(){return op==="read"?this:send()},eq(k,v){filters[k]=v;return this},
        maybeSingle:send,insert(v){op="insert";value=v;return this},update(v){op="update";value=v;return this}};
    }};
}`;

export async function checkDevices(browser,origin,artifacts){
  const errors=[],key="hoang-backend-tracker-v2";
  let row=null,writes=0;
  const db=({table,op,filters,value})=>{
    assert.equal(table,"skill_universe_progress");
    assert.equal(filters.user_id||value?.user_id,"test");
    if(op==="read")return {data:row};
    if(op==="insert"&&row)return {error:{code:"23505"}};
    if(op==="update"&&filters.updated_at!==row?.updated_at)return {data:[]};
    writes++;row=value;return {data:[{user_id:"test"}]};
  };
  async function create(width,cloud){
    const context=await browser.newContext({viewport:{width,height:850},timezoneId:"Asia/Ho_Chi_Minh",
      reducedMotion:"reduce",isMobile:width<500,hasTouch:width<500});
    await context.exposeFunction("fixtureDb",db);
    await context.route("**/*",route=>{
      const url=route.request().url();
      if(new URL(url).origin===origin)return route.continue();
      if(cloud&&url==="https://esm.sh/@supabase/supabase-js@2")
        return route.fulfill({body:fakeModule,contentType:"application/javascript",headers:{"Access-Control-Allow-Origin":"*"}});
      return route.abort();
    });
    await context.addInitScript(({width,key,cloud})=>{
      if(localStorage.getItem(key))return;
      const pc=width>500;
      localStorage.setItem(key,JSON.stringify({schemaVersion:2,mode:pc?"nab":"nvidia",
        intensity:pc&&!cloud?"chuan":"hardcore",intensityAt:pc?"2026-12-10T08:00:00Z":"2026-12-13T08:00:00Z",
        notes:{[pc?"2026-12-11":"2026-12-12"]:pc?"pc":"phone"},done:pc?{"w04-lambda":1}:{}}));
      if(cloud)localStorage.setItem("hoang-skill-supabase-config-v1",JSON.stringify({
        url:"https://fixture.supabase.co",key:"sb_publishable_test",email:"demo@example.org"}));
    },{width,key,cloud});
    const page=await context.newPage();
    page.setDefaultTimeout(7000);
    page.on("pageerror",e=>errors.push(String(e)));
    await page.clock.setFixedTime(new Date("2026-12-13T09:00:00+07:00"));
    await page.goto(origin+"/classic.html#nvidia");
    await page.waitForSelector("#timeline .hr-item");
    assert.equal(await page.locator("#intensityBtn,#modeBtn,[data-act=set-intensity]").count(),0);
    assert.equal(await page.evaluate(()=>data.mode+" "+data.intensity),"nvidia hardcore");
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
    if(cloud)await synced(page);
    else assert.equal(await page.locator("#deviceBtn").innerText(),"Chỉ máy này");
    return page;
  }
  const synced=p=>p.waitForFunction(()=>document.getElementById("deviceBtn").textContent==="Đã đồng bộ");
  const tasks=p=>p.locator("#timeline .hr-item").evaluateAll(xs=>xs.map(x=>x.dataset.hrTask));
  async function details(page,shot=false){
    await page.click("#deviceBtn");
    await page.locator("#devices summary").first().click();
    if(shot)await page.screenshot({path:path.join(artifacts,"mobile-device.png")});
    const info=await page.evaluate(()=>[document.getElementById("deviceCode").textContent,
      document.getElementById("deviceTasks").textContent,state.view]);
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.evaluate(()=>state.view),info[2]);
    assert.ok(await page.locator("#devices").evaluate(d=>d.scrollWidth<=d.clientWidth+1));
    await page.click("#deviceClose");
    return info;
  }
  async function pull(page){
    await page.click("#deviceBtn");
    await page.click("#devicePull");
    await synced(page);
    await page.click("#deviceClose");
  }
  const pc=await create(1440,false),phone=await create(360,false);
  assert.deepEqual(await tasks(pc),await tasks(phone));
  assert.deepEqual(await details(pc),await details(phone,true));
  assert.equal(await pc.evaluate(()=>data.done["w04-lambda"]),1);
  await pc.reload();assert.deepEqual(await details(pc),await details(phone));
  // User-facing JSON transfer with an older exported profile and both local notes.
  await phone.click("#deviceBtn");
  await phone.locator("#devices summary").nth(1).click();
  const chosen=phone.waitForEvent("filechooser");
  await phone.click("#deviceImport");
  const backup=await pc.evaluate(()=>({version:2,data:{...data,mode:"nab",intensity:"chuan",intensityAt:"2027-01-01T00:00:00Z"}}));
  await (await chosen).setFiles({name:"pc.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(backup))});
  await phone.waitForFunction(()=>data.done["w04-lambda"]===1);
  assert.equal(await phone.evaluate(()=>data.mode+" "+data.intensity),"nvidia hardcore");
  assert.deepEqual(await phone.evaluate(()=>data.notes),{"2026-12-11":"pc","2026-12-12":"phone"});
  assert.deepEqual(await details(pc),await details(phone));
  await phone.reload();
  assert.deepEqual(await tasks(pc),await tasks(phone));
  // Synthetic practice only, no online judge result. Check that answers appear after closure.
  await phone.locator("#timeline [data-hr=start]").first().click();
  await phone.waitForSelector("#hrLog[open]");
  assert.equal(await phone.locator("#hrLog [data-lesson]").count(),0);
  await phone.clock.setFixedTime(new Date("2026-12-13T10:01:00+07:00"));
  await phone.locator("#hrLog form").evaluate(form=>{
    for(const field of form.elements){
      const v=/^result/.test(field.name)?"local":({novelty:"new",level:"0",cause:"none",proof:"Synthetic practice only"})[field.name];
      if(v)field.value=v;
    }
    form.requestSubmit();
  });
  await phone.waitForSelector("#hrLog .hr-lessons");
  assert.ok(await phone.locator("#hrLog [data-lesson]").count()>0);
  assert.equal(await phone.locator("#hrLog .hr-lessons details[open]").count(),0);
  assert.equal(await phone.locator("#hrLog .hr-transfer").count(),1);
  await phone.locator("#hrLog .hr-lessons details").evaluateAll(ds=>ds.forEach(d=>d.open=true));
  await phone.locator("#hrLog .hr-lessons pre").first().scrollIntoViewIfNeeded();
  await phone.screenshot({path:path.join(artifacts,"mobile-cards.png")});
  assert.ok(await phone.locator("#hrLog").evaluate(d=>d.scrollWidth<=d.clientWidth+1));
  // A late start should retain prior lessons without adding or pre-solving tasks.
  await pc.clock.setFixedTime(new Date("2026-12-14T09:00:00+07:00"));
  await pc.reload();
  const before=await pc.evaluate(key=>localStorage.getItem(key),key);
  await pc.click("[data-roadmap=open]");
  const prior='[data-roadmap=select][data-roadmap-id="2026-12-13"]';
  const challenge=pc.locator("#hrRoadmap .hr-roadmap-day [data-mini=choose]");
  await challenge.locator(":scope > summary").click();
  await challenge.locator("details summary").click();
  assert.equal(await challenge.locator(".hr-reply").innerText(),"");
  await challenge.locator("[data-choice='1']").click();
  assert.match(await challenge.locator(".hr-reply").innerText(),/^Đúng/);
  assert.equal(await challenge.locator("button:disabled").count(),3);
  assert.equal(await pc.locator(".hr-roadmap-followup .hr-mini").count(),3);
  await pc.click(prior);
  await pc.click(".hr-archive > summary");
  assert.ok(await pc.locator(".hr-archive [data-lesson]").count()>0);
  assert.equal(await pc.locator(".hr-archive [data-lesson=complement]").count(),0,"pending drill stays sealed");
  assert.equal(await pc.evaluate(key=>localStorage.getItem(key),key),before);
  await pc.keyboard.press("Escape");
  await pc.locator("#timeline [data-hr=start]").first().click();
  await pc.waitForSelector("#hrLog[open]");
  assert.match(await pc.locator("#hrLog").innerText(),/12′ C\+\+.*6,9,12,15/,"the V3 technical prompt stays visible after lessons are locked");
  assert.equal(await pc.locator("#hrLog [data-lesson]").count(),0);
  await pc.locator("#hrLog [data-hr=close]").click();
  await pc.click("[data-roadmap=open]");
  assert.equal(await pc.locator("#hrRoadmap [data-roadmap=select]").count(),0,"no browsing lessons mid-run");
  assert.equal(await pc.locator("#hrRoadmap .hr-archive,#hrRoadmap [data-lesson],#hrRoadmap .hr-mini").count(),0);
  assert.equal(writes,0);
  await pc.context().close();await phone.context().close();
  console.log("PASS offline profiles, same tasks, old preferences, keyboard, post-session cards");
  const a=await create(1440,true),b=await create(375,true);
  await pull(a);
  assert.deepEqual(await a.evaluate(()=>data.notes),{"2026-12-11":"pc","2026-12-12":"phone"});
  assert.equal(await b.evaluate(()=>data.done["w04-lambda"]),1);
  assert.deepEqual(await details(a),await details(b));
  const initial=await tasks(a);
  await b.context().setOffline(true);
  await b.evaluate(()=>setOff(state.view,false,true));
  await b.waitForFunction(()=>document.getElementById("deviceBtn").textContent==="Ngoại tuyến");
  assert.equal(await a.evaluate(()=>!!data.off["2026-12-13"]),false);
  await b.context().setOffline(false);
  await synced(b);await pull(a);
  assert.equal(await a.evaluate(()=>!!data.off["2026-12-13"]),true);
  assert.deepEqual(await tasks(a),await tasks(b));
  assert.notDeepEqual(await tasks(a),initial);
  await a.clock.setFixedTime(new Date("2026-12-13T10:05:00+07:00"));
  await a.evaluate(()=>setOff(state.view,false,false));
  await synced(a);await pull(b);
  assert.deepEqual(await tasks(b),initial);
  await b.reload();await synced(b);
  assert.deepEqual(await details(a),await details(b));
  const last=writes;await pull(a);await pull(b);
  assert.equal(writes,last,"idle reads cause no further writes");
  const beforeMismatch=writes;
  await b.evaluate(()=>{
    const key="hoang-skill-supabase-config-v1";
    const cfg=JSON.parse(localStorage.getItem(key));
    localStorage.setItem(key,JSON.stringify({...cfg,email:"another@example.org"}));
  });
  await b.reload();
  await b.waitForFunction(()=>document.getElementById("deviceBtn").textContent==="Kiểm tra");
  assert.equal(writes,beforeMismatch);
  assert.deepEqual(errors,[]);
  await a.context().close();await b.context().close();
  console.log("PASS mock cloud merge, offline day off, online recovery, undo, reload and no repeated writes");
}
