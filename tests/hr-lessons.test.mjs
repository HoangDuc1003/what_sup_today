import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import {spawnSync} from "node:child_process";

const context=vm.createContext({});
vm.runInContext(fs.readFileSync(new URL("../hr-lessons.js",import.meta.url),"utf8")+"\nglobalThis.lessons=HrLessons;",context);
const L=context.lessons;
const plain=x=>JSON.parse(JSON.stringify(x));
const kinds=["tools","memory","proc","systems","bits","arch","lifetime","vm","cppcore","schedule","osreview","debugcpp","cpprecall","sem","json","debug","pyreview","pyrecall"];
const reviewed={start:1000,end:1201000};
const cleanOutput=s=>s.trim().split(/\r?\n/).map(line=>line.trimEnd()).join("\n");

test("lesson catalog fits existing study and review timeboxes",()=>{
  assert.equal(new Set(L.cards.map(c=>c.id)).size,L.cards.length);
  for(const c of L.cards){
    for(const field of ["id","title","goal","check","recall","answer"]){
      assert.ok(typeof c[field]==="string"&&c[field].trim(),c.id+" "+field);
    }
    assert.ok(c.at.length&&c.prerequisites.length&&c.steps.length,c.id);
    const minutes=c.steps.map(s=>Number(s.match(/^(\d+)′ /)?.[1]));
    assert.ok(minutes.every(n=>Number.isInteger(n)&&n>0),c.id+" explicit step durations");
    assert.equal(minutes.reduce((a,b)=>a+b,0),c.minutes,c.id+" step sum");
    assert.ok(c.minutes>0&&c.minutes<=30,c.id+" capped duration");
    for(const s of [c.source,...c.related||[]]){
      const url=new URL(s.url);
      assert.equal(url.protocol,"https:",c.id);
      assert.ok(["docs.python.org","www.postgresql.org","eel.is","pages.cs.wisc.edu","ocw.mit.edu"].includes(url.hostname),c.id+" primary reference");
      assert.ok(s.title,c.id+" reference label");
    }
  }
  for(const kind of kinds){
    const cards=L.forBlock({kind,planVersion:2});
    assert.ok(cards.length>=1&&cards.length<=2,kind+" bounded lesson count");
    assert.equal(cards.reduce((n,c)=>n+c.minutes,0),30,kind+" uses existing 30 minutes");
  }
  assert.ok(L.forBlock({kind:"tools"}).some(c=>c.id==="counting-baseline"));
  assert.ok(L.forBlock({kind:"memory"}).some(c=>c.id==="sql-first-pass"));
});

test("no lesson payload is returned for mock, diagnostic, coding drill or transfer blocks",()=>{
  for(const kind of ["S","A","M","B","L","diag","drill","repair","reviewA","limits","reviewB","transfer"]){
    for(const run of [undefined,{start:1000},reviewed]){
      assert.deepEqual(plain(L.forBlock({kind,run})),[],kind);
    }
  }
  assert.deepEqual(plain(L.forBlock({kind:"tools",planVersion:1})),[],"old timetable remains old");
  assert.deepEqual(plain(L.forBlock({kind:"__proto__"})),[]);
  assert.deepEqual(plain(L.forBlock(null)),[]);
});

test("Python practice cards appear only for a completed run and use its ten-minute review",()=>{
  for(const letter of "ABCDEFGH"){
    const kind="py"+letter;
    for(const run of [undefined,{start:1000},{start:1000,end:999},{start:1000,end:"1201000"}]){
      assert.deepEqual(plain(L.forBlock({kind,run})),[],kind+" hidden before result");
    }
    const cards=L.forBlock({kind,run:reviewed});
    assert.equal(cards.length,1,kind);
    assert.equal(cards[0].phase,"review");
    assert.equal(cards[0].minutes,10,kind+" fits 20+10 practice");
    assert.equal(L.forBlock({kind,...reviewed}).length,1,"stored run shape supported");
  }
});

const cxx=process.env.CXX||"g++";
const python=process.env.PYTHON||"python3";
const available=command=>spawnSync(command,["--version"],{timeout:5000}).status===0;
const hasCxx=available(cxx),hasPython=available(python);

for(const card of L.cards.filter(c=>c.code)){
  const {language,text:source,output}=card.code;
  const canRun=language==="cpp"?hasCxx:hasPython;
  test("displayed example executes: "+card.id,{skip:canRun?false:"requires "+(language==="cpp"?cxx:python)},()=>{
    const dir=fs.mkdtempSync(path.join(os.tmpdir(),"hr-lesson-"));
    try{
      let result;
      if(language==="cpp"){
        const file=path.join(dir,"lesson.cpp"),binary=path.join(dir,process.platform==="win32"?"lesson.exe":"lesson");
        fs.writeFileSync(file,source);
        const build=spawnSync(cxx,["-std=c++17","-Wall","-Wextra","-pedantic",file,"-o",binary],{encoding:"utf8",timeout:20000});
        assert.equal(build.status,0,build.stderr||build.error?.message);
        result=spawnSync(binary,[],{encoding:"utf8",timeout:5000});
      }else if(language==="python"){
        result=spawnSync(python,["-I","-c",source],{encoding:"utf8",timeout:5000});
      }else if(language==="sql"){
        // This example uses the common VALUES/COUNT/GROUP BY subset. SQLite is
        // only a local semantic cross-check; this is not a PostgreSQL CI claim.
        result=spawnSync(python,["-I","-c","import sqlite3, sys\nrows = sqlite3.connect(':memory:').execute(sys.stdin.read())\nfor row in rows: print(' | '.join(map(str, row)))"],{input:source,encoding:"utf8",timeout:5000});
      }else assert.fail("Unsupported example language: "+language);
      assert.equal(result.status,0,result.stderr||result.error?.message);
      assert.equal(cleanOutput(result.stdout),cleanOutput(output));
    }finally{
      fs.rmSync(dir,{recursive:true,force:true});
    }
  });
}
