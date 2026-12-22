
const facades={
 blueLab:["b",560,135,112,78,0],blueHome:["b",395,24,96,57,8],tower:["b",296,126,112,124,0],mart:["b",421,238,64,62,-8],center:["b",502,235,80,70,0],dome:["b",435,130,96,79,-8],
 forge:["b",528,342,112,72,0],sandHome:["b",421,343,80,72,0],brick:["b",579,25,80,56,0],club:["b",620,242,80,71,16]
};
const PAD=40,terrainCache=new Map();
const nativeTile=(name,x,y,w=16,h=16)=>frame(name,x,y,w,h,false);
const surface=(x,y)=>nativeTile("t",x*17+1,y*17+1);
const variety=(x,y)=>Math.abs(Math.imul(314371,x*177+y*13+991))%67;
const sourcePart=(key,x,y,w,h)=>frame(key,x,y,w,h,false);
function defineHouses(){
 for(const r of locations){
  for(const [x,y] of r.rocks||[])r.block.push([x,y,x,y]);
  for(const [j,x,y,name] of r.facades||[]){
   const [key,u,v,w,h,delta]=facades[name];
   const left=x*16+8-w/2+delta;
   r.block.push([Math.floor((left+8)/16),y-Math.ceil(h/16),Math.floor((left+w-8)/16),y-1]);
  }
 }
}
function makeLandscape(i){
 if(terrainCache.has(i))return terrainCache.get(i);
 const region=locations[i],type=region.type;
 const ground=getCanvas((48+2*PAD)*16,(40+2*PAD)*16),ctx=ground.getContext("2d");
 ctx.imageSmoothingEnabled=false;ctx.translate(PAD*16,PAD*16);
 const draw=(im,x,y)=>ctx.drawImage(im,Math.round(x*16),Math.round(y*16));
 function cover(im,x,y,w,h){
  if(w<=0||h<=0)return;ctx.save();ctx.translate(x*16,y*16);ctx.fillStyle=ctx.createPattern(im,"repeat");ctx.fillRect(0,0,w*16,h*16);ctx.restore();
 }
 const full=im=>cover(im,-PAD,-PAD,48+2*PAD,40+2*PAD);
 const stretch=(key,sx,sy,sw,sh,x,y,w,h)=>cover(sourcePart(key,sx,sy,sw,sh),x,y,w,h);
 const pine=nativeTile("museum",8,24,64,64),sea=nativeTile("harbor",8,24,32,32),lawn=nativeTile("trail",104,72);
 const rock=nativeTile("isle",664,504,48,16);
 if(type==="port"){
  full(sea);
  cover(pine,26,-PAD,PAD+22,PAD+5);
  cover(pine,48,4,PAD,13);
  stretch("harbor",696,296,32,64,48,17,PAD,4);
  stretch("harbor",728,360,32,16,48,21,PAD,1);
  stretch("harbor",680,408,48,80,48,24,PAD,5);
  stretch("harbor",344,24,80,16,21,-PAD,5,PAD);
  stretch("harbor",344,632,80,32,21,40,5,PAD);
 }else if(type==="canal"){
  full(sea);cover(pine,48,3,PAD,37+PAD);cover(pine,-PAD,23,48+PAD,17+PAD);
  stretch("city",728,312,32,64,48,18,PAD,4);stretch("city",8,344,16,64,-PAD,20,PAD,4);
  stretch("city",264,632,64,32,16,40,4,PAD);stretch("city",344,24,144,32,21,-PAD,9,PAD);
  cover(rock,-PAD,-PAD,PAD+15,PAD+13);stretch("city",8,24,48,240,-PAD,0,PAD,15);
 }else if(type==="isle"){
  full(rock);cover(nativeTile("isle",8,72,16,48),-PAD,-PAD,PAD+2,PAD*2+40);
  cover(nativeTile("isle",744,600,32,32),0,40,48+PAD,PAD);
  stretch("isle",744,472,32,192,48,28,PAD,12);
 }else if(type==="league"){
  full(pine);stretch("museum",168,632,48,32,10,40,3,PAD);stretch("museum",744,344,16,64,48,20,PAD,4);
 }else if(type==="ice"){
  const snow=nativeTile("ice",8,24,64,32),blue=nativeTile("ice",1104,94,32,32);
  const shelf=nativeTile("ice",200,72,32,16),floor=nativeTile("ice",264,120,16,16);
  const edge=nativeTile("ice",104,136,32,32),icicle=nativeTile("ice",624,168,16,16);
  full(snow);
  for(let x=-PAD;x<48+PAD;x+=2)for(let y=-PAD;y<40+PAD;y+=2){
    if((x<3||x>43||y<4||y>35)&&variety(x,y)%9===1)draw(nativeTile("ice",145,49,30,24),x,y);
  }
  for(const y of [3,35])for(let x=3;x<45;x+=2)if(x!==21&&x!==23)draw(shelf,x,y);
  for(let y=4;y<35;y+=2)if(y!==18&&y!==20){draw(edge,2,y);draw(edge,44,y);}
  for(const [x,y,w,h] of [[7,11,33,2],[8,12,2,15],[35,13,2,18],[4,19,40,2],[22,4,3,32],[8,27,29,2],[25,28,2,2],[34,29,3,2]])cover(floor,x,y,w,h);
  for(const [x,y,w,h] of [[16,22,4,6],[27,15,5,4],[9,30,9,5],[30,19,2,4],[4,15,5,3],[14,5,4,4],[39,5,4,7],[28,30,4,5]]){
   cover(blue,x,y,w,h);
   for(let j=0;j<w;j++)draw(nativeTile("ice",1088,56,16,16),x+j,y);
   for(let j=0;j<w;j+=2)draw(nativeTile("ice",1032,248,j+1<w?32:16,16),x+j,y+h-1);
   draw(nativeTile("ice",1064,232,32,32),x,y+h-2);
  }
  for(const [x,y] of [[6,12],[7,13],[15,20],[38,17],[31,25],[20,26],[26,7],[12,30],[18,24],[14,6],[7,6],[33,25],[27,10],[33,14],[40,28],[20,16]])draw(icicle,x,y);
 }else if(type==="ember"){
  const cliff=nativeTile("ember",1240,24,80,32),ledge=nativeTile("ember",1320,728,48,32);
  const floor=nativeTile("ember",504,360,32,16),stair=nativeTile("ember",472,56,16,32);
  full(cliff);
  for(let y=-12;y<50;y+=3)for(let x=-4;x<57;x+=9)if(variety(x,y)>38)draw(nativeTile("ember",1272,56,64,32),x,y);
  // Every ledge before every floor, or a ledge walls off the ramps and the chapter doors.
  const slabs=[[6,8,35,9],[8,16,5,4],[22,16,4,4],[33,16,5,4],[5,19,38,7],[7,25,33,8],[22,31,4,11]];
  for(const [x,y,w,h] of slabs)cover(ledge,x-.5,y-1,w+1,h+2);
  for(const slab of slabs)cover(floor,...slab);
  for(const x of [9,23,35])for(const dx of [0,1]){draw(stair,x+dx,17);draw(stair,x+dx,18);}
  for(const [a,b,c,d] of region.block.slice(0,8)){
   cover(cliff,a,b,c-a+1,d-b+1);
   for(let j=a;j<=c;j++)draw(nativeTile("ember",1256,1064,16,16),j,b);
  }
  for(const [x,y] of region.rocks)draw(nativeTile("ember",488,40,16,16),x,y);
 }
 if(!region.facades)draw(sourcePart(region.image,8,24,768,640),0,0);
 else for(const [,x,y,name] of region.facades){
  const [f,a,b,w,h,delta]=facades[name],obj=frame(f,a,b,w,h);
  ctx.drawImage(obj,x*16+8+delta-w/2,y*16-h);
 }
 for(const [x,y,w,h] of region.grass){
  const f=type==="ice"?nativeTile("ice",624,168,16,16):type==="ember"?nativeTile("ember",648,568,16,16):surface(7,0);
  cover(f,x,y,w,h);
 }
 terrainCache.set(i,ground);
 if(terrainCache.size>3)terrainCache.delete(terrainCache.keys().next().value);
 return ground;
}
