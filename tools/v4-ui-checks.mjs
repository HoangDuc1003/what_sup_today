// Isolated V4 browser regression; no real learner data or external requests.
import assert from "node:assert/strict";
const start=Date.parse("2026-12-14T09:00:00+07:00");
export async function checkV4UI(browser,origin){
  for(const viewport of [{width:375,height:812},{width:1280,height:900}]){
    const context=await browser.newContext({viewport,timezoneId:"Asia/Ho_Chi_Minh",reducedMotion:"reduce"});
    const errors=[];
    try{
      await context.route("**/*",r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
      await context.addInitScript(()=>{
        const key="hoang-backend-tracker-v2";
        if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({schemaVersion:2,mode:"nvidia",intensity:"hardcore",modeAt:"2026-12-14T01:00:00Z"}));
      });
      const page=await context.newPage();page.setDefaultTimeout(10000);
      page.on("pageerror",e=>errors.push(String(e)));
      await page.clock.setFixedTime(new Date(start));
      await page.goto(origin+"/classic.html#nvidia");
      await page.waitForSelector("#timeline [data-hr=start]");
      await page.locator("#timeline [data-hr=start]").first().click();
      await page.waitForSelector("#hrLog[open]");
      const fields=page.locator("[data-v4-fields]");
      const seal=page.locator("[data-v4-seal]");
      const stored=()=>page.evaluate(()=>Object.values(data.hrSprint?.runs||{}).find(r=>r.labVersion===1));
      assert.equal(await fields.isVisible(),false);
      assert.equal(await page.locator("[data-v4-review]").count(),0);
      assert.equal((await stored()).labVersion,1);
      // Even a synthetic click before the phase cannot commit an answer.
      await seal.evaluate(el=>el.dispatchEvent(new MouseEvent("click",{bubbles:true})));
      assert.equal((await stored()).lab,undefined);
      await page.clock.setFixedTime(new Date(start+28*60000));
      await fields.waitFor({state:"visible"});
      assert.match(await page.locator("#hrStage").innerText(),/V4/);
      const prompt=await fields.innerText();
      await fields.locator('[name="lab0"]').fill("oops");
      await seal.click();
      assert.equal((await stored()).lab,undefined);
      await fields.locator('[name="lab0"]').fill("0");
      await fields.locator('[name="lab1"]').fill("7");
      await fields.locator('[name="labReason"]').fill("First prediction");
      if(viewport.width===375){
        await seal.click();
        await page.waitForFunction(()=>Object.values(data.hrSprint.runs).some(r=>!!r.lab));
        const first=(await stored()).lab;
        assert.deepEqual(first.answers,[0,7,null]);
        assert.equal(await seal.isDisabled(),true);
        assert.equal(await page.locator("[data-v4-review]").count(),0);
        await page.reload();
        await page.locator("#timeline [data-hr=open]").first().click();
        await fields.waitFor({state:"visible"});
        assert.deepEqual((await stored()).lab,first);
        assert.equal(await fields.innerText(),prompt);
        assert.equal(await fields.locator('[name="lab1"]').inputValue(),"7");
        assert.equal(await seal.isDisabled(),true);
      }
      await page.clock.setFixedTime(new Date(start+35*60000));
      await page.waitForFunction(()=>document.querySelector("[data-v4-seal]")?.disabled);
      await seal.evaluate(el=>el.dispatchEvent(new MouseEvent("click",{bubbles:true})));
      assert.equal(await page.locator("[data-v4-review]").count(),0);
      if(viewport.width===1280)assert.equal((await stored()).lab,undefined);
      assert.equal(await page.locator("#hrLog").evaluate(d=>d.scrollWidth<=d.clientWidth+1),true);
      await page.locator("#hrLog form").evaluate(form=>{
        for(const field of form.elements){
          const v=/^result/.test(field.name)?"local":({novelty:"new",level:"0",cause:"none",proof:"Synthetic V4 only"})[field.name];
          if(v)field.value=v;
        }
        form.requestSubmit();
      });
      await page.waitForFunction(()=>Object.values(data.hrSprint.runs).some(r=>r.end&&r.labVersion===1));
      if(viewport.width===375){
        await page.waitForSelector("[data-v4-review]");
        assert.match(await page.locator("[data-v4-review] summary").innerText(),/2\/3/);
        assert.equal((await stored()).lab.answers[2],null);
      }else{
        assert.equal(await page.locator("[data-v4-review]").count(),0);
        assert.match(await page.locator("#hrLog").innerText(),/chưa chốt dự đoán trong giờ/);
      }
      assert.equal(await page.evaluate(()=>HrSprint.readiness(HrSprint.rows(data),data.hrSprint?.exams).rank),"unmeasured");
      assert.deepEqual(errors,[]);
      console.log("PASS V4",viewport.width+"x"+viewport.height,"phase, first prediction, reload, cutoff, post-close feedback, no OA rank");
    }finally{await context.close();}
  }
}
