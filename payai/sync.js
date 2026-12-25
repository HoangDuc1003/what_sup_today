"use strict";
// Optional sync through the learner's own Supabase project. A write only succeeds on the revision this device
// has just read, and a device that connects for the first time chooses which copy to keep.
const PaySync=(()=>{
 const configKey="payai-cloud-v1",sessionKey="payai-auth-v1";
 const guide="https://github.com/HoangDuc1003/what_sup_today/blob/main/docs/payai-supabase.md";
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
 const box=()=>document.getElementById("sync");
 const status=v=>{message=v;const e=document.getElementById("syncStatus");if(e)e.textContent=v;};
 function setBusy(value){
  busy=value;
  for(const b of box()?.querySelectorAll("button")||[])b.disabled=value;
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
  if(!account||preview||Store.broken)return;
  clearTimeout(timer);timer=setTimeout(()=>{timer=0;run();},delay);
 }
 // Every write sends the whole save, so a text being typed goes out at most twice a minute.
 function changed(){schedule(App.typing()?Math.max(1800,pushedAt+30000-Date.now()):1800);}
 function start(){
  const c=readConfig();if(!c)return;
  try{
   create(c);
   // Read without the network: an expired token waits for a connection instead of a new login.
   account=JSON.parse(localStorage.getItem(authKey(c.url)))?.user?.id||"";
   if(account)schedule(500);
  }catch{status("Chưa kết nối được. Đăng nhập lại ở đây.");}
 }
 function html(){
  if(account)return `<h2>Đồng bộ hai máy</h2><p id="syncStatus" role="status">${esc(message||"Đã đăng nhập.")}</p>
   ${preview?App.compare("Supabase",preview.next,readBase().texts,
    `${preview.row?App.button("Gộp cả hai","sync-merge","main")+App.button("Dùng bản Supabase","sync-pull"):""}${App.button(preview.row?"Dùng bản máy này":"Bắt đầu từ máy này","sync-push",preview.row?"":"main")}`):""}
   <p class="row">${preview?"":App.button("Đồng bộ ngay","sync-now")}${App.button("Đăng xuất","sync-out")}</p>`;
  const c=readConfig();
  return `<h2>Đồng bộ hai máy</h2><p>Dùng dự án Supabase của riêng bạn, đăng nhập cùng tài khoản trên từng máy. <a href="${guide}">Cách tạo dự án</a></p>
   <form id="cloudForm" autocomplete="off">
   <label>Project URL<input required type="url" id="cloudUrl" placeholder="https://….supabase.co" value="${esc(c?.url)}"></label>
   <label>Publishable key<input required id="cloudKey" autocapitalize="none" spellcheck="false" placeholder="sb_publishable_…" value="${esc(c?.key)}"></label>
   <label>Email<input required type="email" id="cloudEmail" autocomplete="username"></label>
   <label>Mật khẩu PayAI<input required type="password" id="cloudPass" autocomplete="current-password"></label>
   <button type="submit">Đăng nhập</button></form>
   <p id="syncStatus" role="status">${esc(message)}</p>`;
 }
 function paint(){if(box()){box().innerHTML=html();setBusy(busy);}}
 async function login(){
  if(busy)return;
  const field=id=>document.getElementById(id),c={url:field("cloudUrl").value.trim().replace(/\/$/,""),key:field("cloudKey").value.trim()};
  if(!valid(c.url,c.key)){status("Cần Project URL https://….supabase.co và khóa sb_publishable_…");return;}
  setBusy(true);status("Đang đăng nhập…");
  try{
   if(!client||config.url!==c.url||config.key!==c.key){client?.stopAutoRefresh();create(c);}
   const credentials={email:field("cloudEmail").value.trim(),password:field("cloudPass").value};
   field("cloudPass").value="";
   const {data,error}=await client.signInWithPassword(credentials);
   if(error||!data.session)throw Error();
   localStorage.setItem(configKey,JSON.stringify(c));account=data.session.user.id;message="";
  }catch{status("Chưa đăng nhập được. Kiểm tra dự án, email, mật khẩu và mạng.");}
  finally{setBusy(false);}
  if(account){paint();run("now");}
 }
 async function logout(){
  if(busy)return;
  epoch++;clearTimeout(timer);localStorage.removeItem(baseKey());account="";preview=null;
  localStorage.removeItem(configKey);
  try{await client.signOut({scope:"local"});}catch{}
  client.stopAutoRefresh();
  localStorage.removeItem(authKey(config.url));
  client=null;message="Đã đăng xuất. Dữ liệu vẫn còn trên máy này.";paint();
 }
 async function request(query,method="GET",payload){
  const uid=account;
  const {data:{session}}=await client.getSession();
  // The client keeps a stored session when only the network failed.
  if(!session&&localStorage.getItem(authKey(config.url)))throw Error("offline");
  if(!session||session.user.id!==uid||uid!==account)throw Error("auth");
  const response=await fetch(config.url+"/rest/v1/payai_progress?"+query,{
   method,credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(18000),
   headers:{apikey:config.key,Authorization:"Bearer "+session.access_token,"Content-Type":"application/json",Prefer:"return=representation"},
   body:payload?JSON.stringify(payload):undefined
  });
  if(response.status===409)throw Error("conflict");
  if(!response.ok)throw Error(response.status===401?"auth":"db");
  return response.json();
 }
 const filter=()=>"user_id=eq."+encodeURIComponent(account);
 const get=async columns=>(await request(filter()+"&select="+columns))[0];
 // A new row counts from the clock. After a row is deleted by hand, a device that knew it must
 // not mistake the new one for its own copy.
 async function put(old,newtab){
  const next=(old||Math.floor(Date.now()/1000))+1;
  const rows=await request(old?filter()+"&revision=eq."+old+"&select=revision":"select=revision",
   old?"PATCH":"POST",{...(old?{}:{user_id:account}),revision:next,backup:{version:2,newtab}});
  if(rows.length!==1||rows[0].revision!==next)throw Error("conflict");
  return next;
 }
 const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==="object"?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
 async function digest(raw){
  const bytes=new TextEncoder().encode(JSON.stringify(canonical(JSON.parse(raw||"null"))));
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
  if(busy||!account||Store.broken||!explicit&&mode!=="now"&&preview||mode==="auto"&&document.hidden)return;
  if(navigator.onLine===false){status("Đang mất mạng. PayAI thử lại khi có mạng.");return;}
  setBusy(true);
  const generation=epoch;
  const check=()=>{if(generation!==epoch||!account)throw Error("auth");};
  try{
   // A device that has never saved anything still needs a copy to compare.
   if(!Store.raw)await Store.edit(()=>{});
   if(mode!=="leave")status("Đang so sánh hai bản…");
   const raw=Store.raw,hash=await digest(raw);
   let base=readBase(),action=mode,row,next,theirs;
   if(explicit){
    ({row,next,theirs}=preview||{});
    const head=await get("revision");check();
    if(preview?.raw!==raw||head?.revision!==row?.revision)throw Error("conflict");
   }else{
    // The revision settles an idle check and a one-sided edit. Only a newer or unknown copy is downloaded.
    row=base.revision&&(mode==="leave"?{revision:base.revision}:await get("revision"));check();
    action=direction(base,hash,row);
    if(mode==="leave"&&action!=="push")return;
    waiting=action==="pull"&&App.typing();
    if(waiting){status("Sẽ nhận bản mới khi bạn gõ xong.");return;}
    if(action==="pull"||action==="compare"){
     row=await get("revision,backup");check();
     if(row&&(row.backup?.version!==2||!Number.isSafeInteger(row.revision)||row.revision<1))throw Error("invalid");
     next=row?Store.checked(row.backup.newtab):null;
     theirs=row&&await digest(JSON.stringify(row.backup.newtab));
     // The same content, or this device's own write whose reply was lost.
     if(row&&(theirs===hash||base.sent?.includes(theirs)))base={hash:theirs,revision:row.revision,texts:PayStudy.texts(next)};
     action=direction(base,hash,row);
    }
   }
   if(Store.raw!==raw||localStorage.getItem(Store.KEY)!==raw)throw Error("conflict");
   if(action==="compare"){
    preview={row,next,raw,theirs};
    message=row?"Hai bản khác nhau. Chọn cách xử lý.":"Supabase chưa có bản nào.";paint();
    if(!box())App.say('Có hai bản tiến độ khác nhau. <a href="#du-lieu">Chọn bản</a>');
    return;
   }
   if(explicit&&row){
    const why=action==="merge"?" trước khi gộp":" trước khi thay";
    const kept=(action==="push"||Store.keep("Máy này"+why,raw))&&(action==="pull"||Store.keep("Supabase"+why,JSON.stringify(next)));
    if(!App.mayReplace(kept)){status("Chưa đổi gì. Hãy xuất tệp trước.");return;}
   }
   // A device still on version 1 drops newer fields when it saves. Keep the fuller copy here and say so.
   const poorer=action==="pull"&&!explicit&&PayStudy.stripped(Store.state,next);
   if(poorer)Store.keep("Máy này trước khi nhận bản thiếu mục",raw);
   let synced=raw,version=row?.revision||0;
   if(action==="merge"||action==="pull"){
    await Store.edit(()=>{
     check();
     if(App.typing())throw Error("conflict");
     return action==="merge"?Store.merged(next,base.texts):next;
    },raw);
    synced=Store.raw;App.refresh();
    if(poorer)App.say('Bản vừa nhận thiếu vài mục mà máy này có. Bản đầy đủ nằm ở <a href="#du-lieu">Dữ liệu</a>, phần bản cũ.');
   }
   // The choice is settled from here. A failed upload is retried without asking again.
   if(explicit)base=row?{hash:theirs,revision:row.revision,texts:PayStudy.texts(next)}:{};
   preview=null;
   const out=synced===raw?hash:await digest(synced);
   if((action==="push"||action==="merge")&&out!==base.hash){
    check();
    writeBase({...base,sent:[...(base.sent||[]),out].slice(-4)});
    version=await put(version||null,JSON.parse(synced));pushedAt=Date.now();
   }
   check();
   if(action!=="same"||next)writeBase({hash:out,revision:version,texts:PayStudy.texts(JSON.parse(synced))});
   message="Đã đồng bộ lúc "+new Date().toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"})+".";paint();
   if(Store.raw!==synced)changed();
  }catch(e){
   const stale=e.message==="conflict";
   if(stale)preview=null;
   message=stale?"Dữ liệu vừa thay đổi. Bấm Đồng bộ ngay để so lại.":e.message==="auth"?"Phiên đăng nhập đã hết. Đăng xuất rồi đăng nhập lại.":
    e.message==="db"?"Supabase từ chối. Kiểm tra bảng payai_progress và quyền RLS.":e.message.includes("4.000")?e.message:"Chưa đồng bộ được. Dữ liệu trên máy vẫn nguyên, PayAI sẽ thử lại.";
   paint();
   if(e.message==="auth"&&!box())App.say('Đồng bộ đang dừng vì phiên đăng nhập đã hết. <a href="#du-lieu">Đăng nhập lại</a>');
  }finally{setBusy(false);}
 }
 function command(key){key==="out"?logout():run(key);}
 // Called when the learner stops typing: a copy that had to wait can now be taken.
 function idle(){if(waiting||timer)schedule(1000);}
 addEventListener("online",()=>schedule(200));
 addEventListener("storage",e=>{if(e.key===configKey&&e.newValue!==e.oldValue){epoch++;account="";preview=null;message="Cấu hình đã đổi ở tab khác. Tải lại trang.";paint();}});
 document.addEventListener("visibilitychange",()=>{
  if(!document.hidden)schedule(500);
  else if(timer){clearTimeout(timer);timer=0;run("leave");}
 });
 setInterval(()=>{if(account&&!document.hidden&&!preview)run();},90000);
 return {start,html,login,command,changed,idle,direction,valid};
})();
