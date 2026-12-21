// Real UI regression for compact local logging, using an isolated browser.
import assert from "node:assert/strict";
const key="hoang-backend-tracker-v2";
const start=Date.parse("2026-12-14T09:00:00+07:00");
export async function checkQuickLog(browser,origin){
  for(const viewport of [{width:375,height:812},{width:1280,height:900}]){
    const context=await browser.newContext({viewport,timezoneId:"Asia/Ho_Chi_Minh",reducedMotion:"reduce"});
    const errors=[];
    try{
      await context.route("**/*",r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
      await context.addInitScript(({key,start})=>{
        if(localStorage.getItem(key))return;
        const run={id:"nv-c-pointers",kind:"memory",iso:"2026-12-14",slot:2,planVersion:2,start,alt:false};
        const runKey=start+"-"+run.id;
        localStorage.setItem(key,JSON.stringify({schemaVersion:2,mode:"nvidia",intensity:"hardcore",modeAt:"2026-12-14T01:00:00Z",hrSprint:{runs:{[runKey]:run}}}));
        // A previous client could have both a timestamp and the attestation.
        sessionStorage.setItem("hr-draft-"+runKey,JSON.stringify({result0:"partial",novelty:"new",level:"5",cause:"knowledge",skillId:"cpp",proof:"Original local work",run0:"8",sample0:"9",noSamples:"on"}));
      },{key,start});
      const page=await context.newPage();
      page.setDefaultTimeout(12000);
      page.on("pageerror",e=>errors.push(String(e)));
      await page.clock.setFixedTime(new Date(start+30*60000));
      await page.goto(origin+"/classic.html#nvidia");
      await page.locator('#timeline [data-hr=open]').first().click();
      const form=page.locator("#hrLog form[data-hr-quick]");
      await form.waitFor();
      assert.equal(await form.locator('[name="sample0"],[name="submit0"],[name="ac0"],[name="wa"],[name="tle"]').count(),0);
      assert.equal(await form.locator('[name="proof"]').inputValue(),"Original local work");
      assert.equal(await form.locator('[name="noSamples"]').isChecked(),false);
      assert.equal(await form.locator("details.hr-quick-more").getAttribute("open"),null);
      assert.equal(await form.locator('[name="run0"]').inputValue(),"8");
      assert.equal(await form.locator('[name="criteriaMet"]').isChecked(),false);
      assert.equal(await page.locator("#hrLog").evaluate(d=>d.scrollWidth<=d.clientWidth+1),true);
      await form.locator('[name="proof"]').fill("Local result after independent attempt");
      await page.reload();
      await page.locator('#timeline [data-hr=open]').first().click();
      assert.equal(await form.locator('[name="proof"]').inputValue(),"Local result after independent attempt");
      await form.locator('button[type=submit]').click();
      await page.waitForFunction(()=>Object.values(data.hrSprint.runs).some(r=>r.id==="nv-c-pointers"&&r.end));
      const saved=await page.evaluate(()=>({r:Object.values(data.hrSprint.runs).find(r=>r.id==="nv-c-pointers"),done:!!data.done["nv-c-pointers"],rank:HrSprint.readiness(HrSprint.rows(data),data.hrSprint.exams).rank}));
      assert.equal(saved.r.q[0].result,"partial");
      assert.equal(saved.r.q[0].run,8);
      for(const name of ["sample","submit","ac"])assert.equal(saved.r.q[0][name],null);
      assert.equal(saved.r.noSamples,undefined);
      assert.equal(saved.r.level,5);
      assert.equal(saved.r.skillId,"cpp");
      assert.equal(saved.done,false);
      assert.equal(saved.rank,"unmeasured");
      assert.equal(await page.locator("#hrLog[open]").count(),0,"quick log does not force a second form");
      await page.reload();
      await page.waitForFunction(()=>Object.values(data.hrSprint.runs).some(r=>r.end));
      assert.equal(await page.evaluate(()=>Object.values(data.hrSprint.runs).find(r=>r.id==="nv-c-pointers").proof),"Local result after independent attempt");
      // Starting at 21:30 is allowed. Measurement stays optional.
      await page.clock.setFixedTime(new Date("2026-12-14T21:30:00+07:00"));
      await page.locator('#timeline [data-hr=start]').first().click();
      await page.waitForSelector("#hrLog[open]");
      assert.equal(await page.locator("#hrLog form[data-hr-quick]").count(),0);
      assert.ok(await page.locator('#hrLog [name="submit0"]').count());
      assert.ok(await page.locator('#hrLog [name="ac0"]').count());
      const activeId=await page.evaluate(()=>Object.values(data.hrSprint.runs).find(r=>!r.end).id);
      await page.locator('#hrLog [data-hr=done]').click();
      await page.waitForFunction(id=>!!data.done[id]&&!HrSprint.hasUnfinished(HrSprint.rows(data)),activeId);
      assert.equal(await page.locator("#hrLog[open]").count(),0);
      const closed=await page.evaluate(id=>Object.values(data.hrSprint.runs).find(r=>r.id===id),activeId);
      assert.equal(closed.manual,true);assert.equal(closed.q.length,0);
      const next=page.locator('#timeline [data-hr=done]').first();
      if(await next.count()){
        const id=await next.getAttribute("data-hr-id");
        await next.click();
        await page.waitForFunction(id=>!!data.done[id],id);
        assert.equal(await page.locator("#hrLog[open]").count(),0);
      }
      await page.reload();
      await page.waitForFunction(id=>!!data.done[id]&&Object.values(data.hrSprint.runs).some(r=>r.id===id&&r.manual&&r.end),activeId);
      assert.deepEqual(errors,[]);
      console.log("PASS QuickLog",viewport.width+"x"+viewport.height,"legacy log, late start, one-click completion, reload, no false AC");
    }finally{await context.close();}
  }
}
