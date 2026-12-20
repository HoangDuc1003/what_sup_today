"use strict";
const fs=require("node:fs"),path=require("node:path"),{pathToFileURL}=require("node:url");
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
(async()=>{
 const root=path.resolve(__dirname,"../payai/learn");
 const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});
 try{
  const page=await browser.newPage({offline:true}),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("requestfailed",r=>errors.push(r.url()));
  await page.goto(pathToFileURL(path.join(root,"index.html")).href);
  const ids=await page.locator("#pick option").evaluateAll(opts=>opts.map(o=>o.value));
  assert.equal(new Set(ids).size,162,errors.join("\n"));
  await page.evaluate(()=>document.fonts.ready);
  for(const width of [1440,360]){
   await page.setViewportSize({width,height:940});
   const bad=await page.evaluate(async ids=>{
    const bad=[];
    for(const id of ids){
     if(location.hash!=="#"+id){
      const update=new Promise(resolve=>window.addEventListener("hashchange",resolve,{once:true}));
      const picker=document.querySelector("#pick");
      picker.value=id;picker.dispatchEvent(new Event("change"));await update;
     }
     const img=document.querySelector("figure img");
     await img.decode();
     for(const el of document.querySelectorAll("details"))el.open=true;
     if(img.naturalWidth!==840||img.getAttribute("src")!=="art/"+id+".svg"||img.parentNode.href!==img.src||!img.alt)bad.push([id,"art"]);
     if(document.querySelectorAll(".panel").length!==(id.startsWith("pay-")?9:5)||/undefined|NaN|\[object Object\]/.test(document.querySelector("main").innerText))bad.push([id,"content"]);
     if(document.documentElement.scrollWidth>innerWidth||Array.from(document.querySelectorAll(".panel,pre,table")).some(el=>el.scrollWidth>el.clientWidth+2))bad.push([id,"width"]);
     for(const a of document.querySelectorAll("aside a,nav a[href]"))if(!ids.includes(a.hash.slice(1)))bad.push([id,a.href]);
    }
    return bad;
   },ids);
   if(bad.length)errors.push([width,bad.length,...bad.slice(0,6)]);
   if(process.env.PAY_TEST_DIR)for(const id of width===1440?["pay-w01-1","pay-w04-2","pay-w08-1","drill-3","english-10-2"]:["pay-w01-1"]){
    await page.selectOption("#pick",id);
    await page.locator(`img[src="art/${id}.svg"]`).evaluate(img=>img.decode());
    await page.screenshot({path:path.join(process.env.PAY_TEST_DIR,`book-${width}-${id}.png`),fullPage:true});
   }
  }
  const bounds=await page.evaluate(files=>{
   const bad=[];
   for(const [id,svg] of files){
    const el=new DOMParser().parseFromString(svg,"image/svg+xml").documentElement;
    document.body.appendChild(el);
    const rects=[];
    for(const text of el.querySelectorAll("text")){
     const r=text.getBBox();
     if(r.x<0||r.x+r.width>840||r.y<0||r.y+r.height>234||rects.some(v=>v.x+v.width>r.x&&r.x+r.width>v.x&&v.y===r.y))bad.push([id,text.textContent]);
     rects.push(r);
    }
    el.remove();
   }
   return bad;
  },ids.map(id=>[id,fs.readFileSync(path.join(root,"art",id+".svg"),"utf8")]));
  assert.deepEqual(errors,[]);
  assert.deepEqual(bounds,[]);
  console.log("PASS offline · 162 sheets, SVG labels, navigation, expanded examples · 1440 and 360");
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
