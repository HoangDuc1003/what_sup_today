"use strict";
// Pure rules of the daily list: which task sits in which hour, and what happens when a day goes differently.
// Lessons are a queue: an unfinished one moves to the next block of its kind by itself, so nothing piles up as debt.
// A practice block belongs to its day and passes with it. A one-off task waits on today's list until it is ticked.
const PayTodo=(()=>{
 const isDay=v=>typeof v==="string"&&/^20\d\d-\d\d-\d\d$/.test(v)&&!isNaN(Date.parse(v))&&new Date(v).toISOString().startsWith(v);
 const add=(day,n)=>new Date(Date.parse(day)+n*864e5).toISOString().slice(0,10);
 const monday=day=>add(day,-((new Date(day).getUTCDay()+6)%7));
 const minutes=s=>{const [h,m]=s.split(":");return h*60+ +m;};
 const clock=n=>String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");
 // The clock of Vietnam on every device, like the days.
 const now=(ms=Date.now())=>Math.floor((ms+7*36e5)%864e5/6e4);

 // "title | step | step". A step may end with a link in angle brackets.
 const step=s=>{const m=s.match(/^(.*) <(https:[^>]+)>$/);return m?{text:m[1],url:m[2]}:{text:s};};
 const task=text=>{const [title,...steps]=text.split(" | ");return {title,steps:steps.map(step)};};
 const slug=name=>name.toLowerCase().replace(/[^a-z0-9 -]/g,"").replace(/[ -]+/g,"-");
 const problems=line=>line.split(", ").map((s,i,all)=>all[0][0]==="!"?step(s.replace("!","")):{text:s,url:"https://leetcode.com/problems/"+slug(s)+"/"});

 const fixed=[],blocks={C:[],G:[]};
 for(const w of PayWeeks){
  const used={OA:0,CV:0,KT:0};
  for(const [i,line] of w.days.entries()){
   const day=add(w.from,i),seen={};
   for(const part of line?line.split(", "):[]){
    const [at,kind,min]=part.split(" "),n=seen[kind]=(seen[kind]||0)+1;
    const block={id:day+"-"+kind+(n>1?n:""),day,kind,at:minutes(at),min:+min};
    if(blocks[kind]){blocks[kind].push(block);continue;}
    if(kind==="EN")Object.assign(block,{title:"Nói tiếng Anh",steps:["Nhại theo một video tiếng Anh, 10 phút","Ghi âm 2 phút kể việc hôm nay","Nghe lại, sửa một lỗi, ghi âm lần nữa"].map(step)});
    else if(kind==="OA")Object.assign(block,{title:"Luyện C++",line:w.oa[0],steps:problems(w.oa[++used.OA]),
     how:min>=90&&w.oa[used.OA].split(", ").length>2?"Bấm giờ 90 phút cho cả ba bài, không AI. Thời gian còn lại để chữa bài sai.":"Mỗi bài 25 phút. Kẹt 10 phút thì viết cách chậm trước, rồi mới sửa cho nhanh."});
    else Object.assign(block,task(w[kind.toLowerCase()][used[kind]++]));
    fixed.push(block);
   }
  }
 }
 for(const [day,text] of Object.entries(PayOnce))fixed.push({id:"viec-"+day,day,kind:"VIEC",once:true,...task(text)});

 const units={};
 for(const kind of ["C","G"])units[kind]=PayQueue[kind].split(" ").flatMap(s=>{
  const [code,of=1]=s.split("*"),lesson=PayStudy.at(code);
  return Array.from({length:+of},(_,i)=>({id:code+"-"+(i+1),code,part:i+1,of:+of,lesson,
   ...(lesson?{title:lesson.name,line:PayPlan[code][0]}:task(PayExtra[code]))}));
 });
 const start=PayWeeks[0].from,end=add(PayWeeks.at(-1).from,6);
 const notice=day=>PayNotice.filter(([a,b])=>day>=a&&day<=b).map(n=>n[2]).join(", ");
 // The class of a day, if there is one. It is time that is taken, not a task: nothing to tick and no hours to count.
 function school(day){
  const {from,to,days,at,end}=PaySchool;
  if(day>=from&&day<=to&&days.includes(new Date(day).getUTCDay())&&!notice(day))return {at:minutes(at),min:minutes(end)-minutes(at)};
 }

 // What the learner changed. Every entry carries the time of its last change, so the newer one wins between devices.
 function restore(raw){
  const out={};
  for(const [id,r] of Object.entries(raw||{})){
   if(!/^[\w.-]{1,40}$/.test(id)||id in {}||!Number.isFinite(r?.t))continue;
   const e=out[id]={t:r.t};
   for(const k of ["ok","day"])if(isDay(r[k]))e[k]=r[k];
   if(Number.isInteger(r.at)&&r.at>=0&&r.at<1440)e.at=r.at;
   if(Number.isInteger(r.min)&&r.min>=5&&r.min<=720)e.min=r.min;
   if(typeof r.name==="string"&&r.name.trim())e.name=r.name.slice(0,200);
   if(typeof r.note==="string")e.note=r.note.slice(0,4000);
   if(Array.isArray(r.steps))e.steps=r.steps.filter(n=>Number.isInteger(n)&&n>=0&&n<20);
   if(r.gone)e.gone=1;
  }
  return out;
 }
 // Notes are compared and joined with the other texts. Everything else follows the newer entry.
 function merge(mine={},theirs={}){
  const out={...theirs};
  for(const [id,r] of Object.entries(mine)){
   out[id]={...(theirs[id]?.t>r.t?theirs[id]:r)};
   if(r.note===undefined)delete out[id].note;else out[id].note=r.note;
  }
  return out;
 }
 const byId=new Map([...fixed,...units.C,...units.G].map(b=>[b.id,b]));
 const label=(id,todo)=>todo?.[id]?.name||(byId.has(id)?byId.get(id).title+(byId.get(id).day?" "+ +byId.get(id).day.slice(8)+"/"+ +byId.get(id).day.slice(5,7):""):id);

 // Every day's list, for the whole schedule, seen from today.
 function agenda(state,today){
  const todo=state.todo||{},days=new Map(),late={},left=[];
  const put=(day,item)=>{if(!days.has(day))days.set(day,[]);days.get(day).push(item);};
  const timed=(id,b)=>({slot:id,at:todo[id]?.at??b.at,min:todo[id]?.min??b.min});
  for(const kind of ["C","G"]){
   const queue=[],did=new Map();
   for(const u of units[kind]){
    const i=u.lesson?PayStudy.index(u.lesson):-1,whole=state.done.includes(i),last=u.part===u.of;
    const ok=u.lesson&&last?whole&&(state.completedAt[i]||"-"):todo[u.id]?.ok||whole&&"-";
    if(!ok)queue.push(u);
    // A finished lesson hides the parts that were never ticked. Without a date it belongs to no day.
    else if(ok!=="-")did.set(ok,[...(did.get(ok)||[]),u]);
   }
   // Every block of one task shares its steps and its note.
   const show=(u,extra)=>({...u,key:u.id,memo:u.code+"-1",kind,...extra});
   const past=blocks[kind].filter(b=>b.day<today).length;
   late[kind]=Math.max(0,past-(units[kind].length-queue.length));
   for(const b of blocks[kind]){
    const u=b.day<=today&&did.get(b.day)?.shift();
    if(u)put(b.day,show(u,{...timed(b.id,b),ok:b.day}));
    else if(b.day>=today&&queue.length)put(b.day,show(queue.shift(),timed(b.id,b)));
   }
   for(const [day,more] of did)for(const u of more)put(day,show(u,{ok:day}));
   left.push(...queue);
  }
  for(const b of fixed){
   const r=todo[b.id]||{},on=r.day||b.day;
   if(r.gone)continue;
   const wait=b.once&&!r.ok&&on<today;
   put(b.once&&r.ok||(wait?today:on),{...b,key:b.id,...(b.once?{slot:b.id,at:wait?undefined:r.at,min:r.min}:timed(b.id,b)),ok:r.ok,from:wait?on:""});
  }
  for(const [id,r] of Object.entries(todo)){
   if(!r.name||r.gone||!r.day)continue;
   const wait=!r.ok&&r.day<today;
   put(r.ok||(wait?today:r.day),{id,key:id,slot:id,kind:"VIEC",own:true,title:r.name,steps:[],at:wait?undefined:r.at,min:r.min,ok:r.ok,from:wait?r.day:""});
  }
  // One question at a time. The next one takes its place.
  const [first,...more]=recalls(state,today);
  if(first)put(today,{id:"nho-"+PayStudy.code(first),key:"",kind:"NHO",recall:first,more:more.length,title:"Nhớ lại "+PayStudy.code(first),steps:[]});
  for(const list of days.values())list.sort((a,b)=>(a.at??-1)-(b.at??-1));
  return {days,late,left};
 }
 // Lessons whose question is due again, the longest waiting first.
 function recalls(state,today){
  const due=t=>PayStudy.dueOn(state.learning.records[t.id].rep);
  return PayCourse.tasks.filter((t,i)=>state.done.includes(i)&&state.learning.records[t.id]?.rep&&due(t)<=today).sort((a,b)=>due(a).localeCompare(due(b)));
 }
 const sum=list=>list.reduce((n,x)=>n+(x.at===undefined?0:x.min||0),0);
 const left=list=>list.filter(x=>x.at!==undefined&&!x.ok);
 const current=(list,time)=>left(list).find(x=>x.at<=time&&time<x.at+x.min);
 const passed=(list,time)=>left(list).filter(x=>x.at+x.min<=time);
 // From now on, in the same order. A task moves only if it would start before the one ahead of it has ended,
 // and never into class.
 function reflow(list,time,taken){
  let at=Math.ceil(time/5)*5;
  const out=[];
  for(const x of left(list)){
   let from=Math.max(at,x.at);
   if(taken&&from!==x.at&&from+x.min>taken.at&&from<taken.at+taken.min)from=taken.at+taken.min;
   if(from+x.min>23*60+30)break;
   if(from!==x.at)out.push([x.slot,from]);
   at=from+x.min;
  }
  return out;
 }
 return {isDay,add,monday,minutes,clock,now,start,end,units,blocks,fixed,notice,school,restore,merge,label,agenda,recalls,sum,current,passed,reflow};
})();
