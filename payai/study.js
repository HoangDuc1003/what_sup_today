"use strict";
const PayStudy=(()=>{
 const tasks=new Map(PayCourse.tasks.map(t=>[t.id,t]));
 const valid=id=>tasks.has(id)||PayLibrary.nodes.has(id);
 const flags=["viewed","later","star","practiced","verified","complete"];
 const options={
  device:["Tự nhận thiết bị","Tôi đang dùng điện thoại","Tôi đang dùng máy tính","Tôi đang di chuyển"],
  intent:["Tự do khám phá","Tôi chỉ muốn đọc hoặc xem","Tôi muốn thực hành","Tôi muốn giải một vấn đề khó"],
  time:["Không giới hạn","5 phút","15 phút","30 phút","60 phút","2 giờ"],
  energy:["Bình thường","Muốn học nhẹ","Đang tập trung","Muốn thử thách bản thân"]
 };
 // Everything the learner types about a lesson, in the order it is compared and merged.
 const written={note:"Ghi chú",draft:"Nháp minh chứng",guess:"Dự đoán",teach:"Giảng lại"};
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
 function restore(raw={}){
  const records={},prefs={};
  for(const [id,r] of Object.entries(raw?.records||{})){
   if(!valid(id)||!r||typeof r!=="object")continue;
   const row=records[id]={};
   for(const k of flags)if(r[k]===true)row[k]=true;
   for(const k of Object.keys(written))if(typeof r[k]==="string"&&(r[k]||k==="note"||k==="draft"))row[k]=r[k].slice(0,4000);
   if(validRep(r.rep))row.rep={step:r.rep.step,at:r.rep.at};
  }
  for(const [k,values] of Object.entries(options)){
   const i=raw?.prefs?.[k];
   prefs[k]=Number.isInteger(i)&&values[i]?i:0;
  }
  const recent=[...new Set([...(Array.isArray(raw?.recent)?raw.recent.filter(valid):[]),...Object.keys(records)])];
  return {records,prefs,recent,focus:tasks.has(raw?.focus)?raw.focus:"",essentials:raw?.essentials===true};
 }
 function visit(state,id){
  state.recent=[id,...state.recent.filter(k=>k!==id)];
  if(tasks.has(id))state.focus=id;
  return state.records[id]??={};
 }
 // Every text the learner typed, keyed so that two copies compare field by field.
 function texts({learning,proof={},reviews={}}){
  const out={};
  for(const [id,row] of Object.entries(learning.records))
   for(const key of Object.keys(written))if(row[key])out[key+":"+id]=row[key];
  for(const [i,p] of Object.entries(proof))out["proof:"+i]=p.reason;
  for(const [n,r] of Object.entries(reviews))out["review:"+n]=
   [r.commit,r.cmd,r.notes,r.peer,r.values.join(" · "),r.checks.map(v=>v?"✓":"–").join(" "),r.blocked?"Còn lỗi chặn phát hành":""].filter(Boolean).join("\n");
  return out;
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
   const t=tasks.get(kind==="proof"?PayCourse.tasks[id].id:id);
   // A technical review has strict fields. Two versions are never joined.
   const strict=side==="both"&&kind==="review",text=side==="both"&&!strict?join(a,b):"";
   return {
    kind,id,mine:a,theirs:b,strict,text,long:text.length>4000,
    keep:strict||text&&text===a?"mine":text&&text===b?"theirs":side,
    label:kind==="review"?"Nghiệm thu chương "+id:
     (t?"C"+t.n+"."+(t.i+1)+" · "+t.name:name(id))+" · "+(written[kind]||"Minh chứng")
   };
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
 function merge(local,remote,old){
  const result=restore(local);
  for(const [id,row] of Object.entries(remote.records)){
   const keep=result.records[id]??={};
   for(const key of flags)if(row[key])keep[key]=true;
   // The later recall wins. On the same day the lower step does, so a miss is never hidden.
   if(row.rep&&(!keep.rep||row.rep.at>keep.rep.at||row.rep.at===keep.rep.at&&row.rep.step<keep.rep.step))keep.rep={...row.rep};
   for(const key of Object.keys(written)){
    const side=resolve(keep[key],row[key],old?.[key+":"+id]);
    if(side==="mine")continue;
    const text=side==="both"?join(keep[key],row[key]):row[key];
    if(text.length>4000)throw Error("Ghi chú “"+name(id)+"” gộp vượt 4.000 ký tự. Rút gọn một bản rồi gộp lại.");
    keep[key]=text;
   }
  }
  result.recent=[...new Set([...remote.recent,...local.recent])];
  result.focus=remote.focus||local.focus;
  return result;
 }
 function gaps({records},done){
  const seen=id=>records[id]||PayLibrary.nodes.get(id).tasks.some(t=>done.has(PayCourse.tasks.indexOf(t)));
  const pairs=[["transaction","isolation"],["race","deadlock"],["train","leakage"],["throughput","baseline"],["profiling","correctness"],["onnx","parity"]];
  return pairs.filter(([a,b])=>seen(a)&&!records[b]?.practiced&&!records[b]?.complete).map(([,b])=>b);
 }
 function suggest(state,done,task,phone){
  const {prefs,recent,records}=state;
  const light=prefs.intent===1||prefs.energy===1||[1,3].includes(prefs.device)||!prefs.device&&phone;
  const hard=prefs.energy===3||prefs.intent===3;
  const minutes=[Infinity,5,15,30,60,120][prefs.time];
  const later=recent.find(id=>records[id]?.later);
  const related=PayLibrary.related(task);
  const next=related.find(n=>!records[n.id])||related[0];
  const gap=gaps(state,done)[0];
  const rows=[];
  function add(action,label,why){
   if(!rows.some(r=>r.action===action))rows.push({action,label,why});
  }
  if(minutes<=15)add("test:"+PayCourse.tasks.indexOf(task),"Một câu tự kiểm","Phiên ngắn");
  if(hard&&minutes>=30)add("review:"+(task.site+1)*3,"Thử thách Boss","Thử sức trong vùng này");
  if(later&&(!light||prefs.intent===2))add("resume:"+later,"Thực hành bài đã lưu","Từ danh sách để sau");
  if(recent[0])add("resume:"+recent[0],name(recent[0]),"Lần gần nhất");
  if(!light&&minutes>=30)add("current",task.name,prefs.energy===2?"Phiên tập trung":"Dự án hiện tại");
  if(gap)add("node:"+gap,name(gap),"Một góc chưa thử");
  add("node:"+next.id,next.title,light?"Đọc nhanh trên thiết bị này":"Liên quan đến C"+task.n);
  return rows.slice(0,3);
 }
 function name(id){return tasks.get(id)?.name||PayLibrary.nodes.get(id)?.title;}
 // Only for a dedicated, authenticated PayAI store. The provider must
 // reject stale revisions atomically, including create-if-absent.
 function transfer(provider){
  return {
   async pull(){
    const row=await provider.get();
    if(row&&!row.backup?.newtab)throw Error("Sai định dạng bản lưu PayAI.");
    return row;
   },
   async push(revision,snapshot){
    if(!snapshot?.newtab||snapshot.version!==2)throw Error("Thiếu bản lưu PayAI.");
    const stored=await provider.put(revision,snapshot);
    if(!stored)throw Error("Bản từ xa đã đổi. Tải lại và so sánh trước khi ghi.");
    return stored;
   }
  };
 }
 // True when a copy saved by an older version lacks what this device has recorded on the branch map.
 const stripped=(mine,theirs)=>Object.entries(mine.records).some(([id,r])=>["guess","teach","rep"].some(k=>r[k]&&!theirs.records[id]?.[k]));
 return {tasks,options,dueOn,grade,stripped,restore,merge,texts,resolve,join,changes,difference,visit,name,gaps,suggest,transfer};
})();
