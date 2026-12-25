"use strict";
// Opens a real Chrome new tab with the packed extension in a throwaway profile. Needs Playwright, see README.
const assert=require("node:assert/strict"),fs=require("node:fs"),os=require("node:os"),path=require("node:path"),{createRequire}=require("node:module");
const modules=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const {chromium}=modules?createRequire(path.join(modules,"_.cjs"))("playwright"):require("playwright");
(async()=>{
 const work=fs.mkdtempSync(path.join(os.tmpdir(),"payai-newtab-")),out=require("./build-extension.cjs").build(path.join(work,"dist"),undefined);
 const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,extra=JSON.parse(process.env.PLAYWRIGHT_CHROMIUM_ARGS||"[]");
 const open=()=>chromium.launchPersistentContext(path.join(work,"profile"),{headless:true,...(executablePath?{executablePath}:{channel:"chromium"}),ignoreDefaultArgs:["--disable-extensions"],
  args:[...extra,"--disable-features=DisableLoadExtensionCommandLineSwitch","--load-extension="+out]});
 const errors=[];let context=await open();
 try{
  const tab=async()=>{const p=await context.newPage();p.on("pageerror",e=>errors.push(e.message));p.on("console",m=>{if(m.type()==="error")errors.push(m.text());});await p.goto("chrome://newtab/");await p.waitForSelector("#day",{timeout:8000});return p;};
  let p=await tab();
  assert.match(await p.evaluate(()=>location.href),/^chrome-extension:\/\/[a-p]{32}\/play\.html/);
  await p.fill("#newName","Mua sạc");await p.press("#newName","Enter");await p.waitForFunction(()=>document.querySelector(".tasks").innerText.includes("Mua sạc"));
  await p.goto(p.url().split("#")[0]+"#C1.1");
  await p.locator("[data-tick]").first().check();await p.fill("#proof","thử trên tab mới");await p.evaluate(()=>navigator.locks.request(Store.KEY,()=>{}));
  await context.close();context=await open();p=await tab();
  assert.ok((await p.locator(".tasks").innerText()).includes("Mua sạc"));await p.goto(p.url().split("#")[0]+"#C1.1");
  assert.equal(await p.inputValue("#proof"),"thử trên tab mới");assert.equal(await p.locator("[data-tick]:checked").count(),1);
  assert.deepEqual(errors,[]);console.log("PASS new tab opens PayAI and keeps what was written after Chrome restarts");
 }finally{await context.close();fs.rmSync(work,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exitCode=1;});
