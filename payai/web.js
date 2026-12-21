"use strict";
// Only the website loads this adapter. The extension supplies its own media.js.
const PayMedia={};
const PayWeb=(()=>{
 const cacheName="payai-local-map-v1";
 const key=new URL("./local-map.json",location.href).href;
 async function verified(pack){
  if(!pack||typeof pack!=="object"||Array.isArray(pack))throw Error();
  const lists=await Promise.all(["pictures.json","../extension/assets.json"].map(async path=>{
   const response=await fetch(path,{mode:"same-origin",credentials:"omit"});
   if(!response.ok)throw Error();
   return response.json();
  }));
  const expected=lists.flat(),clean={};
  if(expected.length!==Object.keys(pack).length)throw Error();
  for(const [id,,hash] of expected){
   const url=pack[id],prefix="data:image/png;base64,";
   if(typeof url!=="string"||!url.startsWith(prefix))throw Error();
   const bytes=Uint8Array.from(atob(url.slice(prefix.length)),ch=>ch.charCodeAt(0));
   const digest=new Uint8Array(await crypto.subtle.digest("SHA-256",bytes));
   if(Array.from(digest,n=>n.toString(16).padStart(2,"0")).join("")!==hash)throw Error();
   clean[id]=url;
  }
  return clean;
 }
 async function loadMap(){
  try{
   const response=await caches.match(key,{cacheName});
   if(!response)return false;
   Object.assign(PayMedia,await verified(await response.json()));
   return true;
  }catch{return false;}
 }
 function mapPanel(){
  panel("Bản đồ trên máy",`<p>Chọn tệp <b>media.js</b> trong thư mục <b>extension-dist</b> của PayAI. Trình duyệt kiểm tra 25 ảnh rồi lưu riêng trên máy. Tệp không được gửi lên mạng.</p>
   <label class="map-file">Bộ ảnh của tiện ích<input type="file" accept=".js" id="mapFile"></label>
   <p role="status" id="mapStatus"></p>
   <div class="menu">${withArt?button("Gỡ bản đồ trên web","web-forget"):""}${button("Quay lại","close")}</div>`);
  const field=$("mapFile"),status=$("mapStatus");
  field.onchange=async()=>{
   const file=field.files[0];
   if(!file)return;
   field.disabled=true;status.textContent="Đang kiểm tra bộ ảnh…";
   try{
    if(!window.caches||!crypto.subtle)throw Error("storage");
    if(file.size>10*1024*1024)throw Error();
    const source=(await file.text()).trim(),prefix="const PayMedia=";
    // Never execute the selected file. Accept only the JSON payload of our build.
    if(!source.startsWith(prefix)||!source.endsWith(";"))throw Error();
    const clean=await verified(JSON.parse(source.slice(prefix.length,-1)));
    if(!field.isConnected||!modal.open)return;
    try{await (await caches.open(cacheName)).put(key,new Response(JSON.stringify(clean)));}
    catch{throw Error("storage");}
    location.reload();
   }catch(error){
    status.textContent=error.message==="storage"?"Cần HTTPS hoặc localhost và quyền lưu dữ liệu trên máy.":"Tệp không khớp bộ 25 ảnh. Hãy chọn đúng media.js của bản có bản đồ và kiểm tra kết nối.";
    field.value="";field.disabled=false;
   }
  };
 }
 async function forget(){
  try{await caches.delete(cacheName);location.reload();}
  catch{$("mapStatus").textContent="Trình duyệt chưa cho phép gỡ bản đồ.";}
 }
 function restoreProgress(){
  // First visit only. A later explicit import must take precedence over the old planner.
  if(revision||storageBlocked)return;
  let data;
  try{data=JSON.parse(localStorage.getItem("hoang-backend-tracker-v2"));}catch{return;}
  if(!data?.done)return;
  mergeLearning(S,data,true);
  advanceProgress();
 }
 function links(){
  return `<nav class="web-links" aria-label="PayAI trên web">
   ${button(withArt?"Quản lý bản đồ":"Bật bản đồ","web-map","go")}
   <a href="../index.html#payai">Lịch cũ</a><a href="../index.html#nvidia">NVIDIA</a>
   <a href="../docs/payai-review.html">Báo cáo</a></nav>`;
 }
 return {loadMap,mapPanel,forget,restoreProgress,links};
})();
