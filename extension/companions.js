"use strict";
// Separate from the legacy atlas. A companion owns one EXP account across forms.
const Companion=(()=>{
 const id=10001,names=["Đốm","Lam Tinh","Tử Tinh"];
 const variants=[
  "Tích lũy dấu ấn khi học cùng nhau. Bạn có thể đổi dạng đã mở bất cứ lúc nào.",
  "Lá chắn · Đỡ lần mất HP đầu tiên trong mỗi trận ôn tập.",
  "Soi sáng · Loại hai phương án sai ở một câu hỏi trong mỗi trận ôn tập."
 ];
 const palettes=[
  ["#291e42","#ca423c","#ff8038","#ffd252","#fff7bb"],
  ["#162447","#2856a8","#259dc8","#55f1dc","#e7fffc"],
  ["#28193e","#6d3caa","#ac65ef","#ff9fe5","#fff2cf"]
 ];
 // Original pixel grids. The floating satellites and crown change the outline.
 const bodies=[
  [
   ".......x......","......x3x.....","......x32x....","....xx432x....",
   "...x34432xx...","..x34433322x..",".x3433333221x.",".x3333332221x.",
   "x433333332211x","x333333322211x","x332222222111x",".x2222221111x.",
   ".x1222222111x.","..xx111111xx..","....xxxxxx...."
  ],[
   "......xx......",".....x43x.....","....x4443x....","...x434432x...",
   "..x43333322x..",".x4322222221x.",".x3223333221x.","x332333332211x",
   "x323333333211x","x322333332211x","x122222222111x",".x1223443211x.",
   "..x12233211x..","...xx1221xx...",".....xxxx....."
  ],[
   "..x........x..","..xx......xx..","..x3x.xx.x3x..","..x43x44x32x..",
   ".x3433333322x.",".x3322222221x.","x432333332221x","x323333333221x",
   "x333333333221x","x333333332211x",".x2222222221x.",".x1133332111x.",
   "..xx123321xx..","....x1331x....",".....xxxx....."
  ]
 ];
 const flanks=[[],["..xxx.",".x443x","x4332x","x3321x","x3221x",".x21x.","..xx.."],["x.....","xx....","x3xx..","x433xx",".x332x","..x21x","...xx."]];
 const frames=new Map(),skins=new Map();
 const storageKey=slot=>"payai-companion-art-"+slot;
 function sprite(n,back=false,mini=false,step=0,dir=0){
  if(n>=Forge.id)return ForgeArt.frame(n-Forge.id,back,mini,step,dir);
  const i=n-id,key=[i,back,mini,step].join("-");
  if(frames.has(key))return frames.get(key);
  const c=document.createElement("canvas"),size=mini?32:64;
  c.width=c.height=size;
  const g=c.getContext("2d");g.imageSmoothingEnabled=false;
  const custom=skins.get(i+"-"+(mini?"mini":back?"back":"front"))||skins.get(i+"-front");
  if(custom){
   const scale=(size-4)/Math.max(custom.width,custom.height);
   const w=Math.round(custom.width*scale),h=Math.round(custom.height*scale);
   g.drawImage(custom,Math.floor((size-w)/2),size-h-2-step,w,h);
  }else{
   if(!mini)g.scale(2,2);
   g.translate(0,mini?9-step:5);
   const colors=palettes[i];
   const pixel=(x,y,k)=>{g.fillStyle=colors[k];g.fillRect(x,y,1,1);};
   function grid(rows,x,y,mirror=false){
    rows.forEach((line,dy)=>[...line].forEach((dot,dx)=>{
     if(dot!==".")pixel(x+(mirror?line.length-1-dx:dx),y+dy,dot==="x"?0:+dot);
    }));
   }
   grid(bodies[i],9,4);
   grid(flanks[i],3,9+step);grid(flanks[i],23,9+step,true);
   if(back)grid(["..4..",".434.","43234",".434.","..4.."],13,10);
   else grid(["x....x","x....x","..xx.."],13,12);
   if(i===2)grid(["..x..",".x4x.","x434x",".x3x.","..x.."],13,-1);
   for(const [x,y] of [[6,6],[24,3],[23,18]])grid([".3.","343",".3."],x,y-step);
  }
  frames.set(key,c);return c;
 }
 function restore(raw){
  const filter=(rows,map)=>Array.isArray(rows)?[...new Set(rows.filter(k=>map.has(k)))]:[];
  const built=filter(raw?.built,PayStudy.tasks),read=filter(raw?.read,PayLibrary.nodes);
  const form=raw?.form===1&&built.length?1:raw?.form===2&&read.length>=2?2:0;
  return {form,built,read};
 }
 function record(key){
  Forge.record(key);
  if(S.lead!==id)return;
  const built=PayStudy.tasks.has(key),marks=built?S.buddy.built:S.buddy.read;
  if(marks.includes(key))return;
  marks.push(key);
  if(marks.length===(built?1:2))sound("power-up");
 }
 function badge(){
  if(S.lead===Forge.id)return Forge.badge();
  if(S.lead!==id)return "";
  const b=S.buddy;
  return button(`${icon("mini"+evolved())}<span>${names[b.form]} · ${b.built.length} dự án · ${b.read.length} bài đọc<small>${b.form?variants[b.form]:b.built.length||b.read.length>=2?"Có dạng tiến hóa mới ›":"Hoàn thành một nhiệm vụ hoặc xem hai bài để tiến hóa."}</small></span>`,"companion","list buddy");
 }
 function panelFor(){
  const b=S.buddy;
  panel("Bạn đồng hành · Đốm",`${button("Charcadet · Lò giáp","forge","list")}<p>Chọn Đốm đi cùng rồi tích lũy dấu ấn ở bất kỳ vùng nào. Mỗi bài chỉ tính một lần. Đổi dạng giữ nguyên EXP.</p>
   <div class="forms">${names.map((name,i)=>{
    const locked=i===1&&!b.built.length||i===2&&b.read.length<2;
    const active=S.lead===id&&b.form===i;
    const goal=i===1?"Hoàn thành dự án · "+Math.min(1,b.built.length)+"/1":i===2?"Xem bài thư viện · "+Math.min(2,b.read.length)+"/2":"Dạng gốc";
    return button(`${icon("mon"+(id+i))}<span><b>${name} · ${active?"Đang đi cùng":locked?goal:"Chọn"}</b><small>${variants[i]}</small></span>`,"evolve:"+i,"list buddy "+(active?"selected":""),locked);
   }).join("")}</div>
   <div class="menu">${button("Về đội hình","team")}${button("Thử đấu luyện","fight")}${button("Mở nhiệm vụ","current")}${button("Thư viện","library")}</div>
   <details><summary>Dùng ảnh PNG riêng</summary>
   <p>Chọn từng ảnh tĩnh bạn có quyền sử dụng. Ưu tiên nền trong suốt. Ảnh trước cũng dùng cho các ô còn trống. Ảnh lưu riêng trong trình duyệt, không gửi lên mạng hoặc kèm theo JSON.</p>
   <label>Dạng<select id="appearance">${names.map((n,i)=>`<option value="${i}">${n}</option>`).join("")}</select></label>
   <label>Góc nhìn<select id="pose"><option value="front">Mặt trước</option><option value="back">Mặt sau</option><option value="mini">Đi trên bản đồ</option></select></label>
   <label>PNG tối đa 128 KB, 512 × 512 px<input type="file" accept="image/png" id="buddyFile"></label>
   <p id="artStatus" role="status"></p>${button("Dùng lại ảnh gốc cho ô này","reset-skin")}</details>`,"buddyPanel");
  $("appearance").value=b.form;
  $("buddyFile").onchange=async e=>{
   const file=e.target.files[0],key=slot(),status=$("artStatus");
   if(!file)return;
   try{
    if(file.size>131072)throw Error();
    const bytes=new Uint8Array(await file.arrayBuffer());
    if(![137,80,78,71,13,10,26,10].every((x,j)=>bytes[j]===x))throw Error();
    const view=new DataView(bytes.buffer);
    if(view.getUint32(16)>512||view.getUint32(20)>512)throw Error();
    const data=await new Promise((resolve,reject)=>{
     const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;
     reader.readAsDataURL(new Blob([bytes],{type:"image/png"}));
    });
    await setSkin(key,data,true);
    status.textContent="Đã lưu trên máy.";refresh();
   }catch{status.textContent="Không lưu được. Kiểm tra ảnh PNG, kích thước và dung lượng lưu trữ.";}
  };
 }
 const slot=()=>$("appearance").value+"-"+$("pose").value;
 async function setSkin(key,data,save){
  if(!data?.startsWith("data:image/png;base64,")||data.length>180000)throw Error();
  const img=new Image();img.src=data;await img.decode();
  if(save)localStorage.setItem(storageKey(key),data);
  skins.set(key,img);frames.clear();
 }
 function refresh(){
  if(modal.open)paintImages(modal);
  if(withArt)paintImages($("hud"));else paintImages($("desk"));
 }
 async function loadArt(){
  const requests=[ForgeArt.load()];
  for(const i of [0,1,2])for(const pose of ["front","back","mini"]){
   const key=i+"-"+pose;
   try{
    const data=localStorage.getItem(storageKey(key));
    if(data)requests.push(setSkin(key,data,false));
   }catch{/* Local images are optional. */}
  }
  await Promise.allSettled(requests);
 }
 function command(key,n){
  if(key==="companion")panelFor();
  else if(key==="reset-skin"){
   const k=slot();
   try{localStorage.removeItem(storageKey(k));skins.delete(k);frames.clear();refresh();$("artStatus").textContent="Đã gỡ ảnh riêng.";}
   catch{$("artStatus").textContent="Không gỡ được ảnh.";}
  }else if(key==="evolve"){
   const state=restore({...S.buddy,form:n});
   if(state.form!==n)return true;
   S.buddy=state;
   actions("lead","",id);panelFor();
  }else if(key==="illuminate"){
   if(!fight?.light||!fight.question)return true;
   fight.light=false;
   const wrong=fight.options.map((v,i)=>v===fight.question.answer?-1:i).filter(i=>i>=0);
   const choices=modal.querySelectorAll(".answers button");
   for(const j of shuffle(wrong).slice(0,2))choices[j].disabled=true;
   modal.querySelector('[data-action="illuminate"]').disabled=true;
  }else return false;
  return true;
 }
 return {id,names,sprite,restore,record,badge,loadArt,command,refresh};
})();
