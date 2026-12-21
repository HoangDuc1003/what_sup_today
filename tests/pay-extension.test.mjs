import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import vm from "node:vm";
import {build} from "../tools/build-extension.cjs";

const read=f=>fs.readFileSync(new URL("../"+f,import.meta.url),"utf8");
test("PayAI course, public roadmap and transfer exercises stay in sync",()=>{
 const {weeks,tasks}=vm.runInNewContext(read("payai/course.js")+";PayCourse");
 const guide=read("reports/payai-roadmap.md");
 assert.equal(new Set(weeks.map(w=>w.transfer)).size,18);
 assert.equal((guide.match(/^- \[ \] /gm)||[]).length,72);
 for(const w of weeks){
  assert.equal(Boolean(w.gate),w.n%3===0);
  assert.ok(guide.includes(w.transfer)&&guide.includes(w.title)&&guide.includes(w.gate));
 }
 for(const t of tasks)for(const key of ["name","build","verify"])assert.ok(guide.includes(t[key]),t.id+" "+key);
});
test("MV3 new-tab bundle contains its scripts and omits Gmail permissions without configuration",t=>{
 const out=fs.mkdtempSync(path.join(os.tmpdir(),"payai-desk-"));
 t.after(()=>fs.rmSync(out,{recursive:true,force:true}));
 const info=build(out,undefined,null);
 assert.equal(info.mail,false);
 const get=f=>fs.readFileSync(path.join(out,f),"utf8");
 const manifest=JSON.parse(get("manifest.json"));
 assert.equal(manifest.manifest_version,3);
 assert.equal(info.images,0);
 assert.equal(manifest.permissions.includes("identity"),info.mail);
 assert.equal(manifest.host_permissions.some(p=>p.includes("gmail.")),info.mail);
 assert.equal(manifest.chrome_url_overrides.newtab,"newtab.html");
 const page=get("newtab.html");
 const web=read("payai/play.html").replaceAll("\r\n","\n");
 const scriptPaths=source=>[...source.matchAll(/<script src="([^"]+)">/g)].map(m=>m[1]);
 assert.equal(scriptPaths(web)[0],"web.js");
 assert.equal(scriptPaths(page)[0],"media.js");
 assert.deepEqual(scriptPaths(page).slice(1),scriptPaths(web).slice(1).map(f=>path.basename(f)));
 assert.doesNotMatch(web,/media\.js|worker\.js|mail\.js|oauth\.local|extension-dist/);
 assert.doesNotMatch(page,/web\.js|\.\.\/extension|rel="manifest"/);
 const sheets=[...web.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)];
 assert.ok(sheets.length>=4);
 assert.equal(get("newtab.css"),sheets.map(m=>read("payai/"+m[1]).replaceAll("\r\n","\n")).join("\n"));
 assert.doesNotMatch(page,/google-home|playNow|findForm/);
 assert.match(page,/id="find" data-action="search"/);
 assert.match(get("portal.js"),/<form id="quickForm" role="search" method="get" action="https:\/\/www\.google\.com\/search">/);
 assert.ok(!manifest.oauth2&&!manifest.key);
 for(const size of [32,128]){
   const img=fs.readFileSync(path.join(out,manifest.icons[size]));
   assert.equal(img.readUInt32BE(16),size);
   assert.equal(img.readUInt32BE(20),size);
 }
 assert.ok(get("portal.js").includes("brand/google-word.png")&&fs.existsSync(path.join(out,"brand/google-word.png")));
 assert.ok(page.includes('src="handbook.js"'));
 const scripts=[...page.matchAll(/<script src="([\w.-]+)"><\/script>/g)];
 assert.equal(scripts.length,(page.match(/<script/g)||[]).length);
 assert.ok(scripts.length>8);
 for(const [,src] of scripts)new vm.Script(get(src));
 assert.ok(get("GMAIL.md").includes("gmail.metadata"));
});
test("event feed includes calendar dates, fails independently and expires stale entries",async()=>{
 let now=Date.UTC(2027,0,2),offline=false;
 const api=vm.runInNewContext(read("extension/events.js")+";PayEvents",{
  URL,AbortSignal,Date:class extends Date{static now(){return now}},
  fetch:async(url,opts)=>{
   assert.equal(opts.credentials,"omit");
   if(offline)throw Error("unavailable");
   let text;
   if(url.includes("codeforces.com"))text=JSON.stringify({status:"OK",result:[{name:"Round",phase:"BEFORE",startTimeSeconds:now/1000+900,durationSeconds:1200,id:54}]});
   else if(url.includes("cncf.io"))text="let events = '[{\"id\":1,\"name\":\"Summit\",\"url\":\"https://www.cncf.io/events/cloud/\",\"date\":\"Jan 3 - 5, 2027\"}]';\n";
   else text=JSON.stringify({hackathons:[{id:4,title:"AI test",url:"https://learn.devpost.com/",open_state:"open",submission_period_dates:"Dec 1, 2026 - Jan 4, 2027"}]});
   return {ok:true,text:async()=>text};
  }
 });
 const a=await api.refresh();
 assert.equal(a.errors.length,0);
 assert.equal(a.items.find(e=>e.id==="devpost-4").end,Date.UTC(2027,0,4));
 assert.equal(a.items.find(e=>e.id==="cncf-1").category,"Systems");
 assert.equal(api.safeURL("https://codeforces.com.example.org/contest/54"),"");
 offline=true;
 const b=await api.refresh(a);
 assert.equal(b.errors.length,3);
 assert.ok(b.items.find(e=>e.id==="cf-54").cached);
 now+=3600000;
 const c=await api.refresh(b);
 assert.ok(!c.items.some(e=>e.id==="cf-54"));
 assert.equal(c.updatedAt,a.updatedAt);
});
