"use strict";
// Supabase REST writes are conditional on both the signed-in user and the
// revision just read. A newly connected device must choose its first copy.
const PayCloud=(()=>{
 const configKey="payai-cloud-v1",sessionKey="payai-auth-v1";
 let client,config,account="",timer,busy=false,preview=null,message="",epoch=0;
 const valid=(url,key)=>/^https:\/\/[a-z0-9]{12,40}\.supabase\.co$/.test(url)&&/^sb_publishable_[A-Za-z0-9_-]{12,200}$/.test(key);
 const baseKey=()=>"payai-base-v1-"+config.url+"-"+account;
 const opened=()=>modal.open&&modal.classList.contains("cloud");
 const status=v=>{message=v;if(opened())$("syncStatus").textContent=v;};
 function setBusy(value){
  busy=value;
  if(opened())for(const b of modal.querySelectorAll('button[data-action^="sync-"],button[data-action^="map-"],#cloudForm button'))b.disabled=value;
 }
 function readConfig(){
  try{const c=JSON.parse(localStorage.getItem(configKey));if(valid(c?.url,c?.key))return c;}catch{}
 }
 function create(c){
  config=c;
  client=new PayAuth.AuthClient({url:c.url+"/auth/v1",headers:{apikey:c.key},
   storageKey:sessionKey+"-"+new URL(c.url).hostname,detectSessionInUrl:false,persistSession:true,autoRefreshToken:true});
 }
 function schedule(delay=1800){
  if(!account||!gameReady||preview||storageBlocked)return;
  clearTimeout(timer);timer=setTimeout(()=>run(),delay);
 }
 function changed(){schedule();}
 async function start(){
  const c=readConfig();if(!c)return;
  try{
   create(c);
   const {data}=await client.getSession();
   account=data.session?.user?.id||"";
   if(account)schedule(500);
  }catch{status("Chưa kết nối được. Mở Đồng bộ để đăng nhập lại.");}
 }
 function show(){
  const c=readConfig();
  panel("Đồng bộ · Supabase",`<p id="syncStatus" role="status">${escapeText(message||(account?"Đã đăng nhập":"Đăng nhập cùng tài khoản trên hai thiết bị."))}</p>
   ${account?`<div class="menu">${button("Đồng bộ ngay","sync-now","primary")}${button("Đăng xuất","sync-out")}</div>
   <div id="compareCloud"></div>
   <p class="muted">Sau khi chọn bản đầu tiên, PayAI đồng bộ khi có thay đổi, lúc mở lại và định kỳ khi đang dùng. Nếu hai máy cùng sửa, bạn chọn cách xử lý. Đăng xuất giữ dữ liệu trên máy.</p>
   ${withArt?button("Lưu bản đồ riêng lên Supabase","map-upload","list"):typeof PayWeb!=="undefined"?button("Nhận bản đồ riêng từ Supabase","map-download","list"):""}
   <small>Chỉ chuyển bộ 25 ảnh riêng khi bạn chọn. Chỉ dùng ảnh bạn có quyền lưu trên tài khoản.</small>`:
   `<p>Tiến độ, điểm danh, ghi chú, minh chứng và đội hình sẽ được lưu trong dự án riêng sau khi bạn chọn đồng bộ. Không kèm thư Gmail hoặc hình ảnh.</p>
   <form id="cloudForm" autocomplete="off">
   <label>Project URL<input required type="url" id="cloudUrl" placeholder="https://…supabase.co" value="${escapeText(c?.url)}"></label>
   <label>Publishable key<input required id="cloudKey" autocapitalize="none" spellcheck="false" placeholder="sb_publishable_…" value="${escapeText(c?.key)}"></label>
   <label>Email<input required type="email" id="cloudEmail" autocomplete="username"></label>
   <label>Mật khẩu tài khoản PayAI<input required type="password" id="cloudPass" autocomplete="current-password"></label>
   <button type="submit" class="primary">Đăng nhập</button></form>
   <p class="muted">Tạo người dùng trong Authentication của dự án trước. Không dùng mật khẩu cơ sở dữ liệu hoặc khóa secret.</p>`}
   <div class="menu">${button("Xuất JSON","export")}${button("Đóng","close")}</div>`,"cloud");
  if(!account)$("cloudForm").onsubmit=login;
  comparison();setBusy(busy);
 }
 function comparison(){
  if(!opened()||!$("compareCloud"))return;
  $("compareCloud").innerHTML=preview?`<div class="paper"><b>Máy này · ${S.done.size} bài · ${S.days.length} ngày</b>
   <p>${preview.row?`Supabase · ${preview.next.done.size} bài · ${preview.next.days.length} ngày`:"Chưa có bản trên Supabase."}</p>
   ${preview.row?`<p>Gộp giữ đội hình và phần thưởng máy này, nhập thêm bài đã xong, ghi chú, dấu ấn và điểm danh. Chọn một bản sẽ thay dữ liệu bên kia. Hãy xuất JSON trước khi thay.</p>
   ${button("Gộp học tập và điểm danh","sync-merge","list primary")}${button("Dùng bản Supabase","sync-pull","list")}`:""}
   ${button(preview.row?"Dùng bản máy này":"Bắt đầu đồng bộ từ máy này","sync-push","list")} </div>`:"";
 }
 async function login(e){
  e.preventDefault();if(busy)return;
  const c={url:$("cloudUrl").value.trim().replace(/\/$/,""),key:$("cloudKey").value.trim()};
  if(!valid(c.url,c.key)){status("Cần Project URL https://…supabase.co và khóa sb_publishable_…");return;}
  setBusy(true);status("Đang đăng nhập…");
  try{
   if(!client||config.url!==c.url||config.key!==c.key){client?.stopAutoRefresh();create(c);}
   const credentials={email:$("cloudEmail").value.trim(),password:$("cloudPass").value};
   $("cloudPass").value="";
   const {data,error}=await client.signInWithPassword(credentials);
   if(error||!data.session)throw Error();
   localStorage.setItem(configKey,JSON.stringify(c));account=data.session.user.id;
   if(opened())show();
  }catch{status("Chưa đăng nhập được. Kiểm tra dự án, email, mật khẩu và kết nối.");}
  finally{setBusy(false);}
  if(account)run("now");
 }
 async function logout(){
  if(busy)return;
  epoch++;clearTimeout(timer);localStorage.removeItem(baseKey());account="";preview=null;
  localStorage.removeItem(configKey);
  try{await client.signOut({scope:"local"});}catch{}
  client.stopAutoRefresh();
  localStorage.removeItem(sessionKey+"-"+new URL(config.url).hostname);
  client=null;message="Đã ngắt đồng bộ trên thiết bị này.";if(opened())show();
 }
 async function request(table,query="",method="GET",payload,prefer="return=representation"){
  const uid=account;
  const {data:{session}}=await client.getSession();
  if(!session||session.user.id!==uid||uid!==account)throw Error("auth");
  const response=await fetch(config.url+"/rest/v1/"+table+"?"+query,{
   method,credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(table==="payai_maps"?45000:18000),
   headers:{apikey:config.key,Authorization:"Bearer "+session.access_token,"Content-Type":"application/json",Prefer:prefer},
   body:payload?JSON.stringify(payload):undefined
  });
  if(response.status===409)throw Error("conflict");
  if(!response.ok)throw Error(response.status===401?"auth":"db");
  return response.status===204?[]:response.json();
 }
 const filter=()=>"user_id=eq."+encodeURIComponent(account);
 const provider={
  async get(){
   const [row]=await request("payai_progress",filter()+"&select=revision,backup");
   return row;
  },
  async put(old,snapshot){
   const rows=await request("payai_progress",old?filter()+"&revision=eq."+old+"&select=revision":"select=revision",
    old?"PATCH":"POST",{...(old?{}:{user_id:account}),revision:(old||0)+1,backup:snapshot});
   return rows.length===1&&rows[0].revision===(old||0)+1;
  }
 };
 const api=PayStudy.transfer(provider);
 const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==="object"?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
 async function digest(raw){
  const bytes=new TextEncoder().encode(JSON.stringify(canonical(JSON.parse(raw))));
  const hash=await crypto.subtle.digest("SHA-256",bytes);
  return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,"0")).join("");
 }
 function direction(base,hash,row){
  if(!base||!row)return "compare";
  if(base.revision===row.revision)return base.hash===hash?"same":"push";
  return base.hash===hash&&row.revision>base.revision?"pull":"compare";
 }
 async function run(mode="auto"){
  if(busy||!account||storageBlocked||mode==="auto"&&(preview||document.hidden||opened()))return;
  if(navigator.onLine===false){status("Ngoại tuyến. Sẽ thử lại khi có mạng.");return;}
  setBusy(true);
  const generation=epoch;
  const check=()=>{if(generation!==epoch||!account)throw Error("auth");};
  try{
   status("Đang so sánh hai bản…");
   const raw=revision,hash=await digest(raw),base=JSON.parse(localStorage.getItem(baseKey())||"null");
   const row=await api.pull();check();
   if(row&&(row.backup.version!==2||!Number.isSafeInteger(row.revision)||row.revision<1))throw Error("invalid");
   const next=row?checkedState(row.backup.newtab):null;
   if(revision!==raw||localStorage.getItem(STATE_KEY)!==raw)throw Error("conflict");
   const explicit=["push","pull","merge"].includes(mode);
   if(explicit&&(!preview||preview.raw!==raw||preview.row?.revision!==row?.revision))throw Error("conflict");
   const action=explicit?mode:direction(base,hash,row);
   if(action==="compare"){
    preview={row,next,raw};
    status("Chọn bản muốn đồng bộ.");comparison();
    if(!opened())notify("Có hai bản tiến độ. Mở Đồng bộ để so sánh.",4500);
    return;
   }
   if(action==="pull"&&modal.open&&!opened()){status("Sẽ nhận tiến độ mới khi bạn đóng bài.");return;}
   let synced=raw,version=row?.revision||0;
   if(action==="merge"||action==="pull"){
    await editState(()=>{
     check();
     if(revision!==raw||modal.open&&!opened())throw Error("conflict");
     const area=S.area;
     if(action==="merge")mergeStudyState(next);else S=next;
     S.area=area;advanceProgress();
     if(saveState()===false){restoreState();throw Error("conflict");}
     synced=revision;document.body.classList.toggle("calm",S.calm);hud();
    });
   }
   if(action==="push"||action==="merge"){
    check();
    await api.push(version||null,{version:2,newtab:JSON.parse(synced)});version++;
   }
   check();
   if(action!=="same")localStorage.setItem(baseKey(),JSON.stringify({hash:await digest(synced),revision:version}));
   preview=null;comparison();status("Đã đồng bộ · "+new Date().toLocaleTimeString("vi-VN"));
   if(revision!==synced)schedule();
  }catch(e){
   if(e.message==="conflict"||e.message.includes("Bản từ xa")){
    preview=null;comparison();status("Dữ liệu vừa thay đổi. Bấm Đồng bộ ngay để so sánh lại.");
   }else status(e.message==="auth"?"Phiên đăng nhập đã hết. Hãy đăng xuất và đăng nhập lại.":e.message==="db"?"Kiểm tra bảng payai_progress, quyền RLS và cấu hình Supabase.":"Chưa đồng bộ được. Giữ nguyên bản trên máy, hãy kiểm tra mạng và dữ liệu.");
  }finally{setBusy(false);}
 }
 async function map(upload){
  if(busy||!account)return;
  if(upload&&(!withArt||!confirm("Lưu bộ 25 ảnh bạn có quyền sử dụng vào bảng riêng của tài khoản Supabase này?")))return;
  setBusy(true);status("Đang chuyển bản đồ riêng…");
  try{
   if(upload){
    const rows=await request("payai_maps",filter()+"&select=user_id","PATCH",{pack:PayMedia});
    if(!rows.length)await request("payai_maps","","POST",{user_id:account,pack:PayMedia},"return=minimal");
    status("Đã lưu. Mở Đồng bộ trên điện thoại và chọn Nhận bản đồ riêng.");
   }else{
    const [row]=await request("payai_maps",filter()+"&select=pack");
    if(!row){status("Chưa có bản đồ. Hãy lưu từ máy có bộ ảnh trước.");return;}
    await PayWeb.install(row.pack);
   }
  }catch{status("Không chuyển được bản đồ. Kiểm tra bảng payai_maps, bộ ảnh và quyền lưu trữ.");}
  finally{setBusy(false);}
 }
 function command(key){
  if(key==="sync")show();
  else if(key==="sync-out")logout();
  else if(["sync-now","sync-push","sync-pull","sync-merge"].includes(key))run(key.slice(5));
  else if(key==="map-upload"||key==="map-download")map(key==="map-upload");
  else return false;
  return true;
 }
 modal.addEventListener("close",()=>{if(modal.classList.contains("cloud"))schedule(1000);});
 addEventListener("online",()=>schedule(200));
 addEventListener("storage",e=>{if(e.key===configKey&&e.newValue!==e.oldValue){epoch++;account="";preview=null;status("Cấu hình đã đổi ở tab khác. Tải lại trang.");}});
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)schedule(500);});
 setInterval(()=>{if(account&&!document.hidden&&!preview)run();},90000);
 return {command,start,changed,direction,valid};
})();
