import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import fs from "node:fs";

const read=name=>fs.readFileSync(new URL("../extension/"+name+".js",import.meta.url),"utf8");
const target={addEventListener(){}};
const {Daily,PayCloud}=vm.runInNewContext(read("daily")+read("cloud")+";({Daily,PayCloud})",
 {PayStudy:{transfer:p=>p},modal:target,document:target,addEventListener(){},setInterval(){}});
test("Check-in uses Vietnam midnight, validates real dates, rejects future dates and deduplicates merges",()=>{
 assert.equal(Daily.date(Date.parse("2026-12-20T16:59:59Z")),"2026-12-20");
 assert.equal(Daily.date(Date.parse("2026-12-20T17:00:00Z")),"2026-12-21");
 const rows=Daily.restore(["2026-02-29","2026-12-22","2026-12-20","2026-12-19","2026-12-20",null,"bad"],"2026-12-21");
 assert.deepEqual([...rows],["2026-12-19","2026-12-20"]);
 assert.deepEqual({...Daily.stats(rows,"2026-12-21")},{best:2,streak:2,checked:false});
 assert.equal(Daily.stats(rows,"2026-12-22").streak,0);
 assert.equal(Daily.stats([...rows,"2026-12-21"],"2026-12-21").streak,3);
});
test("No automatic first overwrite, stale edit, deleted row or rollback",()=>{
 const base={hash:"same",revision:8},row={revision:8},remote={revision:9};
 assert.equal(PayCloud.direction(null,"same",row),"compare");
 assert.equal(PayCloud.direction(base,"same",null),"compare");
 assert.equal(PayCloud.direction(base,"same",{revision:7}),"compare");
 assert.equal(PayCloud.direction(base,"same",row),"same");
 assert.equal(PayCloud.direction(base,"same",remote),"pull");
 assert.equal(PayCloud.direction(base,"changed",row),"push");
 assert.equal(PayCloud.direction(base,"changed",remote),"compare");
});
test("Login limits configuration to a Supabase project and public key",()=>{
 const url="https://exampleinvalid.supabase.co",key=["sb","publishable","testfixtureonly"].join("_");
 assert.ok(PayCloud.valid(url,key));
 for(const host of ["http://exampleinvalid.supabase.co",url+".example.invalid",url+"/redirect"])assert.ok(!PayCloud.valid(host,key));
 for(const bad of ["secret","service_role","anon",""])assert.ok(!PayCloud.valid(url,bad));
});
