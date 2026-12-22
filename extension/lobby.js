"use strict";
// The plaza is navigation, not a seventh course. Keep S.area as the selected subject.
let inLobby=false;
const plazaBuildings=[
 // door x,y, source rectangle, horizontal offset from the door, short label
 [8,12,501,234,82,72,0,"Java"],
 [23,13,295,126,114,124,0,"Ngân hàng"],
 [39,12,527,341,114,74,0,"AI"],
 [8,26,394,23,98,58,8,"ONNX"],
 [23,27,434,129,98,81,-8,"Hiệu năng"],
 [39,27,135,337,178,122,0,"Học viện"]
];
const plaza={
 name:"Sảnh trung tâm",type:"plaza",spawn:[8,17],grass:[[1,20,4,3],[43,11,3,3]],gifts:[],
 npcs:[[13,15,217],[34,18,242],[18,25,117],[33,12,192],[12,25,542],[27,23,267]],
 doors:plazaBuildings.map(([x,y,,,w,h,dx],id)=>[x,y,id,h/16+.26,dx/16]),
 open:[[2,7,45,27],[5,5,42,29],[0,15,47,19],[1,20,4,22],[21,29,25,33]],
 block:[[22,14,24,16],[19,15,19,16],[27,15,27,16],[17,19,19,19],[27,19,29,19],
 [14,7,15,12],[30,7,31,10],[2,7,3,12],[0,15,5,15],[42,15,47,15],[12,21,14,21],[31,21,33,21],[35,11,35,11],[4,6,12,6],[34,6,42,6],[5,5,42,5],[13,6,17,6],[29,6,33,6],[6,29,10,29],[37,29,41,29],[14,22,15,27],[29,22,30,27],[5,20,10,20],[35,8,35,11],
 [1,23,4,27],[43,24,45,27],[5,28,7,29],[40,28,43,29]]
};
for(const [x,y,,,w,h,dx] of plazaBuildings){
 const left=x*16+8+dx-w/2;
 plaza.block.push([Math.floor((left+6)/16),y-Math.ceil((h-6)/16),Math.floor((left+w-6)/16),y-1]);
}
const scene=()=>inLobby?plaza:loc();
const plazaLabel=i=>plazaBuildings[i][7];
// Leave enough space above the bank for its label and below the gym for the toolbar.
function lobbyCenter(){
 if(width<700&&narrow())return 15.8;
 const t=defaultScale(),top=height<610?92:height<820?128:146;
 return Math.min(17.9,Math.max(15.8,4.9+(height/2-top)/t));
}
// Keep the first row of signs below the phone HUD and the last row of buildings above the pad.
function portraitOffset(){
 if(width>800||width>=height)return 0;
 const bankTop=height/2-(lobbyCenter()-4.9)*defaultScale()-lift()-32;
 return Math.max(0,(width>680?254:Math.min(299,Math.max(205,height-(short()?445:506))))-bankTop);
}
function enterLobby(returnToDoor=false){
 if(!withArt)return atlas();
 shot=null;stopWalk();closePanel();inLobby=true;zoom=0;
 const door=plaza.doors[S.area];
 [x,y]=returnToDoor?[door[0],door[1]+Number(checkFloor(-1,door[0],door[1]+1))]:plaza.spawn;
 prev=trail=[x-1,y];face=0;stepCount=0;contextKey="";syncPos();resize();hud();
 $("message").classList.remove("on");
 if(!S.calm)$("wash").animate([{opacity:.75},{opacity:0}],{duration:300});
}
function lobbyTags(){
 return plazaBuildings.map((d,j)=>{
  const on=j===S.area&&step()<12,done=S.zoneStep[j];
  return `<button type="button" class="tag campus main ${on?"active":""}" data-action="campus:${j}" aria-label="Bung nhánh ${locations[j].name}, ${done} trên 12 bài" title="${locations[j].sub} · Chương ${j*3+1}–${j*3+3}"><b>${done===12?"✓":zoneNum(j)}</b><span>${d[7]}</span><em>${done}/12</em></button>`;
 }).join("")+`<div id="you" aria-hidden="true"></div>`;
}
// Pressing a building unfolds its branches. Walking through its door leads into the region.
function goCampus(j){
 if(!inLobby||!plaza.doors[j])return;
 const [a,b]=plaza.doors[j];
 closePanel();walkTo(a,b,()=>control("region:"+j));
}
function campusHit(a,b){
 return plazaBuildings.findIndex(([x,y,,,w,h,dx])=>Math.abs(a-x-.5-dx/16)<=w/32&&b>=y-h/16&&b<y+.95);
}
let plazaCache;
function plazaGround(){
 if(plazaCache)return plazaCache;
 const canvas=getCanvas((48+2*PAD)*16,(40+2*PAD)*16),c=canvas.getContext("2d");
 c.imageSmoothingEnabled=false;c.translate(PAD*16,PAD*16);
 const stamp=(tile,x,y)=>c.drawImage(tile,Math.round(16*x),Math.round(16*y));
 const fill=(tile,x,y,w,h)=>{
  c.save();c.translate(16*x,16*y);c.fillStyle=c.createPattern(tile,"repeat");c.fillRect(0,0,w*16,h*16);c.restore();
 };
 const sea=nativeTile("harbor",8,24,32,32),wood=nativeTile("harbor",392,488),sand=nativeTile("harbor",152,456);
 const grass=nativeTile("trail",104,72),tree=frame("green",95,32,32,46),flower=surface(7,2);
 const bush=frame("t",289,0,18,18),fence=nativeTile("museum",72,120);
 const pole=frame("t",374,0,35,52),rock=nativeTile("harbor",80,80,16,16);
 fill(sea,-PAD,-PAD,48+2*PAD,40+2*PAD);
 // Irregular shoreline, a continuous canopy to the north and a ferry pier to the south.
 const bounds=y=>y<0?[-19,68]:y<4?[-10,60]:y<7?[-5,54]:y<13?[-3,50]:y<20?[-6,54]:y<25?[-3,50]:y<29?[0,47]:y<31?[3,45]:y<32?[7,40]:y<33?[16,30]:[1,0];
 function inland(x,y){const [a,b]=bounds(y);return x>=a&&x<=b;}
 const path=(x,y)=>y>=17&&y<=18&&x>=-2&&x<=49
  ||(x===8||x===9||x===38||x===39)&&y>=12&&y<=28
  ||(y===13||y===14)&&x>=8&&x<=39
  ||(y===27||y===28)&&x>=8&&x<=39
  ||(x===22||x===23||x===24)&&y>=12&&y<=32
  ||(x===17||x===18||x===32||x===33)&&y>=13&&y<=28;
 for(let y=-12;y<=32;y++){
  const [l,r]=bounds(y);
  for(let x=l;x<=r;x++){
   const n=variety(x,y),edge=x===l||x===r||!inland(x,y+1);
   const coast=edge||x<l+2||x>r-2||!inland(x,y+2);
   let tile=coast?sand:n%5===0?surface(6,0):grass;
   if(path(x,y)){
    const l=!path(x-1,y),r=!path(x+1,y),u=!path(x,y-1),d=!path(x,y+1);
    tile=(l||r)&&(u||d)?surface(l?1:2,u?2:1):surface(l?1:r?2:u?3:d?4:0,0);
   }
   stamp(tile,x,y);
   if(edge){
    if(!inland(x,y+1))stamp(nativeTile("harbor",168,476),x,y);
    if(x===l)stamp(nativeTile("harbor",132,280),x,y);
    if(x===r)stamp(nativeTile("harbor",316,456),x,y);
   }
  }
 }
 for(let y=-14;y<=6;y+=2)for(let x=-19;x<67;x+=2){
  if(y<2||x<4||x>43||y<=4||x>=13&&x<=17||x>=29&&x<=33)stamp(tree,x,y-1);
 }
 for(const [x,y,w,h] of [[-2,6,3,4],[46,6,2,4],[-5,13,3,2],[49,13,2,2],[0,24,2,2],[44,24,2,2],[14,7,1,3],[30,7,1,2],[14,22,1,3],[29,22,1,3]]){
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)stamp(tree,x+i*2,y+j*1.8-1);
 }
 for(const [a,b,w,h] of plaza.grass)fill(surface(7,0),a,b,w,h);
 for(const [x,y,w] of [[4,12,3],[10,12,3],[19,12,1],[27,12,2],[34,12,3],[41,12,2],[5,26,2],[11,26,2],[19,26,1],[26,26,2],[33,26,2],[43,27,2],[11,19,3],[35,15,3],[14,28,2],[29,28,3],[10,29,4],[34,29,4]]){
  for(let i=0;i<w;i++)stamp(flower,x+i,y);
 }
 for(const [x,y,w] of [[4,6,9],[34,6,9],[5,20,6],[35,11,1],[17,19,3],[27,19,3],[6,29,5],[37,29,5]]){
  for(let i=0;i<w;i++)stamp(bush,x+i-.06,y-.08);
 }
 for(const [x,y,w] of [[0,15,6],[42,15,6],[10,30,10],[27,30,10],[12,21,3],[31,21,3]])fill(fence,x,y,w,1);
 for(const [x,y] of [[-7,8],[53,10],[-5,22],[53,23],[0,31],[46,32],[9,34],[37,35],[17,36],[27,37]])stamp(rock,x,y);
 for(const [x,y] of [[-8,9],[54,12],[-7,25],[50,28],[2,32],[43,33],[12,35],[28,38],[55,24],[-9,20],[58,16],[60,20],[-12,16]])stamp(nativeTile("harbor",64,112),x,y);
 for(let j=-4;j<=4;j++)for(let i=-5;i<=5;i++){
  const r=Math.abs(i)*.84+Math.abs(j);
  if(r<=5.7)stamp(surface(1,16),23+i,16+j);
 }
 for(const [x,y] of [[19,16],[27,16]])stamp(pole,x-.5,y-2.15);
 for(const [x,y] of [[20,14],[26,14],[20,19],[26,19],[11,15],[12,15],[14,16],[15,16],[36,16],[37,16],[11,9],[33,24],[32,23],[12,23],[13,24],[41,14],[4,16]])stamp(flower,x,y);
 fill(wood,21,31,5,11);fill(wood,17,34,13,3);
 for(const [x,y] of [[20,33],[25,33],[16,36],[29,36]])stamp(pole,x,y-2);
 for(const [x,y,sx,sy,w,h,dx] of plazaBuildings){
  const left=x*16+8+dx-w/2,top=y*16-h;
  c.fillStyle="#213f5e42";c.fillRect(left+3,y*16-6,w-5,8);
  c.drawImage(frame("b",sx,sy,w,h),left,top);
 }
 plazaCache=canvas;return canvas;
}
function plazaMotion(ctx,tick){
 const f=frame("b",408+(tick%5)*50,444,42,47);
 ctx.drawImage(f,23*16+8-26,17*16-57,52,58);
 if(S.calm)return;
 for(let i=0;i<30;i++){
  const phase=(tick+i*3)%17;if(phase>4)continue;
  const x=(i%2?-5-i%13:51+i%16)*16,y=(8+i*11%26)*16;
  ctx.fillStyle="#c5faff";ctx.fillRect(x-phase,y,phase*2+1,1);ctx.fillRect(x,y-phase,1,phase*2+1);
 }
}
