"use strict";
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const root=path.resolve(__dirname,".."),src=path.join(root,"extension"),app=path.join(root,"payai");
const read=(folder,name)=>fs.readFileSync(path.join(folder,name),"utf8").replace(/\r\n/g,"\n");
function build(out=path.join(root,"extension-dist"),images,clientId=process.env.PAYAI_GMAIL_CLIENT_ID){
 const config=path.join(src,"oauth.local.json");
 // Passing null explicitly isolates test and preview bundles from personal OAuth settings.
 const local=clientId!==null&&fs.existsSync(config)?JSON.parse(fs.readFileSync(config,"utf8")):{};
 clientId=clientId||local.client_id;
 if(clientId&&!/^[\w-]+\.apps\.googleusercontent\.com$/.test(clientId))throw Error("Client ID của tiện ích Chrome không hợp lệ.");
 const manifest={
  manifest_version:3,name:"PayAI • Hôm nay học gì?",version:"1.6.0",minimum_chrome_version:"120",
  description:"Tab mới với lộ trình Java và AI Systems, các cuộc thi, hộp thư và lối tắt của bạn.",
  chrome_url_overrides:{newtab:"newtab.html"},background:{service_worker:"worker.js"},
  permissions:["alarms","storage"],host_permissions:JSON.parse(read(src,"events-hosts.json")),
  icons:{"32":"brand/google-32.png","128":"brand/google-128.png"},content_security_policy:{extension_pages:"script-src 'self'; object-src 'none'; base-uri 'none'; frame-src 'none'"}
 };
 if(local.key){
  crypto.createPublicKey({key:Buffer.from(local.key,"base64"),type:"spki",format:"der"});
  manifest.key=local.key;
 }
 if(clientId){
  manifest.permissions.push("identity");
  manifest.host_permissions.push("https://gmail.googleapis.com/*");
  manifest.oauth2={client_id:clientId,scopes:["https://www.googleapis.com/auth/gmail.metadata"]};
 }
 const pack={};
 if(images)for(const [k,name,hash] of [...JSON.parse(read(app,"pictures.json")),...JSON.parse(read(src,"assets.json"))]){
  const b=fs.readFileSync(path.resolve(images,name));
  if(crypto.createHash("sha256").update(b).digest("hex")!==hash)throw Error("Khác ảnh gốc "+name);
  pack[k]="data:image/png;base64,"+b.toString("base64");
 }
 fs.mkdirSync(out,{recursive:true});
 const write=(name,value)=>fs.writeFileSync(path.join(out,name),value);
 fs.mkdirSync(path.join(out,"learn","art"),{recursive:true});
 // The unpacked extension serves /learn/index.html from its own directory.
 write("learn/index.html",read(app,"learn/index.html").replace(/<base [^>]+>\n/,""));
 for(const name of ["book.js","book.css","practice.js","notes.js","lab.js"]){
  write("learn/"+name,read(app,"learn/"+name));
 }
 for(const name of fs.readdirSync(path.join(app,"learn","art"))){
  if(/^(pay-w\d\d-[1-4]|(trace|read|explain|fault|audit)-\d+)\.svg$/.test(name))
   write("learn/art/"+name,read(app,"learn/art/"+name));
 }
 // The website and new tab share the same DOM, script order and styles.
 const html=read(app,"play.html")
   .replace('<link rel="manifest" href="../manifest.json">\n',"")
   .replace('<script src="web.js"></script>','<script src="media.js"></script>')
   .replace(/<script src="([^"]+)"><\/script>/g,(tag,file)=>{
     if(file==="media.js")return tag;
     const name=path.basename(file);
     let source=read(app,file);
     if(name==="forge-art.js"&&images&&path.resolve(out)===path.join(root,"extension-dist")){
      const personal=Array.from({length:5},(_,i)=>{
       if(i<3)return null;
       const file=path.join(src,"forge"+i+".local.png");
       if(!fs.existsSync(file))return null;
       const bytes=fs.readFileSync(file);
       const [w,h]=i===3?[576,519]:[554,554];
       if(bytes.length>360000||bytes.readUInt32BE(0)!==0x89504e47||bytes.readUInt32BE(16)!==w||bytes.readUInt32BE(20)!==h)throw Error("Ảnh đồng hành không khớp "+file);
       return "data:image/png;base64,"+bytes.toString("base64");
      });
      source='"use strict";\nconst ForgePack='+JSON.stringify(personal)+';\n'+source;
     }
     write(name,source);
     return '<script src="'+name+'"></script>';
   });
 write("auth-license.txt",read(app,"vendor/auth-license.txt"));
 for(const name of ["mail.js","worker.js"])write(name,read(src,name));
 for(const k of fs.readdirSync(app).filter(k=>k.endsWith(".woff2")||k.endsWith("-license.txt")))fs.copyFileSync(path.join(app,k),path.join(out,k));
 fs.mkdirSync(path.join(out,"town"),{recursive:true});
 for(const [i,name] of ["walk0.png","walk1.png","walk2.png","CREDITS.md"].entries()){
  const bytes=fs.readFileSync(path.join(app,"town",name));
  if(i<3&&crypto.createHash("sha256").update(bytes).digest("hex")!==require("../extension/forge-art.js")[i])throw Error("Khác sprite "+name);
  fs.writeFileSync(path.join(out,"town",name),bytes);
 }
 fs.mkdirSync(path.join(out,"brand"),{recursive:true});
 for(const size of [32,128,"word"]){
  const file="brand/google-"+size+".png";
  fs.copyFileSync(path.join(app,file),path.join(out,file));
 }
 write("GMAIL.md",read(path.join(root,"reports"),"payai-mail.md"));
 write("media.js","const PayMedia="+JSON.stringify(pack)+";\n");
 write("manifest.json",JSON.stringify(manifest,null,2)+"\n");
 const sheets=[...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)];
 write("newtab.css",sheets.map(([,file])=>read(app,file)).join("\n"));
 write("newtab.html",html.replace(/(<link rel="stylesheet" href="[^"]+">\s*)+/,'<link rel="stylesheet" href="newtab.css">\n'));
 return {out,images:Object.keys(pack).length,mail:!!clientId};
}
if(require.main===module)console.log(build(undefined,process.argv[2]));
module.exports={build};
