"use strict";
// Pure rules for what the learner wrote: when to ask again, and how two copies of a save are compared and joined.
const PayStudy=(()=>{
 const tasks=new Map(PayCourse.tasks.map(t=>[t.id,t]));
 const index=t=>(t.n-1)*4+t.i,code=t=>(t.n>18?"G"+(t.n-18):"C"+t.n)+"."+(t.i+1),at=c=>PayCourse.tasks.find(t=>code(t)===c);
 // Notes from the old course library keep their ids, although that library is gone.
 const valid=id=>/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(id)&&!(id in {});
 const written={note:"ghi chú",draft:"kết quả",guess:"dự đoán",teach:"giảng lại"};
 // Days until the next recall. Step 0 is a miss, step 4 repeats.
 const waits=[1,1,3,7,21];
 const dueOn=({step,at})=>new Date(Date.parse(at)+waits[step]*864e5).toISOString().slice(0,10);
 // Only a recall that has fallen due moves up, so answering again right after the answer earns nothing.
 function grade(rep,ok,day){
  if(!ok)return {step:0,at:day};
  if(!rep)return {step:1,at:day};
  return dueOn(rep)<=day?{step:Math.min(rep.step+1,4),at:day}:rep;
 }
 function validRep(r){
  const time=/^\d{4}-\d\d-\d\d$/.test(r?.at)?Date.parse(r.at):NaN;
  return Number.isInteger(r?.step)&&r.step>=0&&r.step<waits.length&&time<=Date.now()+864e5&&new Date(time).toISOString().startsWith(r.at);
 }
 function restore(raw){
  const records={};
  for(const [id,r] of Object.entries(raw?.records||{})){
   if(!valid(id)||!r||typeof r!=="object")continue;
   const row=records[id]={...r};
   for(const k of Object.keys(written))if(typeof r[k]==="string")row[k]=r[k].slice(0,4000);else delete row[k];
   if(!validRep(r.rep))delete row.rep;
   if(Array.isArray(r.steps))row.steps=r.steps.filter(n=>Number.isInteger(n)&&n>=0&&n<9);else delete row.steps;
  }
  return {...raw,records};
 }
 // Every text the learner typed, keyed so that two copies compare field by field.
 function texts({learning,proof={},reviews={},todo={}}){
  const out={};
  for(const [id,row] of Object.entries(learning.records))
   for(const key of Object.keys(written))if(row[key])out[key+":"+id]=row[key];
  for(const [i,p] of Object.entries(proof))out["proof:"+i]=p.reason;
  for(const [id,r] of Object.entries(todo))if(r.note&&!r.gone)out["todo:"+id]=r.note;
  for(const [n,r] of Object.entries(reviews))out["review:"+n]=
   [r?.commit,r?.cmd,r?.notes,r?.peer,(r?.values||[]).join(" · "),(r?.checks||[]).map(v=>v?"✓":"–").join(" "),r?.blocked?"Còn lỗi chặn phát hành":""].filter(Boolean).join("\n");
  return out;
 }
 function label(key,todo){
  const [kind,id]=key.split(":"),t=kind==="proof"?PayCourse.tasks[id]:tasks.get(id);
  if(kind==="todo")return PayTodo.label(id,todo)+", ghi chú";
  return kind==="review"?"Nghiệm thu chương "+id:(t?code(t)+" "+t.name:id)+", "+(written[kind]||"kết quả");
 }
 // old is the text both devices last shared, undefined when unknown. Merging never erases a text.
 function resolve(mine,theirs,old){
  if(mine===theirs||!theirs||theirs===old)return "mine";
  return !mine||mine===old?"theirs":"both";
 }
 // A part that repeats another part, or was only continued by it, is written once.
 const seam="\n——\n";
 function join(mine,theirs){
  const all=[...mine.split(seam),...theirs.split(seam)];
  return all.filter((a,i)=>!all.some((b,j)=>i!==j&&b.startsWith(a)&&(a!==b||j<i))).join(seam);
 }
 function changes(mine,theirs,old){
  return Object.keys({...mine,...theirs}).filter(k=>mine[k]!==theirs[k]).map(k=>{
   const [kind,id]=k.split(":"),a=mine[k]||"",b=theirs[k]||"",side=resolve(a,b,old?.[k]);
   // A technical review has strict fields. Two versions are never joined.
   const strict=side==="both"&&kind==="review",text=side==="both"&&!strict?join(a,b):"";
   return {kind,id,mine:a,theirs:b,strict,text,long:text.length>4000,label:label(k),
    keep:strict||text&&text===a?"mine":text&&text===b?"theirs":side};
  });
 }
 // Whole words between the first and the last difference: [before, different, after] for each side.
 function difference(mine,theirs){
  const a=mine.split(/(\s+)/),b=theirs.split(/(\s+)/),max=Math.min(a.length,b.length);
  let i=0,j=0;
  while(i<max&&a[i]===b[i])i++;
  while(j<max-i&&a[a.length-1-j]===b[b.length-1-j])j++;
  return [a,b].map(v=>[v.slice(0,i),v.slice(i,v.length-j),v.slice(v.length-j)].map(part=>part.join("")));
 }
 function merge(mine,theirs,old){
  const result={...theirs,...restore(mine)};
  for(const [id,row] of Object.entries(theirs.records)){
   const keep=result.records[id]??={};
   for(const [k,v] of Object.entries(row)){
    if(k==="steps")keep.steps=[...new Set([...(keep.steps||[]),...v])];
    // The later recall wins. On the same day the lower step does, so a miss is never hidden.
    else if(k==="rep"){if(!keep.rep||v.at>keep.rep.at||v.at===keep.rep.at&&v.step<keep.rep.step)keep.rep={...v};}
    else if(!written[k])keep[k]??=v;
    else{
     const side=resolve(keep[k],v,old?.[k+":"+id]);
     if(side==="mine")continue;
     keep[k]=side==="both"?join(keep[k],v):v;
     if(keep[k].length>4000)throw Error(label(k+":"+id)+" cộng lại vượt 4.000 ký tự. Rút gọn một bản rồi gộp lại.");
    }
   }
  }
  return result;
 }
 // True when a copy lacks something recorded here that version 1 drops: the daily list, lessons after the first 72, steps, recalls.
 const stripped=(mine,theirs)=>Object.keys(mine.todo||{}).some(id=>!theirs.todo?.[id])||mine.done.some(i=>i>71&&!theirs.done.includes(i))||
  Object.entries(mine.learning.records).some(([id,r])=>["guess","teach","rep","steps"].some(k=>r[k]&&!theirs.learning.records[id]?.[k]));
 return {tasks,index,code,at,dueOn,grade,stripped,restore,merge,texts,label,resolve,join,changes,difference};
})();
