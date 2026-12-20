
"use strict";
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const files=require("../payai/pictures.json"),folder=process.argv[2];
if(!folder)throw Error("Cần đường dẫn thư mục chứa PNG của bạn.");
const pack={};
for(const [id,filename,sha] of files){
 const input=fs.readFileSync(path.join(folder,filename));
 if(crypto.createHash("sha256").update(input).digest("hex")!==sha)throw Error("Khác phiên bản ảnh đã kiểm tra: "+filename);
 pack[id]="data:image/png;base64,"+input.toString("base64");
}
fs.writeFileSync(path.join(__dirname,"../payai/media.local.js"),"const PayMedia="+JSON.stringify(pack)+";\n");
console.log(files.length+" ảnh đã xác minh và nhúng nguyên tệp vào payai/media.local.js.");
