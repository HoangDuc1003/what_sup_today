"use strict";
// One save per browser, shared by every open tab. Each change is made on the newest copy, under a lock.
// Fields this version does not use, such as the old game, are carried along untouched.
const Store=(()=>{
 const KEY="payai-newtab-v1",HISTORY="payai-history-v1",ROWS=10,CHARS=1e6,DAILY="Trước thay đổi đầu tiên trong ngày";
 // A day starts at midnight in Vietnam on every device.
 const day=(ms=Date.now())=>new Date(ms+7*36e5).toISOString().slice(0,10);
 const isDay=v=>typeof v==="string"&&/^20\d\d-\d\d-\d\d$/.test(v)&&!isNaN(Date.parse(v))&&new Date(v).toISOString().startsWith(v);
 // Version 1 refuses a save without a team.
 const blank=()=>({done:[],proof:{},completedAt:{},days:[],reviews:{},learning:{records:{}},owned:[4],lead:4});
 function checked(o){
  if(!Array.isArray(o?.done))throw Error("Bản lưu không hợp lệ");
  const task=i=>Number.isInteger(+i)&&+i>=0&&+i<PayCourse.tasks.length,proof={},completedAt={};
  for(const [i,p] of Object.entries(o.proof||{}))
   if(task(i)&&typeof p?.reason==="string"&&p.reason.trim())proof[i]={...p,reason:p.reason.slice(0,4000),at:isDay(p.at)?p.at:""};
  for(const [i,d] of Object.entries(o.completedAt||{}))if(task(i)&&isDay(d))completedAt[i]=d;
  return {...o,done:[...new Set(o.done.filter(i=>typeof i==="number"&&task(i)))],proof,completedAt,
   days:[...new Set((Array.isArray(o.days)?o.days:[]).filter(d=>isDay(d)&&d<=day()))].sort(),
   reviews:o.reviews&&typeof o.reviews==="object"?o.reviews:{},learning:PayStudy.restore(o.learning),...(o.todo&&{todo:PayTodo.restore(o.todo)})};
 }
 // The planner before PayAI only knew which lessons were finished.
 function fromPlanner(data){
  const s=blank();
  for(const [i,{id}] of PayCourse.tasks.entries())if(data.done?.[id]){
   const old=data.proof?.[id],at=old?.at||data.at?.[id];
   s.done.push(i);s.completedAt[i]=at;
   s.proof[i]={reason:[old?.reason,old?.url].filter(v=>typeof v==="string"&&v.trim()).join("\n"),at};
  }
  return checked(s);
 }
 let raw="",state=blank(),broken=false,kept="",hooks={tell(){},changed(){}};
 function load(){
  raw=localStorage.getItem(KEY)||"";broken=true;
  if(raw)state=checked(JSON.parse(raw));
  broken=false;
 }
 function start(given){
  hooks=given;
  try{
   load();
   const old=!raw&&JSON.parse(localStorage.getItem("hoang-backend-tracker-v2"));
   if(old?.done)state=fromPlanner(old);
  }catch{ /* load() has marked an unreadable save. An unreadable planner is ignored. */ }
 }
 // Older copies stay on this device, capped, and give way when the main save needs the room.
 function versions(){
  try{return JSON.parse(localStorage.getItem(HISTORY)).filter(v=>Array.isArray(v?.state?.done));}catch{return [];}
 }
 // False when the copy could not be kept, so that a caller about to replace it can ask first.
 function keep(why,text){
  if(!text)return true;
  try{
   const rows=versions();
   if(rows.some(v=>JSON.stringify(v.state)===text))return true;
   rows.unshift({at:Math.max(Date.now(),(rows[0]?.at||0)+1),why,state:JSON.parse(text)});
   for(rows.splice(ROWS);rows.length;rows.pop()){
    const out=JSON.stringify(rows);
    if(out.length<=CHARS)try{localStorage.setItem(HISTORY,out);return true;}catch{ /* Full. Try again without the oldest copy. */ }
   }
  }catch{ /* The copy itself is not readable. */ }
  return false;
 }
 function save(){
  const text=JSON.stringify(state);
  if(text===raw)return;
  if(kept!==day()){
   kept=day();
   if(!versions().some(v=>v.why===DAILY&&day(v.at)===kept))keep(DAILY,raw);
  }
  try{localStorage.setItem(KEY,text);}
  catch(e){
   if(!localStorage.getItem(HISTORY))throw e;
   localStorage.removeItem(HISTORY);localStorage.setItem(KEY,text);
   hooks.tell("Máy hết chỗ nên các bản cũ đã bị bỏ.");
  }
  raw=text;hooks.changed();
 }
 // change(state) edits the newest copy or returns a new one. seen: the save it was decided on, when that matters.
 async function edit(change,seen){
  const run=()=>{
   const now=localStorage.getItem(KEY)||"";
   if(seen!==undefined&&now!==seen)throw Error("conflict");
   if(now!==raw)load();
   if(broken&&seen===undefined)throw Error("broken");
   state=change(state)||state;
   save();broken=false;
  };
  return navigator.locks?navigator.locks.request(KEY,run):run();
 }
 // Keeps everything both sides wrote. The old game stays as it is on this device.
 function merged(next,old){
  const mine=state,rows=PayStudy.changes(PayStudy.texts(mine),PayStudy.texts(next),old);
  const long=rows.find(r=>r.long);
  if(long)throw Error(long.label+" cộng lại vượt 4.000 ký tự. Rút gọn một bản rồi gộp lại.");
  const out={...next,...mine,done:[...new Set([...mine.done,...next.done])],days:[...new Set([...mine.days,...next.days])].sort(),
   completedAt:{...next.completedAt,...mine.completedAt},proof:{...mine.proof},reviews:{...mine.reviews},
   learning:PayStudy.merge(mine.learning,next.learning,old),...((mine.todo||next.todo)&&{todo:PayTodo.merge(mine.todo,next.todo)})};
  for(const {kind,id,keep,text} of rows)if(keep!=="mine"){
   if(kind==="proof")out.proof[id]=keep==="both"?{...mine.proof[id],reason:text}:next.proof[id];
   if(kind==="review")out.reviews[id]=next.reviews[id];
   if(kind==="todo")out.todo[id].note=keep==="both"?text:next.todo[id].note;
  }
  return out;
 }
 // An unreadable save is exported exactly as it is, so that it can still be rescued by hand.
 const pack=()=>broken?localStorage.getItem(KEY):JSON.stringify({version:2,app:"hoang-backend-tracker",
  data:{schemaVersion:2,done:Object.fromEntries(state.done.map(i=>[PayCourse.tasks[i].id,1]))},newtab:state},null,2);
 function unpack(text){
  const o=JSON.parse(text);
  if(o.version!==2||!o.newtab&&!o.data?.done)throw Error("Bản lưu không hợp lệ");
  return {next:o.newtab?checked(o.newtab):fromPlanner(o.data),whole:!!o.newtab};
 }
 return {KEY,day,start,load,edit,checked,merged,versions,keep,pack,unpack,
  get state(){return state;},get raw(){return raw;},get broken(){return broken;}};
})();
