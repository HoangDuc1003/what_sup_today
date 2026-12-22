"use strict";
// Supabase REST writes are conditional on both the signed-in user and the
// revision just read. A newly connected device must choose its first copy.
const PayCloud=(()=>{
 const configKey="payai-cloud-v1",sessionKey="payai-auth-v1";
 let client,config,account="",timer=0,busy=false,preview=null,message="",epoch=0,pushedAt=0,waiting=false;
 const valid=(url,key)=>/^https:\/\/[a-z0-9]{12,40}\.supabase\.co$/.test(url)&&/^sb_publishable_[A-Za-z0-9_-]{12,200}$/.test(key);
 const authKey=url=>sessionKey+"-"+new URL(url).hostname;
 // What this device last shared: the hash and revision, the texts for a three-way merge, and
 // the hashes of writes whose reply has not arrived.
 const baseKey=()=>"payai-base-v1-"+config.url+"-"+account;
 function readBase(){try{return JSON.parse(localStorage.getItem(baseKey()))||{};}catch{return {};}}
 function writeBase(base){
  try{localStorage.setItem(baseKey(),JSON.stringify(base));}
  catch{localStorage.setItem(baseKey(),JSON.stringify({...base,texts:undefined}));}
 }
 const opened=()=>modal.open&&modal.classList.contains("cloud");
 // The branch map can take a newer copy in place, unless a text is being written there.
 const reading=()=>modal.open&&!opened()&&!(PayTree.opened()&&!PayTree.writing());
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
   storageKey:authKey(c.url),detectSessionInUrl:false,persistSession:true,autoRefreshToken:true});
 }
 function schedule(delay=1800){
  if(!account||!gameReady||preview||storageBlocked)return;
  clearTimeout(timer);timer=setTimeout(()=>{timer=0;run();},delay);
 }
 // Every write sends the whole save, so a note being typed goes out at most twice a minute.
 function changed(){
  schedule(document.activeElement?.matches("[data-note],[data-proof]")?Math.max(1800,pushedAt+30000-Date.now()):1800);
 }
 function start(){
  const c=readConfig();if(!c)return;
  try{
   create(c);
   // Read without the network: an expired token waits for a connection instead of a new login.
   account=JSON.parse(localStorage.getItem(authKey(c.url)))?.user?.id||"";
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
   <div class="menu">${button("Xuất JSON","export")}${button("Phiên bản cũ","history")}${button("Đóng","close","wide")}</div>`,"cloud");
  if(!account)$("cloudForm").onsubmit=login;
  comparison();setBusy(busy);
 }
 function comparison(){
  if(!opened()||!$("compareCloud"))return;
  if(!preview){$("compareCloud").innerHTML="";return;}
  const {row,next}=preview,rows=row?PayStudy.changes(PayStudy.texts(S),PayStudy.texts(next),readBase().texts):[];
  const count=s=>`${s.done.size} bài · ${s.days.length} ngày · ${Object.keys(PayStudy.texts(s)).length} mục ghi chép`;
  $("compareCloud").innerHTML=`<div class="paper"><b>Máy này · ${count(S)}</b>
   <p>${row?"Supabase · "+count(next):"Chưa có bản trên Supabase."}</p>
   ${row?`${changeList(rows,"Supabase")}<p>Gộp giữ đội hình và phần thưởng máy này, nhập thêm bài đã xong, ghi chú, dấu ấn và điểm danh. Chọn một bản sẽ thay dữ liệu bên kia. Bản bị thay được giữ trong Phiên bản cũ của máy này.</p>
   ${rows.some(r=>r.long)?"<p><b>Chưa gộp được.</b> Rút gọn ghi chú quá dài trên máy này rồi bấm Đồng bộ ngay, hoặc chọn một bản.</p>":button("Gộp học tập và điểm danh","sync-merge","list primary")}${button("Dùng bản Supabase","sync-pull","list")}`:""}
   ${button(row?"Dùng bản máy này":"Bắt đầu đồng bộ từ máy này","sync-push","list")} </div>`;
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
  localStorage.removeItem(authKey(config.url));
  client=null;message="Đã ngắt đồng bộ trên thiết bị này.";if(opened())show();
 }
 async function request(table,query="",method="GET",payload,prefer="return=representation"){
  const uid=account;
  const {data:{session}}=await client.getSession();
  // The client keeps a stored session when only the network failed.
  if(!session&&localStorage.getItem(authKey(config.url)))throw Error("offline");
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
  async head(){
   const [row]=await request("payai_progress",filter()+"&select=revision");
   return row;
  },
  // A new row counts from the clock. After a row is deleted by hand, a device that knew it must
  // not mistake the new one for its own copy.
  async put(old,snapshot){
   const next=(old||Math.floor(Date.now()/1000))+1;
   const rows=await request("payai_progress",old?filter()+"&revision=eq."+old+"&select=revision":"select=revision",
    old?"PATCH":"POST",{...(old?{}:{user_id:account}),revision:next,backup:snapshot});
   return rows.length===1&&rows[0].revision===next&&next;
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
 // auto: timers. leave: the page is being hidden with an unsent change. now: the button.
 // push, pull, merge: the choice made in the comparison.
 async function run(mode="auto"){
  const explicit=["push","pull","merge"].includes(mode);
  if(busy||!account||storageBlocked||!explicit&&mode!=="now"&&preview||mode==="auto"&&(document.hidden||opened()))return;
  if(navigator.onLine===false){status("Ngoại tuyến. Sẽ thử lại khi có mạng.");return;}
  setBusy(true);
  const generation=epoch;
  const check=()=>{if(generation!==epoch||!account)throw Error("auth");};
  try{
   if(mode!=="leave")status("Đang so sánh hai bản…");
   const raw=revision,hash=await digest(raw);
   let base=readBase(),action=mode,row,next,theirs;
   if(explicit){
    ({row,next,theirs}=preview||{});
    const head=await provider.head();check();
    if(preview?.raw!==raw||head?.revision!==row?.revision)throw Error("conflict");
   }else{
    // The revision settles an idle check and a one-sided edit. Only a newer or unknown copy is downloaded.
    row=base.revision&&(mode==="leave"?{revision:base.revision}:await provider.head());check();
    action=direction(base,hash,row);
    if(mode==="leave"&&action!=="push")return;
    waiting=action==="pull"&&reading();
    if(waiting){status("Sẽ nhận tiến độ mới khi bạn đóng bài.");return;}
    if(action==="pull"||action==="compare"){
     row=await api.pull();check();
     if(row&&(row.backup.version!==2||!Number.isSafeInteger(row.revision)||row.revision<1))throw Error("invalid");
     next=row?checkedState(row.backup.newtab):null;
     theirs=row&&await digest(JSON.stringify(row.backup.newtab));
     // The same content, or this device's own write whose reply was lost.
     if(row&&(theirs===hash||base.sent?.includes(theirs)))base={hash:theirs,revision:row.revision,texts:PayStudy.texts(next)};
     action=direction(base,hash,row);
    }
   }
   if(revision!==raw||localStorage.getItem(STATE_KEY)!==raw)throw Error("conflict");
   if(action==="compare"){
    preview={row,next,raw,theirs};
    status("Chọn bản muốn đồng bộ.");comparison();
    if(!opened())notify("Có hai bản tiến độ. Mở Đồng bộ để so sánh.",4500);
    return;
   }
   if(explicit&&row){
    const why=action==="merge"?" trước khi gộp":" trước khi thay";
    const kept=(action==="push"||keepVersion("Máy này"+why,raw))&&(action==="pull"||keepVersion("Supabase"+why,JSON.stringify(packed(next))));
    if(!mayReplace(kept)){status("Chưa thay đổi. Hãy xuất JSON trước.");return;}
   }
   // A device still on an older version drops these fields when it saves. Keep the fuller copy here.
   if(action==="pull"&&!explicit&&PayStudy.stripped(S.learning,next.learning))keepVersion("Máy này trước khi nhận bản thiếu ghi chép nhánh",raw);
   let synced=raw,version=row?.revision||0;
   if(action==="merge"||action==="pull"){
    await editState(()=>{
     check();
     if(revision!==raw||reading())throw Error("conflict");
     const area=S.area;
     if(action==="merge")mergeStudyState(next,base.texts);else S=next;
     S.area=area;advanceProgress();
     if(saveState()===false){restoreState();throw Error("conflict");}
     synced=revision;document.body.classList.toggle("calm",S.calm);hud();PayTree.refresh();
    });
   }
   // The choice is settled from here. A failed upload is retried without asking again.
   if(explicit)base=row?{hash:theirs,revision:row.revision,texts:PayStudy.texts(next)}:{};
   preview=null;
   const out=synced===raw?hash:await digest(synced);
   if((action==="push"||action==="merge")&&out!==base.hash){
    check();
    writeBase({...base,sent:[...(base.sent||[]),out].slice(-4)});
    version=await api.push(version||null,{version:2,newtab:JSON.parse(synced)});pushedAt=Date.now();
   }
   check();
   if(action!=="same"||next)writeBase({hash:out,revision:version,texts:PayStudy.texts(JSON.parse(synced))});
   comparison();status("Đã đồng bộ · "+new Date().toLocaleTimeString("vi-VN"));
   if(revision!==synced)changed();
  }catch(e){
   const stale=e.message==="conflict"||e.message.includes("Bản từ xa");
   if(stale)preview=null;
   comparison();
   status(stale?"Dữ liệu vừa thay đổi. Bấm Đồng bộ ngay để so sánh lại.":e.message==="auth"?"Phiên đăng nhập đã hết. Hãy đăng xuất và đăng nhập lại.":e.message==="db"?"Kiểm tra bảng payai_progress, quyền RLS và cấu hình Supabase.":"Chưa đồng bộ được. Giữ nguyên bản trên máy, hãy kiểm tra mạng và dữ liệu.");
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
 modal.addEventListener("close",()=>{if(waiting||timer||modal.classList.contains("cloud"))schedule(1000);});
 addEventListener("online",()=>schedule(200));
 addEventListener("storage",e=>{if(e.key===configKey&&e.newValue!==e.oldValue){epoch++;account="";preview=null;status("Cấu hình đã đổi ở tab khác. Tải lại trang.");}});
 document.addEventListener("visibilitychange",()=>{
  if(!document.hidden)schedule(500);
  else if(timer){clearTimeout(timer);timer=0;run("leave");}
 });
 setInterval(()=>{if(account&&!document.hidden&&!preview)run();},90000);
 return {command,start,changed,direction,valid};
})();
