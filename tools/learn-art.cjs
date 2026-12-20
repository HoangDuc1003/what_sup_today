"use strict";
// Offline, deterministic vector illustrations. Run from the repo root with node tools/learn-art.cjs.
const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const base=path.resolve(__dirname,"../payai"),out=path.join(base,"learn/art");
const bundle=["course","learn/notes","learn/practice"].map(f=>fs.readFileSync(path.join(base,f+".js"),"utf8")).join("\n");
const {PayCourse:C,PayNotes:notes,practiceId,practicePicture}=vm.runInNewContext(bundle+"\n;({PayCourse,PayNotes,practiceId,practicePicture})");
const ink="#1b2540",blue="#9cd9ff",mint="#8ee7c7",rose="#ffaebd",yellow="#ffda73",lilac="#ccbcff";
const shape=(d,fill="none",more="")=>`<path d="${d}" fill="${fill}" ${more}/>`;
const box=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const icons={
 web:box(5,10,80,62,blue,8)+box(12,18,66,44,"white")+shape("M31 83H60M39 73L36 82M51 73L55 82M33 31L23 40L33 49M57 31L67 40L57 49M48 29L42 51"),
 db:shape("M10 20Q45 -6 80 20V71C80 90 10 90 10 71Z",blue)+`<ellipse cx="45" cy="19" rx="35" ry="13" fill="#dbf5ff"/>`+shape("M10 37C10 56 80 56 80 37M10 54C10 73 80 73 80 54")+dot(67,40,2,ink)+dot(67,57,2,ink)+dot(67,74,2,ink),
 coin:box(6,22,75,56,mint,10)+shape("M17 21L54 5L61 21Z",yellow)+box(54,38,32,20,"white")+dot(64,48,3,ink)+dot(27,58,20,yellow)+shape("M33 49Q20 45 21 53Q21 58 28 58Q36 59 33 64Q30 69 21 66M27 45V70"),
 lock:shape("M22 42V29C22 -2 68 -2 68 29V43H56V26C56 13 34 13 34 26V44Z",blue)+box(13,35,64,48,yellow,8)+dot(45,54,6,ink)+shape("M45 60V69"),
 file:shape("M15 5H58L77 25V83H15Z","#fffdf5")+shape("M57 6V27H77",blue)+shape("M26 36H64M26 48H53M26 60H59M26 72H42")+box(25,17,20,7,rose,2),
 java:shape("M65 40H74C92 40 84 64 63 61",yellow)+shape("M12 34H68L64 62Q63 76 42 76H35Q15 76 15 60Z",blue)+shape("M7 80Q42 87 77 80M30 24C18 15 39 13 31 4M46 24C35 17 54 12 48 4")+shape("M30 48L24 54L30 60M49 48L55 54L49 60M41 46L37 63"),
 py:box(7,7,76,76,lilac,15)+box(15,15,60,60,"#fffdf8",10)+shape("M30 31L19 44L30 57M60 31L71 44L60 57M51 24L40 64"),
 test:box(12,10,59,70,"white")+box(27,4,28,13,yellow)+shape("M22 29L27 34L35 25M42 30H60M22 44L27 49L35 40M42 45H60M21 60H39")+dot(63,62,15,blue)+shape("M74 74L85 85"),
 ok:dot(44,45,36,mint)+shape("M23 43L39 60L67 29","none",'stroke-width="8"')+shape("M77 4V18M70 11H84"),
 bug:dot(45,45,36,rose)+shape("M31 31L59 59M59 31L31 59","none",'stroke-width="8"'),
 user:shape("M13 81V72C13 39 77 39 77 72V81Z",mint)+dot(45,29,21,"#ffdaac")+shape("M25 28Q19 2 46 5Q70 5 66 28Q52 25 48 15Q42 27 25 28Z",ink)+shape("M38 35Q45 42 52 35M31 81V70M59 81V70"),
 chart:box(9,55,15,24,blue,2)+box(36,39,15,40,yellow,2)+box(63,22,15,57,mint,2)+shape("M4 80H85M9 40L36 20L47 26L76 5M63 4H77V16"),
 clock:dot(45,46,37,lilac)+dot(45,46,29,"#fffef6")+shape("M45 23V46L60 54M45 68V72M19 46H23M67 46H71")+dot(45,46,3,ink)
};
const esc=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
function text(x,y,s,size=24){
 return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${size}" fill="${ink}" font-weight="700">${esc(s)}</text>`;
}
function labels(x,y,s,w){
 const rows=[""];
 for(const word of s.split(" ")){
   if(rows.at(-1)&&rows.at(-1).length+word.length>Math.floor(w/14))rows.push("");
   rows[rows.length-1]=(rows.at(-1)+" "+word).trim();
 }
 return rows.map((l,i)=>text(x,y+i*27,l,Math.min(25,Math.floor(w/(l.length*.68))))).join("");
}
function draw(spec,title){
 const bars=spec.startsWith("#"),items=spec.replace(/^#/,"").split(">"),w=840/items.length;
 const max=bars?Math.max(...items.map(it=>+it.split("=")[1])):0;
 const body=items.map((it,i)=>{
   const x=(i+.5)*w,color=[blue,yellow,mint,lilac][i];
   if(bars){
     const [label,value]=it.split("="),h=Math.round(106*Number(value)/max);
     return `<g stroke="${ink}" stroke-width="3">${box(x-55,156-h,110,h,color,5)}</g>`+text(x,145-h,value,26)+labels(x,193,label,w-12);
   }
   const [key,...words]=it.split(" ");
   if(!icons[key])throw Error(key);
   const arrow=i===items.length-1?"":`<g transform="translate(${x+w/2} 86)" stroke="${ink}" stroke-linecap="round" stroke-width="4">${shape("M-36 2Q-9 -8 33 0M21 -12L34 0L20 11")}</g>`;
   return `<g transform="translate(${x} 85)"><path fill="${color}" opacity=".36" d="M-71 -7Q-66 -64 -6 -68Q64 -73 71 -20T36 59Q-11 81 -53 51T-71 -7Z"/><g transform="translate(-49 -50) scale(1.1)" stroke="${ink}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${icons[key]}</g></g>`+labels(x,186,words.join(" "),w-10)+arrow;
 }).join("");
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 234" width="840" height="234" role="img" aria-labelledby="title desc">
<title id="title">${esc(title)}</title><desc id="desc">${esc(spec)}</desc>
<path d="M16 17L24 23M31 7L34 17M812 23L820 15M808 7L805 16" stroke="#e5aa29" stroke-width="5" stroke-linecap="round"/>
${body}</svg>\n`;
}
function build(dir=out){
 const files=new Map();
 for(const t of C.tasks)files.set(t.id,draw(notes[t.id].pic,t.name));
 for(const d of C.schedule.calendar.flatMap(w=>w.days))for(const e of d.extras){
   files.set(practiceId(e),draw(practicePicture(e),e.label));
 }
 if(files.size!==162)throw Error("Missing study sheets");
 fs.mkdirSync(dir,{recursive:true});
 for(const [name,svg] of files)fs.writeFileSync(path.join(dir,name+".svg"),svg);
 return files;
}
if(require.main===module)console.log(build().size+" SVG");
module.exports={build};
