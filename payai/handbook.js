"use strict";
// The two clients share this reader. Keep the large example library off the new-tab startup path.
const PayHandbook=(()=>{
 const dialog=document.querySelector("#payDialog,dialog#window");
 if(!dialog)return;
 const base=new URL("learn/",document.currentScript.src).href;
 const scripts=new Map();
 function load(name){
   if(name==="notes"&&typeof PayNotes!=="undefined")return;
   if(!scripts.has(name))scripts.set(name,new Promise((resolve,reject)=>{
     const script=document.createElement("script");
     script.src=base+name+".js";
     script.onload=resolve;
     script.onerror=()=>{scripts.delete(name);script.remove();reject(new Error(name));};
     document.head.append(script);
   }));
   return scripts.get(name);
 }
 const scroller=()=>dialog.querySelector(".inside,.dcontent");
 function closeReader(focus=true){
   const task=dialog.querySelector(".study-task");
   if(!task)return;
   const link=task.querySelector('a[aria-expanded="true"]');
   const top=scroller().scrollTop;
   dialog.replaceChildren(...task.childNodes);
   scroller().scrollTop=top;
   link?.setAttribute("aria-expanded","false");
   if(link?.matches(".learn-preview"))link.querySelector("strong").textContent="Mở bài học ›";
   if(focus)link?.focus({preventScroll:true});
 }
 async function openReader(link){
   if(link.getAttribute("aria-expanded")==="true"){closeReader();return;}
   closeReader(false);
   const top=scroller().scrollTop;
   const task=document.createElement("div"),side=document.createElement("section");
   task.className="study-task";
   task.append(...dialog.childNodes);
   side.className="study-side";
   side.setAttribute("aria-labelledby","study-title");
   side.innerHTML=`<div class="study-cap"><h2 id="study-title">Sổ tay thực hành</h2>
     <button type="button" aria-label="Đóng sổ tay" title="Đóng sổ tay (Esc)">×</button></div>
     <div class="study-reader"><p role="status">Đang mở bài học…</p></div>`;
   dialog.append(task,side);
   link.setAttribute("aria-expanded","true");
   if(link.matches(".learn-preview"))link.querySelector("strong").textContent="‹ Đóng sổ tay";
   scroller().scrollTop=top;
   const close=side.querySelector("button"),host=side.querySelector(".study-reader");
   close.onclick=()=>closeReader();
   close.focus({preventScroll:true});
   try{
     await Promise.all(["notes","practice","lab","book"].map(load));
     if(!side.isConnected)return;
     const root=host.attachShadow({mode:"open"});
     root.innerHTML=`<link rel="stylesheet" href="${base}book.css">
       <nav aria-label="Chọn bài trong sổ tay">
         <select id="pick" aria-label="Chọn buổi học"></select>
         <a id="prev" aria-label="Bài trước">←</a><a id="next" aria-label="Bài sau">→</a>
         <button type="button" id="returnTask">Về bài đang làm</button>
       </nav><main id="page" tabindex="0" aria-label="Nội dung bài học"></main>`;
     mountPayBook(root,base,link.hash.slice(1));
   }catch(error){
     console.error(error);
     host.replaceWith(Object.assign(document.createElement("p"),{textContent:"Chưa tải được sổ tay. Đóng bảng này và mở lại bài học."}));
   }
 }
 // The web planner and the map-free Chrome desk also have lesson links outside the dialog.
 function bind(container,showCalendar){
   container.addEventListener("click",event=>{
     const link=event.target.closest("a.learn-preview,a.learn-extra,.pay-light a");
     if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
     let source=link;
     if(showCalendar){
       showCalendar();
       source=Array.from(dialog.querySelectorAll(".pay-light a,a.learn-extra")).find(a=>a.hash===link.hash);
       if(!source)return;
       const week=source.closest("details.week");
       if(week)week.open=true;
       source.scrollIntoView({block:"nearest"});
     }
     event.preventDefault();
     openReader(source);
   });
 }
 bind(dialog);
 dialog.addEventListener("keydown",event=>{
   if(!dialog.querySelector(".study-side"))return;
   // Don't send shortcuts or keystrokes in the lesson picker to the game.
   if(event.target.closest(".study-side")){
     event.stopPropagation();
     if(event.key==="x"&&event.composedPath()[0].tagName!=="SELECT")closeReader();
   }
 });
 dialog.addEventListener("cancel",event=>{
   if(dialog.querySelector(".study-side")){event.preventDefault();closeReader();}
 });
 dialog.addEventListener("close",()=>{if(!dialog.open)closeReader(false);});
 return {bind};
})();
