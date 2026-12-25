import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import bundle from "../tools/build-extension.cjs";

test("The new-tab bundle is the web page with local files only, no permissions and a stable ID",t=>{
 const out=fs.mkdtempSync(path.join(os.tmpdir(),"payai-tab-"));
 t.after(()=>fs.rmSync(out,{recursive:true,force:true}));
 const key=crypto.generateKeyPairSync("rsa",{modulusLength:2048}).publicKey.export({type:"spki",format:"der"}).toString("base64");
 bundle.build(out,key);
 const get=f=>fs.readFileSync(path.join(out,f),"utf8"),manifest=JSON.parse(get("manifest.json")),page=get(manifest.chrome_url_overrides.newtab);
 assert.equal(manifest.key,key);
 for(const k of ["permissions","host_permissions","background","oauth2"])assert.equal(manifest[k],undefined);
 const web=fs.readFileSync(new URL("../payai/play.html",import.meta.url),"utf8").replaceAll("\r\n","\n");
 assert.equal(page.replaceAll("\r\n","\n"),web.replace('<link rel="manifest" href="../manifest.json">\n',""));
 const scripts=[...page.matchAll(/<script src="([\w./-]+)"><\/script>/g)].map(m=>m[1]);
 assert.equal(scripts.length,(page.match(/<script/g)||[]).length);
 for(const file of scripts)new vm.Script(get(file));
 const linked=[...page.matchAll(/<link [^>]*href="([^"]+)"/g),...get("app.css").matchAll(/url\("([^"]+)"\)/g)].map(m=>m[1]);
 for(const file of [...linked,...Object.values(manifest.icons)])assert.ok(fs.statSync(path.join(out,file)).size>0,file);
 for(const size of [32,128])assert.equal(fs.readFileSync(path.join(out,manifest.icons[size])).readUInt32BE(16),size);
});
