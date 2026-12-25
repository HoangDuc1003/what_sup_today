"use strict";
// Copies the web app into extension-dist and adds a Chrome manifest, so that every new tab opens PayAI.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const root=path.resolve(__dirname,"..");
// The folder, or this optional local key, fixes the extension's ID and with it the progress saved in Chrome.
function localKey(){
 const file=path.join(root,"extension","oauth.local.json");
 return fs.existsSync(file)?JSON.parse(fs.readFileSync(file,"utf8")).key:undefined;
}
function build(out=path.join(root,"extension-dist"),key=localKey()){
 if(key)crypto.createPublicKey({key:Buffer.from(key,"base64"),type:"spki",format:"der"});
 fs.cpSync(path.join(root,"payai"),out,{recursive:true});
 const page=path.join(out,"play.html");
 // Only the website is installable from its own manifest.
 fs.writeFileSync(page,fs.readFileSync(page,"utf8").replace(/<link rel="manifest"[^>]*>\r?\n/,""));
 fs.writeFileSync(path.join(out,"manifest.json"),JSON.stringify({
  manifest_version:3,name:"PayAI",version:"2.0.0",minimum_chrome_version:"120",...(key&&{key}),
  description:"Mỗi tab mới mở đúng bài PayAI đang học.",chrome_url_overrides:{newtab:"play.html"},
  icons:{"32":"brand/google-32.png","128":"brand/google-128.png"},
  content_security_policy:{extension_pages:"script-src 'self'; object-src 'none'; base-uri 'none'; frame-src 'none'"}
 },null,2)+"\n");
 return out;
}
if(require.main===module)console.log("Đã đóng gói vào "+build());
module.exports={build};
