
function control(action){
 const [key,value]=action.split(":"),n=Number(value);
 const isSettings=modal.classList.contains("settings")&&modal.open;
 if(PayCloud.command(key)||portalCommand(key,value)||studyCommand(key,value)||PayTree.command(key,value)||Companion.command(key,n))return;
 switch(key){
 case "close":closePanel();return;
 case "prev":changeRegion(S.area-1);return;
 case "next":changeRegion(S.area+1);return;
 case "region":changeRegion(n);if(!withArt)PayTree.open("r"+S.area);return;
 case "zoom":setZoom(zoom?0:1);closePanel();return;
 case "full":
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>notify("Trình duyệt này dùng phím F11 để mở toàn màn hình."));
  else notify("Dùng chế độ toàn màn hình của trình duyệt.");
  return;
 case "toggle":closePanel();$("stage").classList.toggle("bare");$("show").hidden=!$("stage").classList.contains("bare");return;
 case "names":S.labels=!S.labels;saveState();setTags();if(isSettings)settings();return;
 case "audio":S.sound=!S.sound;saveState();sound("menu-1");updateTools();if(isSettings)settings();return;
 case "calm":S.calm=!S.calm;saveState();document.body.classList.toggle("calm",S.calm);settings();return;
 case "atlas":atlas();return;
 case "settings":settings();return;
 case "interact":interact();return;
 case "door":goDoor(n);return;
 case "grass":toGrass();return;
 default:actions(key,value,n);
 }
}
async function startGame(){
 if(typeof PayWeb!=="undefined")withArt=await PayWeb.loadMap();
 await Promise.all([Companion.loadArt(),withArt?load():null]);
 restoreState();
 if(typeof PayWeb!=="undefined")PayWeb.restoreProgress();
 defineHouses();document.body.classList.toggle("calm",S.calm);
 await document.fonts.ready;zoom=0;
 const saved=readPlace();
 if(withArt&&(S.intro||location.hash==="#sanh")){
  S.area=saved.area;enterLobby();
 }else{
  changeRegion(saved.area);if(withArt&&checkFloor(S.area,saved.x,saved.y)){x=saved.x;y=saved.y;trail=prev=[x,y];syncPos();savePlace();}
 }
 gameReady=true;PayCloud.start();
 $("loading").hidden=true;
 if(withArt&&!inLobby&&!S.intro){S.intro=true;saveState();homeRoom();}
 if(withArt)requestAnimationFrame(draw);
 canvas.addEventListener("click",canvasClick);
 canvas.addEventListener("wheel",e=>{e.preventDefault();if(Math.abs(e.deltaY)>4)setZoom(e.deltaY>0?0:1);},{passive:false});
 addEventListener("resize",resize);
 addEventListener("blur",release);
}
function run(){
 initPortal();
 PayHandbook.bind($("desk"),schedulePanel);
 addEventListener("click",e=>{
  const b=e.target.closest("[data-action]");if(b&&!b.disabled)editState(()=>{if(b.isConnected)control(b.dataset.action);});
 });
 modal.addEventListener("click",e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel();}});
 const walkKey={w:"u",a:"l",s:"d",d:"r",arrowup:"u",arrowdown:"d",arrowleft:"l",arrowright:"r"};
 function begin(k){held=k;dest=null;road=[];if(!walking)manual(k,performance.now());}
 document.addEventListener("keydown",e=>{
  if(e.isComposing||e.altKey||e.metaKey||e.ctrlKey||e.target.matches("input,textarea,select"))return;
  if(!modal.open&&e.key==="/"){e.preventDefault();searchPanel();return;}
  if(!gameReady)return;
  const k=e.key.toLowerCase();
  if(modal.open){
   if(k==="b"&&modal.classList.contains("atlas")){e.preventDefault();closePanel();}
   else if(k==="x"){e.preventDefault();closePanel();}
   else if(/^[1-6]$/.test(k)&&modal.classList.contains("atlas")){e.preventDefault();control("region:"+(k-1));}
   else if(/^[1-4]$/.test(k)&&modal.querySelector(".answers")&&!e.repeat)modal.querySelectorAll(".answers button")[+k-1]?.click();
   else if(k==="z"&&!e.repeat&&!modal.matches(".study,.branch")){e.preventDefault();(modal.querySelector(".primary:enabled")||modal.querySelector(".inside button:enabled"))?.click();}
   return;
  }
  if(k==="shift"||k==="x"){fast=true;return;}
  if(withArt&&walkKey[k]){e.preventDefault();if(!e.repeat)begin(walkKey[k]);return;}
  if(e.repeat)return;
  const cmd={l:"library",g:"lobby",e:"interact",z:"interact",b:"atlas",f:"full",h:"toggle",m:"settings",q:"quests",i:"bag",r:"rewards","[":"prev","]":"next"}[k];
  if(cmd&& (withArt||!["interact","toggle"].includes(cmd))){e.preventDefault();control(cmd);}
  else if(/^[1-6]$/.test(k)){e.preventDefault();control("region:"+(k-1));}
  else if(["+","=","-"].includes(k)){e.preventDefault();setZoom(k==="-"?0:1);}
  else if(k==="escape"){if($("stage").classList.contains("bare"))control("toggle");else stopWalk();}
 });
 document.addEventListener("keyup",e=>{const k=e.key.toLowerCase();if(k==="shift"||k==="x")fast=false;if(held===walkKey[k])held="";});
 $("pad").addEventListener("pointerdown",e=>{const btn=e.target.closest("[data-walk]");if(btn){e.preventDefault();btn.setPointerCapture(e.pointerId);begin(btn.dataset.walk);}});
 for(const event of ["pointerup","pointercancel","lostpointercapture"])document.addEventListener(event,e=>{if(e.target.closest("[data-walk]"))release();});
 editState(startGame).catch(error=>{
   console.error(error);
   $("loading").textContent="Không mở được bản đồ. "+error.message;
 });
}
run();
