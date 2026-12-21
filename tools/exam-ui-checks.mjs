// Isolated browser profile and synthetic receipts; no real exam data.
import assert from "node:assert/strict";
import {createHash,createPublicKey,generateKeyPairSync,sign} from "node:crypto";
const hash=s=>createHash("sha256").update(s).digest("hex");
const ordered=v=>Array.isArray(v)?v.map(ordered):v&&typeof v==="object"?
  Object.fromEntries(Object.keys(v).sort().map(k=>[k,ordered(v[k])])):v;
export async function checkExamUI(browser,origin){
  const {privateKey}=generateKeyPairSync("ed25519");
  const key=Buffer.from(createPublicKey(privateKey).export({format:"jwk"}).x,"base64url").toString("hex");
  const start=Date.parse("2026-12-15T10:00:00+07:00");
  const b={id:"ui-fixture",phase:"open",stage:"blind",course:hash("fixture course"),
    manifest:hash("fixture manifest"),frozen:start-1000,start,questions:[hash("fixture one"),hash("fixture two")],
    coding:2,language:"C++17",scenario:"coding"};
  const receipt=body=>({body,key,signature:sign(null,Buffer.from(JSON.stringify(ordered(body))),privateKey).toString("hex")});
  const opening=receipt(b),graded=receipt({...b,phase:"graded",graded:start+3600000,correct:2,ac:2,
    unassisted:true,fresh:true,noSamples:true,checked:true,review:5,syntax:"none",
    explanation:hash("fixture explanation"),submission:hash("fixture submission"),inTime:true});
  const errors=[];
  const context=await browser.newContext({viewport:{width:375,height:812},timezoneId:"America/Los_Angeles"});
  try{
    await context.route("**/*",route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
    await context.addInitScript(()=>{
      const k="hoang-backend-tracker-v2";
      if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({schemaVersion:2,mode:"nvidia",intensity:"hardcore"}));
    });
    const page=await context.newPage();
    page.setDefaultTimeout(10000);
    page.on("pageerror",e=>errors.push(String(e)));
    await page.clock.setFixedTime(new Date(start));
    await page.goto(origin+"/classic.html#nvidia");
    await page.waitForSelector("[data-roadmap=open]");
    assert.equal(await page.evaluate(()=>isoOf(todayUTC())),"2026-12-15");
    async function importReceipt(e){
      const input=page.locator("[data-exam-verify]").first();
      await input.setInputFiles({name:"synthetic.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(e))});
    }
    await importReceipt(opening);
    await page.waitForSelector(".hr-lock[open]");
    assert.match(await page.locator(".hr-lock").innerText(),/ui-fixture/);
    await page.reload();
    await page.waitForSelector(".hr-lock[open]");
    await page.keyboard.press("Escape");
    assert.equal(await page.locator(".hr-lock[open]").count(),1);
    await page.clock.setFixedTime(new Date(start+3600000));
    await page.waitForSelector(".hr-lock[open]",{state:"detached"});
    await importReceipt(graded);
    await page.waitForFunction(()=>HrValidation.history(data.hrSprint?.exams).some(r=>r.id==="ui-fixture"&&r.qualified));
    const result=await page.evaluate(()=>HrValidation.history(data.hrSprint.exams).find(r=>r.id==="ui-fixture"));
    assert.equal(result.correct,2);assert.equal(result.missingOpen,false);
    await page.reload();
    await page.waitForFunction(()=>HrValidation.history(data.hrSprint?.exams).some(r=>r.qualified));
    assert.equal(await page.evaluate(()=>Object.keys(data.hrSprint.exams).length),2);
    assert.deepEqual(errors,[]);
    console.log("PASS synthetic signed opening, timer lock, reload, cross-timezone date and matching grading receipt");
  }finally{await context.close();}
}
