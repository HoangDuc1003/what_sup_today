// Optional browser verification; no runtime dependency is added to the static app.
// Install Playwright separately, then: node tools/check-roadmap-ui.mjs
import assert from "node:assert/strict";
import {checkCloud} from "./cloud-ui.mjs";
import {checkExplore} from "./explore-ui.mjs";
import {checkBranches} from "./branch-ui.mjs";
import {checkPayFocus} from "./pay-focus-ui.mjs";
import {checkDevices} from "./device-checks.mjs";
import {checkExamUI} from "./exam-ui-checks.mjs";
import {checkV4UI} from "./v4-ui-checks.mjs";
import {checkQuickLog} from "./quick-log-ui-checks.mjs";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import {createRequire} from "node:module";
import {fileURLToPath} from "node:url";

const root=fileURLToPath(new URL("..",import.meta.url));
const require=createRequire(import.meta.url);
let playwright;
try{playwright=require("playwright");}
catch(error){
  const modules=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
  if(!modules)throw new Error("Playwright is needed only for this optional UI check. Install it outside the app or provide the test runtime.",{cause:error});
  playwright=createRequire(path.join(modules,"__roadmap_test__.cjs"))("playwright");
}
const artifacts=process.env.HR_UI_ARTIFACT_DIR||fs.mkdtempSync(path.join(os.tmpdir(),"oa-roadmap-ui-"));
fs.mkdirSync(artifacts,{recursive:true});
const server=http.createServer((req,res)=>{
  const relative=decodeURIComponent(new URL(req.url,"http://localhost").pathname).replace(/^\/+/,"")||"index.html";
  const file=path.resolve(root,relative==="classic.html"?"tests/fixtures/classic.html":relative);
  if(!file.startsWith(root)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404).end();return;}
  const type={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml",".json":"application/json"}[path.extname(file)];
  res.writeHead(200,{"Content-Type":type||"application/octet-stream","Cache-Control":"no-store"});
  fs.createReadStream(file).pipe(res);
});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const origin="http://127.0.0.1:"+server.address().port;
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
const args=process.env.PLAYWRIGHT_CHROMIUM_ARGS?JSON.parse(process.env.PLAYWRIGHT_CHROMIUM_ARGS):[];
let browser;
try{browser=await playwright.chromium.launch({headless:true,args,...executablePath?{executablePath}:{}});}
catch(error){await new Promise(resolve=>server.close(resolve));throw error;}
const failures=[];
const key="hoang-backend-tracker-v2";
try{
  for(const viewport of [{width:1280,height:900},{width:1025,height:769},{width:375,height:812}]){
    const context=await browser.newContext({viewport,timezoneId:"Asia/Ho_Chi_Minh",reducedMotion:"reduce"});
    // Isolated context and local server; never read or write the learner's browser.
    await context.route("**/*",route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
    await context.addInitScript(({key})=>{
      const RealDate=Date,fixed=RealDate.parse("2026-12-13T09:00:00+07:00");
      globalThis.Date=class extends RealDate{
        constructor(...args){super(...(args.length?args:[fixed]));}
        static now(){return fixed;}
      };
      if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({schemaVersion:2,mode:"nvidia",modeAt:"2026-12-13T01:00:00.000Z"}));
    },{key});
    const page=await context.newPage();
    const errors=[];
    page.on("pageerror",error=>errors.push(error.message));
    await page.goto(origin+"/classic.html#nvidia",{waitUntil:"networkidle"});
    await page.waitForSelector("[data-roadmap=open]");
    const before=await page.evaluate(key=>localStorage.getItem(key),key);
    const geometry=await page.evaluate(()=>({
      viewport:innerWidth,width:document.documentElement.scrollWidth,
      topbar:document.querySelector(".topbar")?.getBoundingClientRect().height||0,
      firstTask:document.querySelector("#timeline .hr-item")?.getBoundingClientRect().top
    }));
    assert.ok(geometry.width<=viewport.width+1,"no horizontal document overflow");
    assert.ok(geometry.firstTask<viewport.height,"first task stays in the first viewport");
    await page.click("[data-roadmap=open]");
    await page.waitForSelector("#hrRoadmap[open]");
    const behind=await page.evaluate(()=>({view:state.view,timer:localStorage.getItem("hoang-timer-v1")}));
    await page.keyboard.press("f");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("n");
    assert.deepEqual(await page.evaluate(()=>({view:state.view,timer:localStorage.getItem("hoang-timer-v1")})),behind,"modal blocks background shortcuts");
    assert.equal(await page.locator("[data-roadmap=select]").count(),13);
    assert.match(await page.locator(".hr-roadmap-stats").innerText(),/35 giờ/);
    await page.locator('[data-roadmap=select][data-roadmap-id="2026-12-16"]').click();
    assert.match(await page.locator(".hr-roadmap-day").innerText(),/2 giờ 15′ chính \+ 45′ tùy chọn/);
    await page.locator('[data-roadmap=select][data-roadmap-id="2026-12-15"]').click();
    assert.equal(await page.locator('#hrRoadmap a[href*="hackerrank.com/challenges/"]').count(),0,"mock problem URLs are hidden");
    assert.doesNotMatch(await page.locator(".hr-roadmap-day").innerText(),/caesar-cipher|non-divisible-subset/);
    await page.locator('[data-roadmap=select][data-roadmap-id="2026-12-13"]').click();
    await page.screenshot({path:path.join(artifacts,"roadmap-"+viewport.width+".png")});
    const overflow=await page.locator("#hrRoadmap").evaluate(el=>el.scrollWidth>el.clientWidth+1);
    assert.equal(overflow,false,"dialog stays within viewport");
    await page.locator('#hrRoadmap [data-roadmap=lesson]').first().click();
    assert.equal(await page.locator(".hr-lesson").count(),2,"C++ and probability share the timebox");
    assert.equal(await page.locator(".hr-lesson details[open]").count(),0,"recall before answer reveal");
    await page.locator(".hr-lesson summary").first().click();
    assert.equal(await page.locator(".hr-lesson details[open]").count(),1);
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#hrRoadmap[open]").count(),0);
    assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),before,"reading does not save progress");
    // Starting a real UI session records a draft, and keeps lessons closed until
    // its result is recorded, even when the independent timer has expired.
    await page.locator('#timeline [data-hr=start]').first().click();
    await page.waitForSelector("#hrLog[open]");
    await page.locator('#hrLog [data-hr=close]').click();
    await page.click("[data-roadmap=open]");
    assert.equal(await page.locator('#hrRoadmap [data-roadmap=lesson]').count(),0,"no lesson entry during an unfinished session");
    await page.keyboard.press("Escape");
    await page.reload({waitUntil:"networkidle"});
    assert.match(await page.locator('#timeline [data-hr="open"]').first().innerText(),/Tiếp tục · 45′/);
    assert.equal(await page.evaluate(()=>Object.values(data.hrSprint?.runs||{}).filter(r=>!r.end).length),1,"draft survives reload");
    assert.deepEqual(errors,[],"no uncaught browser errors");
    console.log("PASS",viewport.width+"x"+viewport.height,"roadmap, recall, timer gating, reload, read-only progress",JSON.stringify(geometry));
    await context.close();
  }
  await checkCloud(browser,origin,artifacts);
  await checkExplore(browser,origin,artifacts);
  await checkBranches(browser,origin,artifacts);
  await checkPayFocus(browser,origin,artifacts);
  await checkDevices(browser,origin,artifacts);
  await checkExamUI(browser,origin);
  await checkV4UI(browser,origin);
  await checkQuickLog(browser,origin);
}catch(error){failures.push(error);}
finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
console.log("UI artifacts:",artifacts);
if(failures.length)throw failures[0];
