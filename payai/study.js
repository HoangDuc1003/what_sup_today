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
 function restore(raw={}){
  const records={},prefs={};
  for(const [id,r] of Object.entries(raw?.records||{})){
   if(!valid(id)||!r||typeof r!=="object")continue;
   const row=records[id]={};
   for(const k of flags)if(r[k]===true)row[k]=true;
   for(const k of ["note","draft"])if(typeof r[k]==="string")row[k]=r[k].slice(0,4000);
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
 function merge(local,remote){
  const result=restore(local);
  for(const [id,row] of Object.entries(remote.records)){
   const keep=result.records[id]??={};
   for(const key of flags)if(row[key])keep[key]=true;
   for(const key of ["note","draft"])if(row[key]){
    if(!keep[key])keep[key]=row[key];
    else if(!keep[key].split("\n——\n").includes(row[key])&&keep[key]!==row[key]){
     const joined=keep[key]+"\n——\n"+row[key];
     if(joined.length>4000)throw Error("Ghi chú gộp vượt 4.000 ký tự. Giữ hai bản riêng.");
     keep[key]=joined;
    }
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
    if(!await provider.put(revision,snapshot))throw Error("Bản từ xa đã đổi. Tải lại và so sánh trước khi ghi.");
   }
  };
 }
 return {tasks,options,restore,merge,visit,name,gaps,suggest,transfer};
})();
