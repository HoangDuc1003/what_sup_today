"use strict";
// In-memory PostgreSQL only. No network, Supabase configuration or user data.
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");
const {PGlite}=require("@electric-sql/pglite");
const sql=fs.readFileSync(path.join(__dirname,"../docs/payai-supabase.sql"),"utf8");
(async()=>{
 const db=new PGlite();
 const a="00000000-0000-4000-8000-000000000001",b="00000000-0000-4000-8000-000000000002";
 const one=async text=>(await db.query(text)).rows[0];
 const denied=async text=>assert.rejects(db.query(text),e=>e.code==="42501",text);
 try{
  await db.exec(`
   create role anon nologin;
   create role authenticated nologin;
   create schema auth;
   create table auth.users(id uuid primary key);
   insert into auth.users values ('${a}'),('${b}');
   create function auth.uid() returns uuid language sql stable as
   $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
   grant usage on schema auth to authenticated;
   revoke all on schema public from public;
   grant usage on schema public to anon;
   alter default privileges in schema public grant all on tables to anon,authenticated;
  `);
  await db.exec(sql);
  const verify=fs.readFileSync(path.join(__dirname,"../docs/payai-supabase-verify.sql"),"utf8");
  const audits=(await db.query(verify)).rows;
  assert.equal(audits.length,2);
  for(const record of audits){
   assert.ok(record.rls_enabled&&record.schema_usage&&record.can_read&&record.can_insert);
   assert.ok(!record.anon_access&&!record.can_delete_or_truncate);
   assert.equal(String(record.editable_columns).replace(/[{}]/g,""),record.table_name==="payai_maps"?"pack":"revision,backup");
  }
  const tables=["payai_progress","payai_maps"];
  await db.exec("set role anon");
  for(const t of tables){
   await denied(`select * from public.${t}`);
   await denied(`delete from public.${t}`);
  }
  const asUser=async id=>db.exec(`reset role;set role authenticated;set request.jwt.claim.sub='${id}';`);
  await asUser(a);
  const progress=`'{"version":2,"newtab":{"days":[]}}'::jsonb`;
  const add=(t,id)=>`insert into public.${t} values ('${id}',${t==="payai_maps"?"'{}'":'1,'+progress}) returning user_id`;
  for(const t of tables){
   assert.equal((await one(add(t,a))).user_id,a);
   await denied(add(t,b));
   await denied(`update public.${t} set user_id='${b}'`);
   await denied(`delete from public.${t}`);
   await denied(`truncate public.${t}`);
  }
  const patch=`update public.payai_progress set revision=2,backup=${progress} where user_id='${a}' and revision=1 returning revision`;
  assert.equal((await one(patch)).revision,2);
  assert.equal(await one(patch),undefined);
  assert.equal((await one("update public.payai_maps set pack='{}' returning user_id")).user_id,a);
  await asUser(b);
  for(const t of tables){
   assert.equal(await one(`select * from public.${t}`),undefined);
   assert.equal((await one(add(t,b))).user_id,b);
   const rows=(await db.query(`select * from public.${t}`)).rows;
   assert.equal(rows.length,1);assert.equal(rows[0].user_id,b);
  }
  assert.equal(await one(`update public.payai_progress set revision=3 where user_id='${a}' returning revision`),undefined);
  assert.equal(await one(`update public.payai_maps set pack='{}' where user_id='${a}' returning user_id`),undefined);
  await db.exec("reset role");
  await assert.rejects(db.exec(sql),e=>e.code==="42P07");
  await db.exec("rollback");
  assert.equal((await one("select count(*)::int as n from public.payai_progress")).n,2);
  // A grant on a single column is still access for visitors who have not signed in.
  await db.exec("grant select (backup) on public.payai_progress to anon");
  assert.deepEqual((await db.query(verify)).rows.map(r=>r.anon_access),[false,true]);
  console.log("PASS PostgreSQL migration, anon, two users, RLS, column grants, stale update, transactional rerun");
 }finally{await db.close();}
})().catch(error=>{console.error(error.message);process.exitCode=1;});
