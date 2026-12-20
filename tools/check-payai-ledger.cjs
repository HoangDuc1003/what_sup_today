"use strict";
// Read only an exported snapshot of the two isolated chapter-6 lab runs.
const fs=require("node:fs");
function audit(report){
 const errors=[];
 const check=(ok,msg)=>{if(!ok)errors.push(msg)};
 const id=v=>typeof v==="string"&&v.trim().length>0;
 function snapshot(s,posted,where){
  const expect=posted?[70,50]:[100,20];
  check(s?.A===expect[0]&&s?.B===expect[1],`${where} · Số dư phải là ${expect.join("/")}`);
  const entries=s?.entries,events=s?.outbox;
  if(!posted){
   check(Array.isArray(entries)&&entries.length===0,`${where} · Còn bút toán sau rollback`);
   check(Array.isArray(events)&&events.length===0,`${where} · Còn sự kiện sau rollback`);
   return;
  }
  check(id(s?.transferId),`${where} · Thiếu transferId`);
  check(Array.isArray(entries)&&entries.length===2&&entries.every(e=>e?.transferId===s?.transferId)
    &&entries.some(e=>e?.wallet==="A"&&e?.delta===-30)&&entries.some(e=>e?.wallet==="B"&&e?.delta===30),
    `${where} · Cần đúng hai bút toán A −30, B +30 cùng transferId`);
  check(Array.isArray(events)&&events.length===1&&id(events[0]?.eventId)
    &&events[0]?.transferId===s?.transferId&&events[0]?.type==="TransferPosted",
    `${where} · Cần đúng một TransferPosted của giao dịch`);
 }
 for(const scenario of ["rollback","lostReply"]){
  const run=report?.[scenario];
  if(!run||typeof run!=="object"){errors.push(`Thiếu ca ${scenario}`);continue;}
  check(id(run.firstKey)&&run.firstKey===run.retryKey,`${scenario} · Hai lần gọi cần cùng khóa giả lập`);
  snapshot(run.beforeRetry,scenario==="lostReply",scenario+" trước retry");
  snapshot(run.afterRetry,true,scenario+" sau retry");
  check(id(run.returnedId)&&run.returnedId===run.afterRetry?.transferId,`${scenario} · ID trả về không khớp`);
  if(scenario==="lostReply"){
   check(run.beforeRetry?.transferId===run.afterRetry?.transferId,"lostReply · Retry đổi giao dịch");
   check(run.beforeRetry?.outbox?.[0]?.eventId===run.afterRetry?.outbox?.[0]?.eventId,"lostReply · Retry đổi ID sự kiện");
  }
 }
 return errors;
}
module.exports={audit};
if(require.main===module){
 try{
  if(!process.argv[2])throw Error();
  const errors=audit(JSON.parse(fs.readFileSync(process.argv[2],"utf8").replace(/^\uFEFF/,"")));
  if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}
  else console.log("PASS · 2/2 ca trên bản xuất chương 6. Cần đối chiếu nguồn dữ liệu và log CI.");
 }catch{console.error("Cần tệp JSON đọc được. Xem reports/payai-ledger.md.");process.exitCode=2;}
}
