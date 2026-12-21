"use strict";
// The private build embeds only the user's locally installed files. The web
// client accepts the same artwork by digest, independently of save files.
const ForgeArt=(()=>{
 const hashes=[
  "9268e444e45e08ab27945c26a6feb7ee3a9ace9b448e17fbeb86068883069db0",
  "1d41e0d94b126f2b12b86c3962df25f668a439d0b702a9e2fb80cdb1942bc802",
  "a76dc521256061541081a01e05cc0bcafccdce7d576a848620e3d1990ede7ab8"
 ];
 const links=["Charcadet-Overworld-Sprite-943833845","Armarouge-overworld-sprite-928720496","Ceruledge-overworld-sprite-928795899"];
 const sheets=new Map(),cache=new Map();
 const key=i=>"payai-local-forge-"+i;
 async function add(i,data){
  if(data!=="town/walk"+i+".png"&&(!data?.startsWith("data:image/png;base64,")||data.length>500000))throw Error();
  const im=new Image();im.src=data;await im.decode();
  if(i<3&&(im.width!==256||im.height!==256))throw Error();
  sheets.set(i,im);cache.clear();
 }
 async function load(){
  await Promise.allSettled(Forge.names.map(async(_,i)=>{
   if(i<3)return add(i,"town/walk"+i+".png");
   const data=typeof ForgePack!=="undefined"&&ForgePack[i]||localStorage.getItem(key(i));
   if(data)await add(i,data);
  }));
 }
 function frame(i,back=false,mini=false,phase=0,dir=0){
  const row=back?3:[0,3,1,2][dir],col=phase%4,k=[i,row,col,mini].join("/");
  if(cache.has(k))return cache.get(k);
  const im=sheets.get(i),size=mini?32:64,c=getCanvas(size,size),g=c.getContext("2d");
  if(im&&i<3){
   g.imageSmoothingEnabled=false;
   g.drawImage(im,col*64,row*64,64,64,0,0,size,size);
  }else{
   // Two fan forms have portraits only. No synthetic walking frames.
   g.scale(size/64,size/64);
   g.beginPath();g.arc(32,35,24,0,Math.PI*2);
   g.fillStyle=["#a62e24","#925200","#393370","#146347","#a72b67"][i];g.fill();
   g.strokeStyle="#ffe49a";g.lineWidth=3;g.stroke();g.clip();
   if(im)g.drawImage(im,...(i===3?[394,235,150,150]:[153,132,194,194]),8,11,48,48);
   else{
    g.fillStyle="white";g.textAlign="center";g.font="bold 23px sans-serif";
    g.fillText(["Ch","Ar","Ce","Ca","CH"][i],32,43);
   }
  }
  cache.set(k,c);return c;
 }
 function settings(){
  return `<details><summary>Ảnh trên máy · ${sheets.size}/5</summary><p>Sprite đi bộ © DarkusShadow · Được dùng miễn phí kèm ghi nguồn. ${links.map((path,i)=>`<a target="_blank" rel="noopener noreferrer" href="https://www.deviantart.com/darkusshadow/art/${path}">${Forge.names[i]}</a>`).join(" · ")}.</p>
   <p>Ba tấm PNG 256 × 256 dùng cho bốn hướng. Hai dạng fan dùng huy hiệu chân dung từ ảnh riêng. Khi thiếu ảnh, huy hiệu hiện chữ viết tắt.</p>
   <label>Nạp ảnh gốc trên máy<input id="forgeFiles" type="file" accept="image/png" multiple></label><p role="status" id="forgeStatus"></p>
   <button type="button" id="forgetForge">Gỡ ảnh đã nhập trong trình duyệt</button></details>`;
 }
 function bind(){
  $("forgetForge").onclick=()=>{
   for(const i of [3,4]){localStorage.removeItem(key(i));if(typeof ForgePack==="undefined"||!ForgePack[i])sheets.delete(i);}
   cache.clear();Forge.show();Companion.refresh();
  };
  $("forgeFiles").onchange=async e=>{
   const status=$("forgeStatus"),files=Array.from(e.target.files);
   let count=0;
   for(const file of files.slice(0,5))try{
    if(file.size>360000)continue;
    const hash=await crypto.subtle.digest("SHA-256",await file.arrayBuffer());
    let i=hashes.indexOf(Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join(""));
    if(i<0&&/^forge[34]\.local\.png$/.test(file.name)){
     const view=new DataView(await file.arrayBuffer());
     i=Number(file.name[5]);
     const [w,h]=i===3?[576,519]:[554,554];
     if(view.getUint32(0)!==0x89504e47||view.getUint32(16)!==w||view.getUint32(20)!==h)continue;
    }
    if(i<0)continue;
    const data=await new Promise((resolve,reject)=>{
     const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);
    });
    await add(i,data);localStorage.setItem(key(i),data);count++;
   }catch{/* Show a partial import in the status below. */}
   status.textContent=`Đã lưu ${count}/${files.length} ảnh.${count<files.length?" Kiểm tra đúng tệp PNG gốc và dung lượng máy.":""}`;
   status.closest("details").querySelector("summary").textContent="Ảnh trên máy · "+sheets.size+"/5";
   Companion.refresh();
  };
 }
 return {frame,load,settings,bind,hashes,has:i=>sheets.has(i)};
})();
if(typeof module!=="undefined")module.exports=ForgeArt.hashes;
