const PayWorld=(()=>{
"use strict";

const width=108,height=76;

// Coordinates belong to PayAI's own walkable grid. The last value offsets
// a building whose visible front door is not at the center of its sheet.
const houses=[
 [502,235,80,70,27,32,0],[296,126,112,124,53,22,0],[560,135,112,78,83,16,0],
 [421,238,64,62,89,42,0],[435,130,96,79,66,59,-8],[136,338,176,120,46,54,0],
 [208,22,80,72,16,58,16],[528,342,112,72,27,53,0]
];
const wards=["Thung lũng Java","Bến Ngân Hà","Đồi Trí Tuệ","Cảng ONNX","Rừng Thông","Học viện Ánh Sao","Làng Bình Minh","Làng Bình Minh"];
const names=[...PayCourse.sites.map(s=>s.name),"Nhà của Hoàng","Phòng giáo sư"];
const rivers=[36,72];
const water=(x,y)=>rivers.some(j=>x>=j&&x<=j+2);
const bridge=y=>[27,28,49,50,61,62].includes(y);
const lines=[[23,33,27,33],[23,33,23,54],[7,61,99,61],[12,49,95,49],[12,27,98,27],[16,59,16,61],[27,33,27,61],[53,23,53,49],[83,17,83,27],[89,27,89,61],[66,27,66,61],[46,55,46,61],[16,27,16,49],[30,40,35,40],[30,40,30,49],[60,36,71,36],[75,36,89,36],[27,27,27,32],[43,40,53,40],[16,61,27,61],[24,54,27,54],[27,33,32,33],[47,23,59,23],[78,17,88,17],[86,43,94,43],[61,60,69,60],[43,55,50,55]];
const harborWater=(x,y)=>x>=76&&x<=86&&y>=39&&y<=46&&!(x>=85&&y<=40)&&!(x<=77&&y>=45)&&!(x>=86&&y===46);
const pier=(x,y)=>harborWater(x,y)&&((y===42||y===43)&&x>=81||x===81&&y===44);
const stony=(x,y)=>x>=44&&x<=61&&y<=29||x>=77&&x<=90&&y<=22||x>=40&&x<=52&&y>=49&&y<=61;
const plaza=(x,y)=>x>=61&&x<=69&&y>=58&&y<=62;
const sand=(x,y)=>x>=75&&x<=88&&y>=38&&y<=47;
function road(x,y){
 if(water(x,y))return bridge(y);
 if(harborWater(x,y))return pier(x,y);
 return lines.some(([a,b,c,d])=>x>=a&&x<=c+1&&y>=b&&y<=d+1);
}
const patches=[[19,56,4,3],[22,44,4,4],[30,35,4,4],[12,35,4,4],[23,24,5,3],[44,19,5,3],[56,29,5,4],[49,36,4,4],[76,21,4,4],[88,13,5,4],[91,37,4,4],[80,47,6,2],[92,52,4,4],[61,55,4,5],[54,57,5,4],[41,57,3,3],[20,64,5,3],[57,42,6,4],[69,32,3,4],[13,51,3,3]];
const grass=(x,y)=>!road(x,y)&&!water(x,y)&&!harborWater(x,y)&&patches.some(([a,b,w,h])=>x>=a&&y>=b&&x<a+w&&y<b+h);
const people=[[19,60,217,"Chào Hoàng! Đi sang phải đến đường rẽ, rồi đi lên. Giáo sư An đang đợi ở căn nhà mái tím."],[24,48,117,"Đi lên theo đường đất để tới Xưởng Java. Gặp cỏ cao thì chuẩn bị câu trả lời nhé."],[34,26,242,"Bên kia sông là Ngân hàng. Muốn kiểm tra lệnh trùng, hãy giả sử người gửi bị mất mạng."],[54,25,192,"Hãy nghĩ đến người vừa bị trừ tiền hai lần. Bạn sẽ cần mã yêu cầu để tra soát."],[84,21,117,"Ở Phòng AI bạn có thể tự huấn luyện mô hình ngay trên máy."],[87,48,542,"Đường về làng nằm ở phía tây, qua hai cây cầu."],[48,60,92,"Minh đang chờ các bạn hoàn thành đủ sáu huy hiệu."],[83,42,367,"Đào tạo trên Python và chạy trên Java… Con thuyền ấy cần chở được cả mô hình lẫn cách xử lý đầu vào."],[62,60,267,"Đừng chỉ đo thời gian trung bình. Có người chờ lâu hơn hẳn phần còn lại."],[30,54,242,"Từ chỗ giáo sư, vòng qua mé trái căn nhà rồi đi thẳng lên. Cứ gặp dấu chấm than thì bấm E."]];
const pickups=[[24,57],[31,39],[58,25],[81,23],[85,47],[62,52],[49,58]];
const signposts=[[24,32],[51,25],[82,19],[91,42],[69,58],[42,55],[14,59],[29,54]].map(([a,b],i)=>[a,b,names[i]+(i<6?" · "+PayCourse.sites[i].title:i===6?" · Phòng của Hoàng ở tầng trên":" · Chọn bạn đồng hành và nhận nhiệm vụ")]);
signposts.push([25,60,"↑ Phòng giáo sư · ← Nhà của Hoàng · → Học viện Ánh Sao"],
 [29,48,"↑ Xưởng Java · → Qua cầu đến Học viện · ↓ Làng Bình Minh"],
 [31,26,"→ Ngân hàng · ↓ Xưởng Java"],[58,26,"→ Đồi Trí Tuệ · ↓ Rừng Thông"],
 [87,26,"↑ Phòng AI · ↓ Cảng ONNX"],[91,48,"← Trạm hiệu năng · ↑ Cảng ONNX"],
 [56,60,"← Học viện và Làng Bình Minh · → Trạm hiệu năng"]);
const blocked=new Set();
const rows=[
 // x, y, length and sprite name. These objects sit beside walkable lanes.
 [12,60,3,"fence"],[20,60,5,"fence"],[20,54,2,"hedge"],[29,56,3,"fence"],[13,63,6,"hedge"],[29,60,4,"hedge"],
 [21,32,3,"fence"],[30,32,4,"fence"],[23,36,3,"hedge"],[29,36,1,"hedge"],[25,40,2,"fence"],[29,42,3,"fence"],
 [46,22,4,"hedge"],[57,22,4,"hedge"],[46,25,5,"rail"],[56,25,2,"rail"],[80,19,2,"hedge"],[86,19,3,"hedge"],
 [57,50,3,"rail"],[78,16,2,"fence"],[87,16,1,"fence"],[87,45,2,"rail"],[91,45,4,"rail"],
 [61,54,3,"rock"],[62,59,1,"rock"],[69,59,2,"rock"],[58,64,7,"rock"],[69,64,3,"rock"],[61,52,1,"rock"],
 [42,57,1,"hedge"],[48,57,4,"hedge"],[53,50,1,"rail"],[44,58,2,"hedge"],[48,58,1,"hedge"],
 [14,41,2,"fence"],[12,42,3,"fence"],[18,47,4,"hedge"],[33,30,3,"fence"]
];
const props=[];
for(const [a,b,len,type] of rows)for(let x=a;x<a+len;x++){
 if(road(x,b)||grass(x,b)||water(x,b)||harborWater(x,b)||people.some(([u,v])=>x===u&&b===v)||pickups.some(([u,v])=>x===u&&b===v))continue;
 props.push([x,b,type]);
}
for(const [x,y] of [...props,...people,...signposts])blocked.add(y*width+x);
const hash=(x,y)=>(Math.imul(x*7553+y*35251,2654435761)>>>5)%100;
const houseAt=(x,y)=>houses.findIndex(([,,w,h,a,b,s])=>{
 const center=a*16+8+s,xf=x*16+8;
 return xf>=center-w/2&&xf<center+w/2&&y<=b&&y>b-Math.ceil(h/16);
});
const obstacle=(x,y)=>houseAt(x,y)>=0;
const clear=(x,y)=>road(x,y)||water(x,y)||sand(x,y)||grass(x,y)||blocked.has(y*width+x)||obstacle(x,y)||houses.some(([,,,,a,b])=>Math.abs(x-a)<=5&&y>=b-5&&y<=b+3)||people.some(([a,b])=>Math.abs(x-a)+Math.abs(y-b)<2)||pickups.some(([a,b])=>Math.abs(x-a)+Math.abs(y-b)<2);
const trees=[],walls=new Set();
for(let y=1;y<height;y+=2)for(let x=0;x<width;x+=2){
 if([0,1].some(i=>[0,1,2].some(j=>clear(x+i,y-j))))continue;
 if(x>5&&y>7&&x<100&&y<69&&hash(x,y)<(y>52?55:48))continue;
 trees.push([x,y]);
 for(const a of [x,x+1])for(const b of [y-1,y])walls.add(b*width+a);
}
function open(x,y){
 return x>=3&&y>=5&&x<width-3&&y<height-3&&!walls.has(y*width+x)&&!blocked.has(y*width+x)&&(!water(x,y)||bridge(y))&&(!harborWater(x,y)||pier(x,y))&&!obstacle(x,y);
}

function siteAt(x,y){return houses.findIndex(([,,,,a,b])=>x===a&&b+1===y);}
const dirs={up:[0,-1,1],down:[0,1,0],right:[1,0,3],left:[-1,0,2]};
function findPath(x,y,gx,gy,valid,adjacent=false){
 const queue=[[x,y]],from=new Map([[x+y*width,null]]);
 for(const [u,v] of queue){
   if(Math.abs(gx-u)+Math.abs(gy-v)===(adjacent?1:0)){
     const path=[];
     for(let cell=[u,v];cell&&(cell[0]!==x||cell[1]!==y);cell=from.get(cell[1]*width+cell[0]))path.push(cell);
     return path.reverse();
   }
   for(const [a,b] of Object.values(dirs)){
     const px=u+a,py=v+b,k=py*width+px;
     if(from.has(k)||!valid(px,py,u,v))continue;
     from.set(k,[u,v]);queue.push([px,py]);
   }
 }
 return null;
}

// Validate the playable part of the region once. A village can change shape
// after an update. Never restore an old save into an isolated gap in a forest.
const accessibleTiles=new Set([59*width+16]);
const steps4=[[0,-1],[-1,0],[1,0],[0,1]];
for(const k of accessibleTiles){
 const x=k%width,y=Math.floor(k/width);
 for(const [dx,dy] of steps4)if(open(x+dx,y+dy))accessibleTiles.add((y+dy)*width+x+dx);
}
function can(x,y){return x>=0&&x<width&&y>=0&&y<height&&accessibleTiles.has(y*width+x);}
function route(x,y,gx,gy){
 if(!can(gx,gy)||!can(x,y))return null;
 const start=y*width+x,end=gy*width+gx,cost=new Map([[start,0]]),prev=new Map();
 const queue=[];
 const push=(tile,priority)=>{
   const item={tile,priority};
   let pos=queue.length;
   while(pos>0&&queue[(pos-1)>>1].priority>priority){queue[pos]=queue[(pos-1)>>1];pos=(pos-1)>>1;}
   queue[pos]=item;
 };
 const pop=()=>{
   const first=queue[0],last=queue.pop();
   if(queue.length){
     let i=0;
     while(2*i+1<queue.length){
       let child=2*i+1;
       if(child+1<queue.length&&queue[child+1].priority<queue[child].priority)child++;
       if(queue[child].priority>=last.priority)break;
       queue[i]=queue[child];i=child;
     }
     queue[i]=last;
   }
   return first;
 };
 const allowedGrass=grass(gx,gy);
 push(start,0);
 while(queue.length){
   const {tile}=pop();
   if(tile===end){
     const path=[];
     for(let j=end;j!==start;j=prev.get(j))path.push([j%width,Math.floor(j/width)]);
     return path.reverse();
   }
   const u=tile%width,v=Math.floor(tile/width);
   for(const [dx,dy] of steps4){
     const a=u+dx,b=v+dy,id=b*width+a;
     if(!can(a,b)||!allowedGrass&&grass(a,b)&&!grass(u,v))continue;
     const value=cost.get(tile)+(road(a,b)?10:14);
     if(value>=(cost.get(id)??Infinity))continue;
     cost.set(id,value);prev.set(id,tile);push(id,value+10*(Math.abs(gx-a)+Math.abs(gy-b)));
   }
 }
 return null;
}

function area(x,y){
 let best=0,dist=Infinity;
 houses.forEach(([,,,,a,b],i)=>{const s=(x-a)**2+(y-b)**2;if(s<dist){dist=s;best=i;}});
 return best;
}
const interiors={
 bed:{src:[632,24,176,144],name:"Phòng của Hoàng",start:[2,6,0],exit:[8,3],floor:["###########","###########","##.##.#####",".......#..#",".....#.....",".#...#.....",".#.........","...........","###########"]},
 hall:{src:[416,24,192,144],name:"Nhà của Hoàng",start:[9,3,0],exit:[3,8],floor:["############","############","......###.##","...######...","...######...","...######...","...######...","#..........#","............"]},
 prof:{src:[816,24,208,208],name:"Phòng giáo sư",start:[6,12,1],exit:[6,12],floor:["#############","#############","#############","#............","###...#.###..",".##.....###..",".............",".............","#####...#####","#####...#####",".............",".............","#...........#"]}
};
function walkable(scene,x,y){if(scene==="hall"&&x===2&&y===5)return false;return scene==="field"?can(x,y):interiors[scene]?.floor[y]?.[x]===".";}
function camera(x,y){
 const clamp=(u,max)=>Math.max(0,Math.min(max,Math.round(u)));
 return [clamp(x*16+8-120,width*16-240),clamp(y*16+5-80,height*16-160)];
}

// Both clients share the baseline. Web task links also show actual or rolled dates.
function studyCard(t,base="./payai/learn"){
 const {title}=PayCourse.phaseFor(t.n);
 return `<div class="pay-focus"><b>${title} · ${PayCourse.timeSplit(t)}</b>
 ${t.core?.backend===135?"<p>Trong 90 phút tự kiểm, dành 45 phút cho test backend và 45 phút cho câu hỏi hệ thống.</p>":""}
 ${t.core?`<p>${t.core.question}</p>`:""}</div>
 <a class="learn-preview" href="${base}/index.html#${t.id}" target="_blank" rel="noopener noreferrer">
 <img src="${base}/art/${t.id}.svg" width="840" height="234" alt="Sơ đồ bài ${t.name}">
 <strong>Mở bài học ↗</strong><span>Ví dụ · Các bước làm · Tự kiểm</span></a>`;
}
function lightLinks(today,next,base="./payai/learn"){
 const day=PayCourse.schedule.lightDay(today,next);
 if(!day)return "";
 return `<div class="pay-light"><b>Hôm nay · Ôn nhẹ 75 phút</b>${day.extras.map(e=>
   `<a href="${base}/index.html#${e.id}" target="_blank" rel="noopener noreferrer">${e.kind==="english"?"Tiếng Anh":"DSA C++"} ${e.minutes}′ · ${e.label} ↗</a>`).join("")}</div>`;
}
function scheduleHTML(today,done,taskLink,recallLink,base="./payai/learn"){
 const {calendar,byId}=PayCourse.schedule;
 const {phase,next,completed,total}=PayCourse.focus(done);
 const focus=byId[next?.id]?.week||calendar.find(w=>w.days.some(d=>d.iso===today))?.n||10;
 const intro=next?`<section class="pay-focus"><b>${phase.title} · ${completed}/${total} bài</b>
 <p>Tiếp theo · C${next.n}.${next.i+1} · ${next.name}</p>
 ${phase.id==="core"?"<p>90 giờ · Backend 50% · Systems 30% · DSA C++ 10% · Tiếng Anh 10%</p>":""}
 <details><summary>Khi nào chuyển giai đoạn?</summary><p>${phase.finish}</p></details></section>`:"";
 return intro+calendar.map(({n,days,hours})=>{
   const jobs=days.flatMap(d=>d.jobs);
   return `<details class="week" data-week="${n}"${focus===n?" open":""}><summary>Tuần ${n} · ${days[0].date}–${days[6].date} · ${hours} giờ · ${jobs.filter(done).length}/${jobs.length} bài</summary>${days.map(d=>{
     const time=d.minutes?Math.floor(d.minutes/60)+" giờ"+(d.minutes%60?" "+d.minutes%60+" phút":""):"Nghỉ";
     return `<section class="paper"><p><b>${d.weekday} · ${d.date} · ${time}${!d.jobs.length&&d.minutes?" · Ôn nhẹ":""}</b>${today===d.iso?" · Hôm nay":""}</p>${d.jobs.map(t=>{
       const gate=t.i===3&&PayCourse.weeks[t.n-1].gate;
       return taskLink(t,done(t))+(gate?`<p><b>Nghiệm thu C${t.n}</b> · ${gate}</p>`:"");
     }).join("")}${d.extras.map(e=>{
       const w=PayCourse.weeks[e.n-1];
       const info=e.kind==="drill"?w.drills.map(([name,url],i)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${i?"Dự phòng · ":""}${name} ↗</a>`).join(" / "):
         e.kind==="english"?e.label+" · "+w.english:(recallLink?recallLink(e):e.label+" · "+w.transfer);
       return `<p><b>C${e.n} · ${e.kind==="english"?"Anh":e.kind==="drill"?"DSA C++":"Ôn C++"} · ${e.minutes}′</b> ${info} · <a class="learn-extra" href="${base}/index.html#${e.id}" target="_blank" rel="noopener noreferrer">Học qua hình ↗</a></p>`;
     }).join("")}</section>`;
   }).join("")}</details>`;
 }).join("");
}

function plan(today,done,at,off,holidays){
 const {start,capacity}=PayCourse.schedule,dates={},occupied={};
 for(const t of PayCourse.tasks){
   if(done[t.id]&&at[t.id])occupied[at[t.id]]=(occupied[at[t.id]]||0)+1;
 }
 let time=Date.parse(today>start?today:start);
 for(const t of PayCourse.tasks){
   if(done[t.id]){dates[t.id]=at[t.id]||"";continue;}
   for(;;time+=86400000){
     const iso=new Date(time).toISOString().slice(0,10);
     if(holidays[iso]||off[iso]||(occupied[iso]||0)>=capacity(iso))continue;
     dates[t.id]=iso;
     occupied[iso]=(occupied[iso]||0)+1;
     break;
   }
 }
 return dates;
}

// ID and display names match the user's 15-column sprite sheet.
// All milestones and encounter groups are specific to the PayAI campaign.
const catalog=`Bulbasaur|Ivysaur|Venusaur|Charmander|Charmeleon|Charizard|Squirtle|Wartortle|Blastoise|Caterpie|Metapod|Butterfree|Weedle|Kakuna|Beedrill
Pidgey|Pidgeotto|Pidgeot|Rattata|Raticate|Spearow|Fearow|Ekans|Arbok|Pikachu|Raichu|Sandshrew|Sandslash|Nidoran♀|Nidorina
Nidoqueen|Nidoran♂|Nidorino|Nidoking|Clefairy|Clefable|Vulpix|Ninetales|Jigglypuff|Wigglytuff|Zubat|Golbat|Oddish|Gloom|Vileplume
Paras|Parasect|Venonat|Venomoth|Diglett|Dugtrio|Meowth|Persian|Psyduck|Golduck|Mankey|Primeape|Growlithe|Arcanine|Poliwag
Poliwhirl|Poliwrath|Abra|Kadabra|Alakazam|Machop|Machoke|Machamp|Bellsprout|Weepinbell|Victreebel|Tentacool|Tentacruel|Geodude|Graveler
Golem|Ponyta|Rapidash|Slowpoke|Slowbro|Magnemite|Magneton|Farfetch’d|Doduo|Dodrio|Seel|Dewgong|Grimer|Muk|Shellder
Cloyster|Gastly|Haunter|Gengar|Onix|Drowzee|Hypno|Krabby|Kingler|Voltorb|Electrode|Exeggcute|Exeggutor|Cubone|Marowak
Hitmonlee|Hitmonchan|Lickitung|Koffing|Weezing|Rhyhorn|Rhydon|Chansey|Tangela|Kangaskhan|Horsea|Seadra|Goldeen|Seaking|Staryu
Starmie|Mr. Mime|Scyther|Jynx|Electabuzz|Magmar|Pinsir|Tauros|Magikarp|Gyarados|Lapras|Ditto|Eevee|Vaporeon|Jolteon
Flareon|Porygon|Omanyte|Omastar|Kabuto|Kabutops|Aerodactyl|Snorlax|Articuno|Zapdos|Moltres|Dratini|Dragonair|Dragonite|Mewtwo
Mew`.split(/[|\n]/);
const species=Object.fromEntries(catalog.map((name,i)=>[i+1,name]));
const lineages={1:[[16,2],[32,3]],4:[[16,5],[36,6]],7:[[16,8],[36,9]],10:[[7,11],[10,12]],13:[[7,14],[10,15]],16:[[18,17],[36,18]],19:[[20,20]],21:[[20,22]],23:[[22,24]],25:[[22,26]],27:[[22,28]],29:[[16,30],[32,31]],32:[[16,33],[32,34]],35:[[24,36]],37:[[26,38]],39:[[24,40]],41:[[22,42]],43:[[21,44],[36,45]],46:[[24,47]],48:[[31,49]],50:[[26,51]],52:[[28,53]],54:[[33,55]],56:[[28,57]],58:[[30,59]],60:[[25,61],[36,62]],63:[[16,64],[36,65]],66:[[28,67],[40,68]],69:[[21,70],[36,71]],72:[[30,73]],74:[[25,75],[40,76]],77:[[40,78]],79:[[37,80]],81:[[30,82]],84:[[31,85]],86:[[34,87]],88:[[38,89]],90:[[28,91]],92:[[25,93],[40,94]],96:[[26,97]],98:[[28,99]],100:[[30,101]],102:[[30,103]],104:[[28,105]],109:[[35,110]],111:[[42,112]],116:[[32,117]],118:[[33,119]],120:[[26,121]],129:[[20,130]],133:[[25,134]],138:[[40,139]],140:[[40,141]],147:[[30,148],[55,149]]};
function form(n,level){return lineages[n]?.filter(([min])=>min<=level).at(-1)?.[1]||n;}
const wild=[
 [16,19,10,43,25,13,21,23,29,32,39,46,48,1,4,7],
 [52,27,66,54,74,50,56,60,83,84,95,106,107,108,128],
 [63,92,137,35,41,79,96,102,113,122,124,132,114,69],
 [100,81,104,133,72,86,90,98,116,118,120,129,131,134,135],
 [58,37,77,88,109,111,115,123,125,126,127,136,138,140,142],
 [143,147,144,145,146,150,151,6,94,149]
];
const rootFor=id=>{
 for(const [base,changes] of Object.entries(lineages))if(changes.some(([,n])=>n===id))return Number(base);
 return id;
};
const sourceRegion=id=>wild.findIndex(pool=>pool.includes(id)||pool.includes(rootFor(id)));
const unlockAt={1:1,4:1,7:1,144:2,145:3,146:4,150:5,151:6};
const accessible=(i,badges)=>wild[i].filter(id=>(unlockAt[id]||0)<=badges);
const battleWorld=["field","stone","psychic","waves","canyon","summit"];

const getCanvas=(w,h)=>Object.assign(document.createElement("canvas"),{width:w,height:h});
const source={},cache=new Map();
async function load(){
 await Promise.all(Object.entries(PayMedia).filter(([key])=>!key.endsWith(".ogg")).map(async([key,url])=>{
   const img=new Image();img.src=url;await img.decode();source[key]=img;
 }));
}
// Only sample frames. Key out the flat sheet backing at display time.
function frame(sheet,sx,sy,w,h,key=true){
 const id=[sheet,sx,sy,w,h,key].join(":");
 if(cache.has(id))return cache.get(id);
 const f=getCanvas(w,h),ctx=f.getContext("2d");
 ctx.drawImage(source[sheet],sx,sy,w,h,0,0,w,h);
 if(key){
   const pixels=ctx.getImageData(0,0,w,h),b=pixels.data;
   let ix=0;
   if(key==="orange"){for(let n=0;n<b.length;n+=4)if(b[n]===255&&b[n+1]===127&&b[n+2]===39){ix=n;break;}}
   const clear=n=>b[n+3]&&b[n]===b[ix]&&b[n+1]===b[ix+1]&&b[n+2]===b[ix+2];
   // Flood only from the sheet edge to preserve the white inside the sprites.
   const stack=[];
   for(let j=0;j<w;j++)stack.push(j,j+w*(h-1));
   for(let j=0;j<h;j++)stack.push(j*w,j*w+w-1);
   while(stack.length){
     const v=stack.pop(); if(!clear(4*v))continue;
     b[4*v+3]=0;stack.push(v-1,v+1,v-w,v+w);
   }
   ctx.putImageData(pixels,0,0);
 }
 cache.set(id,f);return f;
}
function monster(n,back=false,mini=false,step=0){
 const x=11+(n-1)%15*130,y=11+Math.floor((n-1)/15)*165;
 if(mini)return frame("m",x+63+step*33,y+1,32,32);
 return frame("m",x,y+35+(back?65:0),64,64);
}
function art(name){
 if(name.startsWith("mon"))return monster(+name.slice(3));
 if(name.startsWith("back"))return monster(+name.slice(4),true);
 if(name.startsWith("badge"))return frame("j",8+18*Number(name.slice(5)),858,16,16,"orange");
 if(name==="house5")return frame("museum",200,32,176,120,false);
 if(name.startsWith("house"))return frame("b",...houses[+name.slice(5)].slice(0,4));
 const args={
   stone:["bg",6,236,240,112,false],psychic:["bg",249,236,240,112,false],waves:["bg",492,6,240,112,false],canyon:["bg",6,121,240,112,false],summit:["bg",492,236,240,112,false],
   leaf:["fx",120,197,40,28],flame:["fx",5,214,32,32],bubble:["fx",59,165,34,34],spark:["fx",198,31,16,17],rush:["fx",320,154,32,32],impact:["fx",218,469,32,32],bike:["i",8,337,24,24,"orange"],dex:["i",108,362,24,24,"orange"],rival:["intro",204,916,62,96,"orange"],candy:["i",7,101,24,24,"orange"],
   portrait:["intro",8,916,64,96,"orange"],guide:["npc",9,117,16,24,"orange"],assistant:["npc",77,67,16,24,"orange"],
   ball:["i",83,42,24,24,"orange"],book:["i",108,337,24,24,"orange"],map:["i",33,362,24,24,"orange"],bag:["i",58,337,24,24,"orange"],
   potion:["i",8,76,24,24,"orange"],fight:["i",308,135,24,24,"orange"],note:["i",8,244,24,24,"orange"],star:["i",183,337,24,24,"orange"],clock:["i",83,337,24,24,"orange"],
   trainer:["p",601,183,64,96,"orange"],avatar:["p",610,192,50,42,"orange"],red:["p",342,225,64,64,"orange"],
   field:["bg",249,6,240,112,false],grass:["t",120,1,16,16,false],sky:["j",565,872,80,80,false],
   lab:["oak",816,24,208,96,false],pc:["pc",8,24,240,112,false],store:["pc",337,593,175,106,false],
   gym:["city",1033,24,269,135,false],garden:["a",8,67,240,108,false],power:["a",490,228,240,108,false]
 };
 return frame(...args[name]);
}
function fill(el){
 el.querySelectorAll("canvas[data-art]").forEach(c=>{
   const f=art(c.dataset.art); c.width=f.width;c.height=f.height;
   c.getContext("2d").drawImage(f,0,0);
 });
}


function town(){
 const canvas=getCanvas(width*16,height*16),ctx=canvas.getContext("2d");
 const put=(f,x,y)=>ctx.drawImage(f,x,y);
 const tile=(x,y)=>frame("t",x*17+1,y*17+1,16,16,false);
 const big=frame("green",95,32,32,46);
 const chips={
  hedge:frame("museum",200,120,16,16,false),
  fence:frame("trail",88,600,16,16,false),
  rail:frame("museum",72,120,16,16,false),
  rock:frame("pass",344,152,16,16,false),
  stone:frame("museum",168,168,16,16,false),
  gold:frame("lavender",104,128,16,16,false),
  deck:frame("harbor",392,488,16,16,false),
  water:frame("harbor",56,488,16,16,false),
  sand:frame("harbor",168,344,16,16,false),
  flowers:frame("trail",40,152,16,16,false),
  sign:frame("museum",312,136,16,16,false),
  lawn:frame("trail",104,72,16,16,false)
 };
 for(let x=0;x<width;x++)for(let y=0;y<height;y++){
   const r=hash(x,y);
   let f=r%3===0?chips.lawn:tile(6,0);
   if(harborWater(x,y))f=pier(x,y)?chips.deck:chips.water;
   else if(road(x,y)){
     const l=!road(x-1,y),r=!road(x+1,y),u=!road(x,y-1),d=!road(x,y+1);
     if(stony(x,y))f=chips.stone;
     else if(plaza(x,y))f=chips.gold;
     else if((l||r)&&(u||d))f=tile(l?1:2,u?2:1);
     else f=tile(l?1:r?2:u?3:d?4:0,0);
   }else if(grass(x,y))f=tile(7,0);
   else if(sand(x,y))f=chips.sand;
   else if(r%19===2||hash(x+5,y+2)%29===2)f=tile(7,2);
   if(water(x,y))f=bridge(y)?tile(7,y%2?29:30):tile(11,12);
   put(f,x*16,y*16);
 }
 for(const [a,b,w,h] of [[13,59,2,1],[19,55,4,1],[23,61,3,1],[23,55,2,1],[31,55,2,2],[23,34,3,1],[47,24,2,1],[48,26,3,1],[86,20,3,1],[78,19,2,2],[48,56,3,1],[63,62,3,1],[87,41,1,2]]){
   for(let x=a;x<a+w;x++)for(let y=b;y<b+h;y++)if(!road(x,y)&&!grass(x,y)&&!obstacle(x,y))put(tile(7,2),x*16,y*16);
 }
 for(const [x,y] of trees)put(big,x*16,(y+1)*16-46);
 for(const [x,y,type] of props)put(chips[type],x*16,y*16);
 houses.forEach(([sx,sy,w,h,x,y,align],i)=>{
    put(art("house"+i),x*16+8-w/2+align,(y+1)*16-h);
 });
 for(const [x,y] of signposts)put(chips.sign,x*16,y*16);
 return canvas;
}
function atlas(canvas,position,goal){
 const c=canvas.getContext("2d");canvas.width=width*4;canvas.height=height*4;c.imageSmoothingEnabled=false;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   c.fillStyle=road(x,y)?(stony(x,y)?"#f9f4de":"#ffde94"):water(x,y)||harborWater(x,y)?"#368cce":sand(x,y)?"#eee5ac":grass(x,y)?"#458469":walls.has(y*width+x)?"#298267":"#85d58e";
   c.fillRect(x*4,y*4,4,4);
 }
 houses.forEach(([,,,,x,y],i)=>{
   if(i===goal){c.fillStyle="#fff5b4";c.fillRect(x*4-16,y*4-23,36,29);}
   c.drawImage(art("house"+i),x*4-10,y*4-16,24,19);
 });
 const [x,y]=position;c.fillStyle="#182841";c.fillRect(x*4-4,y*4-4,12,12);c.fillStyle="#fff";c.fillRect(x*4-2,y*4-2,8,8);c.fillStyle="#df323f";c.fillRect(x*4-2,y*4-2,8,4);
}

// Each classroom uses a walkable grid over its own source rectangle.
// Rows run from the first open floor tile to the exit. '#' blocks movement.
const rooms=[
 ["pc",8,24,240,144,4,7,7,5,117,["....#######....","...............","##.........##.#","##.........##.#","..............."]],
 ["oak",416,24,192,144,3,3,5,3,242,[".........##.","...#####....","...#####....","...#####....","............","............"]],
 ["oak",816,24,208,208,3,6,6,4,117,["#............","###.....###..",".##.....###..",".............",".............","#####...#####","#####...#####",".............",".............","#...........#"]],
 ["pc",336,592,176,128,3,4,5,3,542,["####...##.#","####...##.#",".......##.#",".##....##.#","..........."]],
 ["city",784,376,176,144,3,5,6,3,667,[".#####..###","..#.#...###","..#.#......",".......#.#.","..#......#.","..#........"]],
 ["city",1032,376,176,128,3,4,2,5,192,["...........","...#####...","...#####...","...#####...","#.........#"]]
];
function classroom(canvas,i,meet,exit,reduced){
 const [sheet,sx,sy,w,h,top,door,mx,my,person,rows]=rooms[i],ground=frame(sheet,sx,sy,w,h,false);
 const npc=frame("npc",9,person,16,24,"orange");
 const ctx=canvas.getContext("2d");canvas.width=w;canvas.height=h;
 let x=door,y=top+rows.length-1,face=1,raf,route=[],motion,goTalk=false,step=0;
 const pos=()=>canvas.dataset.tile=x+","+y;
 const near=()=>Math.abs(x-mx)+Math.abs(y-my)===1;
 const canStand=(a,b)=>rows[b-top]?.[a]==="."&&(a!==mx||b!==my);
 const directions={left:[-1,0,2],up:[0,-1,1],right:[1,0,3],down:[0,1,0]};
 function draw(t){
   if(!canvas.isConnected)return;
   const p=motion?Math.min(1,Math.max(0,(t-motion.at)/motion.ms)):1;
   const dx=motion?motion.a+(x-motion.a)*p:x,dy=motion?motion.b+(y-motion.b)*p:y;
   const hero=frame("p",8+17*(motion&&p<.85?step:1),42+face*33,16,32,"orange");
   ctx.drawImage(ground,0,0);
   if(i===2)ctx.drawImage(monster(137,false,true,step/2),8*16+8,3*16-3);
   const teacher=()=>ctx.drawImage(npc,mx*16,my*16-9);
   if(dy>=my)teacher();
   ctx.drawImage(hero,Math.round(dx*16),Math.round(dy*16)-17);
   if(dy<my)teacher();
   if(p<1){raf=requestAnimationFrame(draw);return;}
   motion=null;pos();
   if(route.length)walk(route.shift());
   else if(goTalk&&near()){goTalk=false;meet();}
 }
 function walk(d){
   const [a,b,f]=directions[d];face=f;
   if(x===door&&y===top+rows.length-1&&d==="down"){exit();return;}
   if(x+a===mx&&y+b===my){meet();return;}
   if(canStand(x+a,y+b)){
     motion={a:x,b:y,ms:reduced()?1:125,at:performance.now()};
     x+=a;y+=b;step=2-step;
   }
   raf=requestAnimationFrame(draw);
 }
 function move(d){
   if(motion)return;
   route=[];goTalk=false;walk(d);
 }
 function seek(tx,ty,talk){
   if(motion)return;
   const paths=[[x,y,[]]],seen=new Set([x+y*32]);route=[];goTalk=false;
   for(const [a,b,path] of paths){
     if(Math.abs(tx-a)+Math.abs(ty-b)===(talk?1:0)){
       if(talk&&!path.length){meet();return;}
       route=path;goTalk=talk;if(path.length)walk(route.shift());return;
     }
     for(const [d,[dx,dy]] of Object.entries(directions)){
       const u=a+dx,v=b+dy,n=u+32*v;
       if(!canStand(u,v)||seen.has(n))continue;
       seen.add(n);paths.push([u,v,[...path,d]]);
     }
   }
 }
 const talk=()=>seek(mx,my,true);
 canvas.onclick=e=>{
   const r=canvas.getBoundingClientRect(),tx=Math.floor((e.clientX-r.left)/r.width*w/16),ty=Math.floor((e.clientY-r.top)/r.height*h/16);
   if(tx===mx&&(ty===my||ty===my-1))talk();
   else if(tx===door&&ty===top+rows.length-1)exit();
   else seek(tx,ty,false);
 };
 const destroy=()=>{cancelAnimationFrame(raf);canvas.onclick=null;};
 draw(performance.now());return {move,talk,destroy,mx,my,w,h};
}


function encounter(draw,steps){
 return draw<Math.min(1,.20+.18*(steps-1));
}

function mount(canvas,controls){
 const terrain=town(),ctx=canvas.getContext("2d");
 const saved=controls.spawn||{};if(saved.scene==="field"&&!can(saved.x,saved.y)){saved.x=16;saved.y=59;}
 const ok=Number.isInteger(saved.x)&&Number.isInteger(saved.y)&&walkable(saved.scene,saved.x,saved.y);
 let scene=ok?saved.scene:"bed",x=ok?saved.x:2,y=ok?saved.y:6,face=ok&&[0,1,2,3].includes(saved.face)?saved.face:0;
 let prev=[x,y],trail=prev,step=0,held="",run=null,queue=[],target=null,raf=0,frameTime=-1,fast=false,steps=0,cam=[0,0],lastZone="",lastSave="",caption="";
 canvas.width=240;canvas.height=160;ctx.imageSmoothingEnabled=false;
 function stop(){held="";queue=[];target=null;}
 function save(){
   const key=[scene,x,y,face].join("-");
   if(key!==lastSave){lastSave=key;controls.save({scene,x,y,face});}
 }
 function position(){return scene==="field"?[x,y]:scene==="prof"?[27,54]:[16,59];}
 function shift(to,a,b,d){
  stop();scene=to;x=a;y=b;face=d;prev=[x,y];trail=prev;run=null;
  save();frameTime=-1;
  if(!controls.reduced())canvas.animate([{opacity:.15},{opacity:1}],{duration:260});
  controls.door();start();
 }
 function door(i){
   face=1;stop();
   if(i===6)shift("hall",3,8,1);
   else if(i===7)shift("prof",6,12,1);
   else if(!controls.partner())controls.note("Đến gặp giáo sư An trước để nhận Pokémon.");
   else controls.enter(i);
 }
 function leave(){if(scene==="bed")shift("hall",9,3,0);else if(scene==="hall")shift("field",16,59,0);else if(scene==="prof")shift("field",27,54,0);}
 function arrive(){
   const dest=target;target=null;
   if(dest==="exit")leave();
   else if(dest==="mother"){stop();controls.mother();}
   else if(dest==="upstairs")shift("bed",8,3,0);
   else if(dest==="prof"){face=1;stop();controls.professor();}
   else if(dest==="grass"){stop();steps=0;controls.fight(area(x,y));}
   else if(dest?.sign!==undefined){stop();controls.note(signposts[dest.sign][2]);}
   else if(dest?.npc!==undefined){stop();controls.note(people[dest.npc][3]);}
   else if(Number.isInteger(dest)&&dest>=0&&siteAt(x,y)===dest)door(dest);
 }
 function pathTo(a,b,dest=null,adjacent=false){
   if(!controls.active())return;
   const path=scene==="field"&&!adjacent?route(x,y,a,b):findPath(x,y,a,b,(u,v)=>walkable(scene,u,v),adjacent);
   if(!path){controls.note("Đường bị chắn. Hãy chọn lối đi khác.");return;}
   held="";queue=path;target=dest;
   if(!run&&!path.length)arrive();
   start();
 }
 function go(i){
   if(scene!=="field"){advance();return;}
   if(!houses[i])return;
   const [,,,,a,b]=houses[i];pathTo(a,b+1,i);
 }
 function advance(){
   if(scene==="prof")pathTo(6,5,"prof");
   else if(scene!=="field")pathTo(...interiors[scene].exit,"exit");
   else go(controls.current());
 }
 function encounterNow(){
   if(!controls.partner()){controls.note("Hãy nhận Pokémon từ giáo sư An trước.");return;}
   if(scene!=="field"){controls.note("Hãy ra ngoài để tìm một bãi cỏ.");return;}
   const targets=patches.map(([a,b])=>[a+1,b+1]).sort(([a,b],[c,d])=>Math.hypot(a-x,b-y)-Math.hypot(c-x,d-y));
   for(const [a,b] of targets)if(grass(a,b)&&route(x,y,a,b)){pathTo(a,b,"grass");return;}
 }
 function interact(){
   if(!controls.active())return;
   if(scene!=="field"){
     if(scene==="hall"&&Math.abs(x-2)+Math.abs(y-5)===1){controls.mother();return;}
     if(scene==="prof"&&y>=11&&face===0&&controls.partner()){leave();return;}
     if(scene==="hall"&&x===9&&y===3&&face===1){shift("bed",8,3,0);return;}
     advance();return;
   }
   const i=siteAt(x,y);if(i>=0){door(i);return;}
   const p=people.find(([a,b])=>Math.abs(a-x)+Math.abs(b-y)===1);
   if(p){controls.note(p[3]);return;}
   const sign=signposts.find(([a,b])=>Math.abs(a-x)+Math.abs(b-y)===1);
   if(sign){controls.note(sign[2]);return;}
   if(grass(x,y)&&controls.partner())controls.fight(area(x,y));
   else advance();
 }
 function walk(t){
   const [dx,dy,f]=held?dirs[held]:[0,0,face];
   if(held)queue=[];
   const next=held?[x+dx,y+dy]:queue.shift();if(!next)return;
   if(!walkable(scene,...next)){
     face=f;
     if(held==="up"&&scene==="field"&&siteAt(x,y)>=0)door(siteAt(x,y));
     else if(scene==="prof"&&next[0]===6&&next[1]===4){stop();controls.professor();}
     else if(held==="down"&&scene!=="field"&&x===interiors[scene].exit[0]&&y===interiors[scene].exit[1])leave();
     else if(held==="up"&&scene==="hall"&&x===9&&y===3)shift("bed",8,3,0);
     else held="";
     return;
   }
   face=next[0]>x?3:next[0]<x?2:next[1]<y?1:0;
   trail=prev;prev=[x,y];[x,y]=next;step=2-step;
   const cycling=scene==="field"&&controls.bike(),sprint=fast||controls.sprint();
   run={at:t,cycling,running:sprint&&scene==="field",ms:held?(cycling?64:sprint?82:145):controls.reduced()?1:cycling?62:sprint?73:104};
 }
 function land(){
   run=null;frameTime=-1;save();
   if(!controls.active())return;
   if(!queue.length&&target!==null){arrive();return;}
   if(scene==="bed"&&x===8&&y===3){leave();return;}
   if(scene==="hall"&&x===9&&y===3){shift("bed",8,3,0);return;}
   if((scene==="prof"||scene==="hall")&&x===interiors[scene].exit[0]&&y===interiors[scene].exit[1]){leave();return;}
   if(scene==="field"){
     const found=pickups.findIndex(([a,b])=>a===x&&b===y);
     if(found>=0&&!controls.taken(found)&&target===null&&!queue.length){stop();controls.pickup(found);return;}
     if(!controls.partner()&&grass(x,y)&&!grass(...prev))controls.note("Cỏ cao có Pokémon. Hãy gặp giáo sư An trước nhé!");
     if(controls.partner()&&grass(x,y)&&target!=="grass"&&(held||queue.length===0)&&encounter(Math.random(),++steps)){
       steps=0;stop();controls.fight(area(x,y));
     }
   }
 }
 function draw(t){
   raf=0;if(!controls.visible())return;
   if(!controls.active()){stop();if(!run&&frameTime>=0)return;}
   if(run&&t-run.at>=run.ms)land();
   if(!run&&(held||queue.length)&&controls.active())walk(t);
   const tick=controls.reduced()?0:Math.floor(t/360);
   if(run||frameTime!==tick){
    frameTime=tick;
    const p=run&&!controls.reduced()?Math.max(0,Math.min(1,(t-run.at)/run.ms)):1;
    const a=prev[0]+(x-prev[0])*p,b=prev[1]+(y-prev[1])*p;
    const outside=scene==="field",info=interiors[scene];
    cam=outside?camera(a,b):[(info.src[2]-240)/2,Math.min((info.src[3]-160)/2,0)];
    if(scene==="prof")cam[1]=Math.min(48,Math.max(0,Math.round(b*16-80)));
    const [cx,cy]=cam;
    const place=(f,u,v)=>ctx.drawImage(f,Math.round(u*16+8-f.width/2)-cx,Math.round(v*16+15-f.height)-cy);
    const marker=(u,v)=>controls.marker(u*16+8-cx,v*16-cy);
    const partner=controls.partner(),dest=controls.current();
    let zone;
    if(outside){
      ctx.drawImage(terrain,cx,cy,240,160,0,0,240,160);
      for(const j of rivers)if(j*16<cx+240&&(j+3)*16>cx)for(let i=Math.floor(cy/16);i<=Math.ceil((cy+160)/16);i++)if(!bridge(i)){
        for(let k=0;k<3;k++)ctx.drawImage(frame("anim",121+(tick%8)*17,32,16,16,false),(j+k)*16-cx,i*16-cy);
        ctx.drawImage(frame("t",171,18,6,16,false),j*16-cx,i*16-cy);
        ctx.drawImage(frame("t",215,18,6,16,false),(j+3)*16-6-cx,i*16-cy);
      }
      if(cx>940&&cy>430&&cy<755){
       for(let v=39;v<=46;v++)for(let u=76;u<=86;u++)if(harborWater(u,v)&&!pier(u,v))
         ctx.drawImage(frame("anim",121+((tick+v)%8)*17,32,16,16,false),u*16-cx,v*16-cy);
       place(monster(131,false,true,tick%2),79,43+.1);
    }
    for(const [u,v,n] of people)place(frame("npc",9,n,16,24,"orange"),u,v);
      pickups.forEach(([u,v],i)=>{if(!controls.taken(i))ctx.drawImage(art("ball"),u*16-cx,v*16-cy-tick%2,16,16);});
      for(const [n,u,v] of [[16,21,59],[10,22,39],[52,56,26],[137,79,21],[7,85,45],[133,61,57],[1,44,58]]){
        if(x!==u||y!==v)place(monster(n,false,true,tick%2),u,v+.1);
      }
      const [,,,,tx,ty]=houses[dest];marker(tx,ty-.3);
      const near=siteAt(x,y);
      zone=near>=0?names[near]:wards[area(x,y)];
    }else{
      ctx.fillStyle="#142337";ctx.fillRect(0,0,240,160);
      ctx.drawImage(frame("oak",...info.src,false),-cx,-cy);
      zone=info.name;
      if(scene==="hall")place(frame("npc",9,342,16,24,"orange"),2,5);
      if(scene==="prof"){
        place(art("guide"),6,4);
        if(!partner)for(const u of [8,9,10])ctx.drawImage(art("ball"),u*16-cx+1,65-cy,14,14);
        marker(6,2.45);
      }else marker(info.exit[0],info.exit[1]);
    }
    if(partner&&scene!=="bed"){
      const wildPal=monster(partner,false,true,tick%2);
      if(prev[0]!==x||prev[1]!==y)place(wildPal,trail[0]+(prev[0]-trail[0])*p,trail[1]+(prev[1]-trail[1])*p+.1);
      else{
       const side=[[1,0],[-1,0],[0,1],[0,-1]].find(([dx,dy])=>walkable(scene,x+dx,y+dy));
       if(side)place(wildPal,x+side[0],y+side[1]+.1);
      }
    }
    const cycle=outside&&controls.bike(),pose=run&&p<.84?step:1;
    const hero=cycle?frame("p",128+pose*33,42+face*33,32,32,"orange"):frame("p",(run?.running?68:8)+17*pose,42+face*33,16,32,"orange");
    place(hero,a,b);
    if(outside&&grass(x,y))ctx.drawImage(frame("t",120,11,16,6,false),Math.round(a*16)-cx,Math.round(b*16)+10-cy);
    canvas.dataset.tile=x+","+y;canvas.dataset.scene=scene;canvas.dataset.camera=cam.join(",");
    if(zone!==lastZone||caption!==scene){lastZone=zone;caption=scene;controls.zone(zone,scene);}
   }
   if(run||queue.length||held||!controls.reduced())raf=requestAnimationFrame(draw);
 }
 function start(){frameTime=-1;if(!raf)raf=requestAnimationFrame(draw);}
 canvas.onclick=e=>{
    const r=canvas.getBoundingClientRect(),u=Math.floor((240*(e.clientX-r.left)/r.width+cam[0])/16),v=Math.floor((160*(e.clientY-r.top)/r.height+cam[1])/16);
    if(scene!=="field"){
      if(scene==="prof"&&((u===6&&[3,4].includes(v))||(u>=8&&u<=10&&[4,5].includes(v)))){advance();return;}
      if(scene==="hall"&&u===2&&(v===5||v===4)){pathTo(2,5,"mother",true);return;}
      if(scene==="hall"&&u>=9&&v<=3){pathTo(9,3,"upstairs");return;}
      if(scene==="bed"&&u>=7&&v<=3){advance();return;}
      const [ex,ey]=interiors[scene].exit;
      if(u===ex&&v===ey){pathTo(u,v,"exit");return;}
      if(walkable(scene,u,v))pathTo(u,v);
      return;
    }
    const i=siteAt(u,v)!==-1?siteAt(u,v):houseAt(u,v);
    const sign=signposts.findIndex(([a,b])=>u===a&&v===b);
    if(sign!==-1){pathTo(u,v,{sign},true);return;}
    const npc=people.findIndex(([a,b])=>u===a&&(v===b||v===b-1));
    if(i!==-1)go(i);else if(npc!==-1)pathTo(people[npc][0],people[npc][1],{npc},true);
    else if(can(u,v))pathTo(u,v);
 };
 function hold(k){
   if(!controls.active()||!dirs[k])return;
   held=k;queue=[];target=null;face=dirs[k][2];
   if(!run)walk(performance.now());
   else{const [dx,dy]=dirs[k];if(walkable(scene,x+dx,y+dy))queue.push([x+dx,y+dy]);}
   start();
 }
 const release=()=>{held="";};
 window.addEventListener("blur",()=>{release();fast=false;});
 document.addEventListener("close",()=>{requestAnimationFrame(start);},true);
 const keymap={ArrowUp:"up",ArrowDown:"down",ArrowRight:"right",ArrowLeft:"left",w:"up",s:"down",a:"left",d:"right"};
 document.addEventListener("keydown",e=>{
   if(!controls.active()||e.altKey||e.ctrlKey||e.metaKey)return;
   if(e.key==="Shift"||e.key.toLowerCase()==="x"){fast=true;return;}
   const k=keymap[e.key]||keymap[e.key.toLowerCase()];
   if(k){e.preventDefault();if(!e.repeat)hold(k);}
   else if(!e.repeat&&(["e","z"].includes(e.key.toLowerCase())||e.key==="Enter"&&e.target===canvas)){e.preventDefault();interact();}
 });
 document.addEventListener("keyup",e=>{if(e.key==="Shift"||e.key.toLowerCase()==="x")fast=false;if((keymap[e.key]||keymap[e.key.toLowerCase()])===held)release();});
 return {start,go,hold,release,interact,grass:encounterNow,stop,position,advance,checkpoint:()=>({x,y,scene,face}),restore:s=>shift(s.scene,s.x,s.y,[0,1,2,3].includes(s.face)?s.face:0),scene:()=>scene,leave:()=>{if(scene!=="field")pathTo(...interiors[scene].exit,"exit");}};
}

return {source,load,frame,getCanvas,monster,houses,rooms,classroom,encounter,can,siteAt,grass,route,plan,studyCard,lightLinks,scheduleHTML,wild,species,art,fill,mount,area,wards,names,atlas,interiors,camera,walkable,width,height,form,lineages,people,signposts,pickups,patches,houseAt,accessible,sourceRegion,unlockAt,battleWorld,rootFor};
})();
