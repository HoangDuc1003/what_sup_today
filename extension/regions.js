
"use strict";
const {source,load,frame,getCanvas,art,form,wild,lineages}=PayWorld;
const SFX=PayAudio;
let withArt=!!PayMedia.harbor;
const $=s=>document.getElementById(s);
// nodes: where the twelve lessons stand, four per chapter in course order, with the name shown on the map.
// kind, wild: the region's own kind of Pokémon, from common to legendary. No species lives in two regions.
const locations=[
 {
 name:"Xưởng Java",short:"Java",rank:"E",image:"harbor",type:"port",bg:"field",kind:"Nước",wild:[[7,54,60,72,98,116,118,120,129],[8,55,61,73,99,117,119],[9,62,121,134],[130]],node:[48,105],spawn:[24,17],
 sub:"Dựng dịch vụ chuyển tiền",weeks:["Xưởng Java","Kho PostgreSQL","Trạm phân quyền"],
 grass:[[33,9,7,5]],gifts:[[19,9],[30,20],[16,20]],
 npcs:[[23,14,217],[24,10,117],[17,19,192],[36,21,242],[32,18,367]],
 nodes:[[22,19,"Khởi tạo"],[27,19,"Lệnh chuyển"],[34,19,"Hợp đồng HTTP"],[39,20,"CI mỗi PR"],
 [11,9,"Khởi động DB"],[17,9,"Lưu lệnh chờ"],[21,11,"Tương thích API"],[23,8,"Testcontainers"],
 [9,26,"Ranh giới"],[13,28,"Danh tính"],[19,28,"Quyền theo ví"],[19,22,"Chốt v0.0"]],
 doors:[
 [12,18,0,4,1],[9,7,1,4,1],[14,26,2,5,0],[26,7,"prof",-1.9,1.7],[19,18,"home",4,1],[29,18,"shop",4,-.5],
 [15,7,"heal",-1.7,-.8],[19,7,"team",4,.5],[28,25,"arena",4,.5],[22,34,"travel",1,0]],
 open:[[22,0,24,16],[8,7,40,9],[14,10,40,11],[20,12,40,16],[16,15,17,17],[22,17,26,17],[8,15,10,17],[8,18,47,20],[8,21,10,28],[11,26,19,28],[18,21,19,25],[20,21,26,22],[24,23,26,24],[24,25,30,25],[34,21,38,24],[35,25,37,27],[22,28,37,30],[22,31,24,39]],
 block:[[18,14,21,17],[27,14,30,17],[10,17,10,17],[34,18,34,18],[11,21,17,25],[27,21,30,24],[8,24,10,24],[18,24,18,24]]
 },
 {
 name:"Ngân hàng",short:"Ngân hàng",rank:"D",image:"city",type:"canal",bg:"stone",kind:"Điện",wild:[[25,81,100],[26,82,101],[125,135],[145]],node:[50,60],spawn:[23,23],
 sub:"Giữ số dư luôn chính xác",weeks:["Nhà sổ kép","Trạm giao dịch","Kho sự kiện"],
 grass:[[33,3,4,5],[36,25,2,5]],gifts:[[23,6],[24,31],[8,21]],
 npcs:[[17,18,217],[34,22,117],[25,13,242],[13,31,192],[23,9,542]],
 nodes:[[28,15,"Bút toán"],[26,19,"Trừ và cộng"],[35,22,"Lỗi giữa chừng"],[37,18,"Đối soát"],
 [13,20,"Khóa chống lặp"],[10,17,"Mất phản hồi"],[10,23,"Ví nóng"],[10,29,"Đo cách khóa"],
 [22,10,"Lưu sự kiện"],[25,8,"Worker"],[27,12,"Khử trùng"],[32,13,"Chốt v0.1"]],
 doors:[[30,12,0,4,1],[15,18,1,4,0],[17,12,2,4,1],[22,20,"heal",5,0],[31,22,"arena",5,0],[28,29,"shop",4,0],[14,29,"bike",6,0],[10,12,"prof",4,1],[39,11,"team",4,1],[23,29,"journal",4,1],[31,29,"gift",4,1],[20,34,"travel",1,0]],
 open:[[22,0,24,4],[26,0,27,4],[22,5,27,14],[33,3,36,4],[29,5,38,6],[29,7,37,7],[35,8,37,24],[8,12,21,14],[28,12,33,16],[25,15,27,24],[8,15,12,19],[13,18,19,19],[38,11,40,19],[41,18,47,19],[39,20,40,34],[0,20,7,22],[8,20,24,24],[28,22,34,24],[7,23,10,31],[16,25,20,28],[36,25,37,28],[11,29,37,31],[26,32,26,32],[7,33,38,34],[15,35,18,39]],
 block:[[25,5,25,7],[13,14,19,17],[12,24,15,24],[20,25,20,25],[27,21,27,21]]
 },
 {
 name:"Phòng AI",short:"AI",rank:"C",image:"ice",type:"ice",bg:"psychic",kind:"Băng",wild:[[86,90],[87,91],[124,131],[144]],node:[111,48],spawn:[23,20],
 sub:"Huấn luyện mô hình phát hiện rủi ro",weeks:["Trạm dữ liệu","Phòng mô hình","Tháp PyTorch"],
 grass:[[11,15,4,4],[35,21,5,4]],gifts:[[19,11],[12,24],[37,16]],
 npcs:[[21,16,117],[22,23,242],[9,11,192],[34,13,542],[29,20,217]],
 nodes:[[19,16,"Đọc dữ liệu"],[17,20,"Dữ liệu AML"],[20,23,"Chia tập"],[19,28,"Đặc trưng"],
 [12,13,"Ngân sách"],[15,16,"Quy tắc"],[18,13,"Logistic"],[16,9,"Sai và sót"],
 [35,16,"Tensor"],[33,20,"Huấn luyện"],[31,24,"Checkpoint"],[30,29,"Tập giữ kín"]],
 doors:[[23,13,0,5.2,0],[10,11,1,3.7,0],[36,13,2,8,0],[9,27,"shop",4,0],[25,29,"heal",5,0],[36,31,"arena",5,0],[22,34,"travel",1,0]],
 facades:[[0,23,13,"blueLab"],[1,10,11,"blueHome"],[2,36,13,"tower"],[3,9,27,"mart"],[4,25,29,"center"],[5,36,31,"dome"]],
 open:[[4,4,43,34],[21,0,24,39],[0,18,47,21]],
 block:[[4,15,8,17],[16,22,19,27],[27,15,31,18],[30,19,31,22],[9,30,17,34],[39,5,42,11],[14,5,17,8],[28,30,31,34]]
 },
 {
 name:"Xưởng ONNX",short:"ONNX",rank:"B",image:"isle",type:"isle",bg:"waves",kind:"Siêu linh",wild:[[63,79,96,102],[64,80,97,103],[65,122],[150]],node:[162,69],spawn:[26,21],
 sub:"Mang mô hình từ Python vào Java",weeks:["Trạm chuyển đổi","Xưởng tích hợp","Đài vận hành"],
 grass:[[12,16,2,4],[26,16,3,3]],gifts:[[17,15],[22,28],[35,25]],
 npcs:[[17,22,217],[29,25,117],[14,14,192],[34,24,542]],
 nodes:[[22,16,"Hợp đồng vào"],[14,16,"Xuất mô hình"],[14,21,"Chấm trên JVM"],[17,26,"Java và Python"],
 [9,17,"Đặc trưng live"],[10,22,"Nối consumer"],[14,24,"Hàng chờ"],[15,29,"Mô hình hỏng"],
 [30,23,"Chỉ số"],[29,28,"Theo dõi vào"],[33,26,"So hai bản"],[35,30,"Quay lui"]],
 doors:[[25,15,0,4,1],[12,14,1,4,1],[33,24,2,4,1],[18,21,"heal",5,0],[21,27,"shop",4,0],[25,27,"arena",4,1],[10,28,"travel",0,-1]],
 open:[[15,6,18,7],[15,8,16,12],[16,13,16,13],[10,8,11,9],[12,9,14,9],[10,10,10,12],[18,12,18,13],[9,14,18,15],[23,12,23,14],[19,15,28,15],[9,16,15,16],[21,16,28,16],[9,17,13,22],[14,20,15,22],[16,21,28,22],[26,17,28,20],[29,22,31,22],[29,23,30,30],[31,24,36,26],[33,27,34,27],[32,28,33,30],[34,30,36,30],[36,28,36,29],[37,28,37,28],[17,23,19,29],[20,27,28,28],[20,29,20,29],[9,23,11,23],[5,5,5,11],[5,12,7,23],[5,24,15,26],[15,27,15,31],[16,31,19,31],[18,32,19,32],[18,33,21,34],[9,27,11,28]],
 block:[]
 },
 {
 name:"Trạm hiệu năng",short:"Hiệu năng",rank:"A",image:"ember",type:"ember",bg:"canyon",kind:"Lửa",wild:[[4,37,58,77],[5,78,126,136],[6,38,59],[146]],node:[135,105],spawn:[24,21],
 sub:"Đo độ trễ và tìm điểm nghẽn",weeks:["Đài đo tải","Lò tối ưu","Trạm phân tích"],
 grass:[[7,21,5,3],[34,21,5,3]],gifts:[[16,12],[26,31],[39,14]],
 npcs:[[23,14,267],[26,23,117],[12,15,217],[33,16,542]],
 nodes:[[22,15,"Kịch bản đo"],[17,16,"Tạo tải"],[14,13,"Hai đường"],[16,9,"Tái lập"],
 [12,16,"Điểm nghẽn"],[14,20,"Đổi một biến"],[17,23,"Bác bỏ"],[16,28,"Giữ hay bỏ"],
 [30,14,"Đọc codebase"],[34,16,"Giao thay đổi"],[36,20,"Đọc PR"],[40,22,"Sửa ticket"]],
 doors:[[24,13,0,4.8,0],[10,14,1,5,0],[35,14,2,6,0],[11,29,"shop",4,0],[24,30,"heal",5,0],[35,30,"arena",5,0],[23,34,"travel",1,0]],
 rocks:[[7,15],[15,12],[21,15],[20,13],[26,15],[28,12],[36,15],[40,15],[33,20],[7,27],[19,22],[20,22],[27,24]],
 facades:[[0,24,13,"forge"],[1,10,14,"sandHome"],[2,35,14,"brick"],[3,11,29,"club"],[4,24,30,"center"],[5,35,30,"dome"]],
 open:[[6,8,40,16],[8,17,12,19],[22,17,25,19],[33,17,37,19],[5,19,42,25],[7,26,39,32],[22,33,25,39]],
 block:[[13,22,16,25],[29,20,32,23],[18,27,19,32],[28,27,30,32],[17,9,18,13],[29,9,30,12],[37,30,39,31],[7,30,8,32]]
 },
 {
 name:"Học viện",short:"Học viện",rank:"S",image:"museum",type:"league",bg:"summit",kind:"Rồng, hóa thạch",wild:[[138,140,147],[139,141,148],[142,149],[151]],node:[28,32],spawn:[23,19],
 sub:"Phát hành và bảo vệ PayAI",weeks:["Nhà phát hành","Phòng hồ sơ","Đại sảnh bảo vệ"],
 grass:[[32,22,4,3],[7,22,5,3]],gifts:[[23,9],[25,21],[7,29]],
 npcs:[[17,11,217],[12,17,117],[35,19,242],[22,28,192],[14,30,542]],
 nodes:[[15,30,"Đóng gói"],[19,28,"Rà soát"],[25,28,"Khôi phục"],[23,24,"Sự cố"],
 [36,13,"README"],[39,16,"Quay demo"],[35,18,"Hồ sơ"],[37,22,"Phỏng vấn thử"],
 [27,8,"Nâng cấp"],[30,10,"Thiết kế"],[33,14,"Nghiệm thu"],[32,19,"Bảo vệ v1.0"]],
 doors:[[10,31,0,4,1],[33,12,1,4,1],[17,8,2,-2.25,0],[17,17,"arena",5,-2],[17,26,"heal",5,0],[28,19,"shop",4,-.5],[22,34,"travel",1,0]],
 open:[[4,2,11,5],[7,6,11,7],[4,7,6,8],[6,8,24,11],[6,12,8,19],[11,12,11,13],[19,12,19,13],[9,17,20,19],[19,15,19,16],[22,12,25,33],[29,2,37,3],[32,4,37,4],[23,5,37,5],[23,6,24,7],[32,6,39,6],[25,7,39,7],[25,8,31,11],[37,8,39,18],[26,12,36,14],[30,15,36,15],[32,16,36,18],[26,19,38,21],[39,20,39,33],[32,22,36,24],[37,22,38,33],[27,26,35,30],[25,31,36,33],[6,21,12,27],[6,28,7,33],[8,31,12,33],[13,26,21,33],[21,34,23,39]],
 block:[[20,30,20,30]]
 }
];
const tiers=["Thường","Hiếm","Sử thi","Huyền thoại"];
const homeOf=n=>locations.find(r=>r.wild.some(group=>group.includes(n)));
const tierOf=n=>homeOf(n)?.wild.findIndex(group=>group.includes(n))??0;
// The higher a region's rank, the likelier a rare one. Each row adds up to 100.
const odds=i=>[62-7*i,26+i,10+3*i,2+3*i];
function roam(i,skip=[]){
 const pools=locations[i].wild.map(group=>group.filter(n=>!skip.includes(n)));
 let at=Math.random()*odds(i).reduce((sum,v,j)=>sum+(pools[j].length?v:0),0);
 const pool=pools.find((group,j)=>group.length&&(at-=odds(i)[j])<=0);
 return pool?.[Math.floor(Math.random()*pool.length)];
}
const special={shop:"Cửa hàng",home:"Nhà của Hoàng",prof:"Giáo sư An",heal:"Hồi sức",arena:"Đấu trường",travel:"Sang vùng",team:"Đội hình",bike:"Xe đạp",gift:"Quà tặng",journal:"Sổ nhiệm vụ"};
const titleFor=(i,d)=>typeof d[2]==="number"?locations[i].weeks[d[2]]:special[d[2]];
const inside=(rects,x,y)=>rects.some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b);
const patchAt=(r,x,y)=>r.grass.some(([a,b,w,h])=>x>=a&&y>=b&&x<a+w&&y<b+h);
const idOf=(x,y)=>x+48*y;
const vectors={u:[0,-1,1],d:[0,1,0],l:[-1,0,2],r:[1,0,3]};
function checkFloor(i,x,y){
 const l=i===-1?plaza:locations[i];
 return x>=0&&y>=0&&x<48&&y<40&&inside(l.open,x,y)&&!inside(l.block,x,y);
}
function route(i,x,y,tx,ty,near=false){
 const q=[[x,y]],from=new Map([[idOf(x,y),null]]);
 for(const [a,b] of q){
  if(Math.abs(tx-a)+Math.abs(ty-b)<=(near?1:0)){
   const path=[];
   for(let v=[a,b];v&&(v[0]!==x||v[1]!==y);v=from.get(idOf(...v)))path.push(v);
   return path.reverse();
  }
  for(const [dx,dy] of Object.values(vectors)){
   const u=a+dx,v=b+dy,k=idOf(u,v);
   if(!from.has(k)&&checkFloor(i,u,v)){q.push([u,v]);from.set(k,[a,b]);}
  }
 }
 return null;
}
