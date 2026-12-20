import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
const load = key => readFileSync(new URL("../extension/" + key, import.meta.url), "utf8");
const scope = "https://www.googleapis.com/auth/gmail.metadata";
const tick = {name: "payai:hourly"};
function fixture({configured = true} = {}) {
  const local = {}, session = {}, log = [], alarms = [], identityCalls = [], listeners = {};
  const base = "chrome-extension://app/";
  const source = {id: "app", url: base + "newtab.html"};
  const cb = name => ({addListener: fn => listeners[name] = fn});
  const storage = target => ({
    async set(values) { Object.assign(target, structuredClone(values)); },
    async get(key) { return {[key]: structuredClone(target[key])}; },
    async remove(key) { delete target[key]; }
  });
  const identity = {
    onSignInChanged:cb("sign"),
    async getAuthToken(options) {
      identityCalls.push(structuredClone(options));
      return {token:"sample-access-token", grantedScopes:[scope]};
    },
    async clearAllCachedAuthTokens() { log.push("cleared"); },
    async removeCachedAuthToken() { log.push("removed"); }
  };
  const chrome = {
    storage: {local:storage(local), session:storage(session)},
    alarms: {
      onAlarm:cb("alarm"),
      async get() { return alarms[0]; },
      async create(name, args) { alarms.push({name, ...args}); }
    },
    runtime: {
      id:"app", getURL: path=>base+path,
      getManifest: ()=>configured ? {oauth2:{client_id:"local-test.apps.googleusercontent.com",scopes:[scope]}} : {},
      onMessage:cb("message"), onStartup:cb("startup"), onInstalled:cb("install")
    }
  };
  if (configured) chrome.identity = identity;
  const mockResponse = (value, status=200) => ({status, ok:status===200, json:async()=>value});
  const fake = {
    chrome, local, session, log, alarms, identityCalls, listeners, mockResponse,
    feedCalls:0,
    async feed() { fake.feedCalls++; return {items:[{id:"abc"}],errors:[],updatedAt:Date.now()}; },
    async request(url, options) {
      log.push({url,options});
      const path = url.pathname;
      if (path.endsWith("/profile")) return mockResponse({emailAddress:"demo+study@example.test"});
      if (path.endsWith("/messages")) return mockResponse({
        messages:[{id:"ab",threadId:"af"},{id:"badbeef"},{id:"11"},{id:"12"},{id:"../../else"}], nextPageToken:"extra"
      });
      if (path.endsWith("/11")) return mockResponse({},404);
      return mockResponse({
        id:"ignored", threadId:"invalid/path", labelIds:path.endsWith("/12") ? ["INBOX"] : ["INBOX","UNREAD"],
        internalDate:path.endsWith("/ab")?"123":"456", snippet:"private snippet",
        payload: {headers:[
          {name:"Subject",value:"Mời ☀\n\t kiểm tra\u202E lịch"}, {name:"FROM",value:"Demo <demo@example.test>"},
          {name:"X-other",value:"private header"}
        ], body:{data:"private body"}}
      });
    },
    send(type) {
      return new Promise(resolve=>{
        assert.equal(listeners.message({type:"payai:"+type}, source, resolve),true);
      });
    }
  };
  const context = vm.createContext({
    chrome, URL, URLSearchParams, AbortController, setTimeout, clearTimeout,
    fetch:(...args)=>fake.request(...args),
    importScripts(...paths) {
      for(const path of paths) {
        if (path==="mail.js") vm.runInContext(load(path),context);
        else if (path==="events.js") context.PayEvents={refresh:(...args)=>fake.feed(...args)};
        else throw Error(path);
      }
    }
  });
  vm.runInContext(load("worker.js"),context);
  return fake;
}

test("Gmail disabled by default, hourly events continue without identity permission", async()=>{
  const f=fixture({configured:false});
  await f.listeners.install();
  assert.equal(f.alarms[0].name,tick.name);
  assert.equal(f.alarms[0].periodInMinutes,60);
  assert.equal((await f.send("status")).mail.configured,false);
  assert.equal((await f.send("mail:connect")).ok,false);
  assert.equal(f.log.length,0);
  assert.equal(f.feedCalls,1);
  await f.listeners.alarm(tick);
  assert.equal(f.feedCalls,2);
  assert.equal(f.local.payEvents.items[0].id,"abc");
});

test("Gmail only after opt-in, INBOX and UNREAD labels, metadata only, no token or body storage",async()=>{
  const f=fixture();
  await f.listeners.startup();
  await f.listeners.alarm(tick);
  const disabled=await f.send("mail:refresh");
  assert.equal(disabled.ok,false);
  assert.equal(f.identityCalls.length,0);
  const {mail,ok}=await f.send("mail:connect");
  assert.equal(ok,true);
  assert.equal(mail.connected,true);
  assert.equal(mail.more,true);
  assert.equal(mail.items.length,2);
  assert.deepEqual(f.identityCalls,[{interactive:true,scopes:[scope]}]);
  assert.deepEqual(f.log[0].url.searchParams.getAll("labelIds"),["INBOX","UNREAD"]);
  assert.equal(f.log[0].url.searchParams.has("q"),false);
  assert.equal(f.log[0].url.searchParams.get("maxResults"),"8");
  assert.equal(f.log.length,6);
  for (const {url,options} of f.log) {
    assert.equal(url.origin,"https://gmail.googleapis.com");
    assert.equal(options.method,"GET");
    assert.equal(options.credentials,"omit");
    assert.equal(options.cache,"no-store");
    assert.equal(options.redirect,"error");
    if (/\/messages\//.test(url.pathname)) {
      assert.equal(url.searchParams.get("format"),"metadata");
      assert.deepEqual(url.searchParams.getAll("metadataHeaders"),["Subject","From"]);
    }
  }
  assert.deepEqual(f.session.payMail.items[1],{
    id:"ab",subject:"Mời ☀ kiểm tra lịch",from:"Demo <demo@example.test>",date:123,
    url:"https://mail.google.com/mail/u/?authuser=demo%2Bstudy%40example.test#all/af"
  });
  assert.equal(f.local.payMailEnabled,true);
  assert.doesNotMatch(JSON.stringify(f.local),/demo|kiểm tra|token/);
  assert.doesNotMatch(JSON.stringify([mail,f.session]),/private|sample-access-token/);
  await f.listeners.alarm(tick);
  assert.equal(f.identityCalls.length,1);
  f.session.payMail.updatedAt-=86400000;
  await f.listeners.alarm(tick);
  assert.deepEqual(f.identityCalls[1],{interactive:false,scopes:[scope]});
  await f.send("mail:refresh");
  assert.equal(f.identityCalls[2].interactive,false);
  await f.listeners.sign({},false);
  assert.equal(f.session.payMail,undefined);
  assert.equal(f.local.payMailEnabled,undefined);
  assert.equal(f.log.at(-1),"cleared");
  await f.listeners.alarm(tick);
  assert.equal(f.identityCalls.length,3);
});

test("Gmail 401 invalidates once and retries silently, 403 drops metadata without leaking error text",async()=>{
  const f=fixture();
  let requests=0;
  f.request=async()=>f.mockResponse({},requests++===0?401:200);
  const ok=await f.send("mail:connect");
  assert.equal(ok.ok,true);
  assert.equal(ok.mail.items.length,0);
  assert.deepEqual(f.identityCalls.map(o=>o.interactive),[true,false]);
  assert.deepEqual(f.log,["removed"]);
  f.request=async()=>f.mockResponse({error:"private failure"},403);
  const failed=await f.send("mail:refresh");
  assert.equal(failed.ok,false);
  assert.equal(failed.mail.connected,false);
  assert.equal(failed.mail.items.length,0);
  assert.doesNotMatch(JSON.stringify(failed),/private|sample-access-token/);
  assert.equal(f.local.payMailEnabled,undefined);
});

test("Gmail disconnect cancels a pending refresh even if its stale network response arrives later",async()=>{
  const f=fixture();
  await f.send("mail:connect");
  const started=Promise.withResolvers(), reply=Promise.withResolvers();
  f.request=async()=>{started.resolve();return reply.promise;};
  const stale=f.send("mail:refresh");
  await started.promise;
  await f.send("mail:disconnect");
  reply.resolve(f.mockResponse({}));
  assert.equal((await stale).mail.connected,false);
  assert.equal(f.session.payMail,undefined);
  assert.equal(f.local.payMailEnabled,undefined);
  assert.equal(f.listeners.message({type:"payai:mail:connect"},{id:"app",url:"https://example.org/"},()=>{}),false);
});

test("Events and mail do not block each other, coalesce in-flight refreshes and preserve the last valid feed",async()=>{
  const f=fixture();
  const pending=Promise.withResolvers();
  f.feed=async()=>{f.feedCalls++;return pending.promise;};
  const a=f.send("events:refresh"),b=f.send("events:refresh");
  const initial=await f.send("status");
  assert.equal(initial.events.items.length,0);
  assert.equal((await f.send("mail:connect")).mail.items.length,2);
  assert.equal(f.feedCalls,1);
  pending.resolve({items:[{id:"cached"}],updatedAt:123,errors:[]});
  await Promise.all([a,b]);
  f.feed=async()=>{throw Error("private endpoint");};
  await f.listeners.alarm(tick);
  assert.equal(f.local.payEvents.items[0].id,"cached");
  assert.equal(f.local.payEvents.updatedAt,123);
  assert.equal(f.local.payEvents.errors.length,1);
  assert.doesNotMatch(JSON.stringify(f.local.payEvents),/private endpoint/);
});
