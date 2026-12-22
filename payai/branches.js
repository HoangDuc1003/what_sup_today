"use strict";
// Content and rules of the branch map. Prerequisites are advice: nothing here locks a lesson.
const PayBranches=(()=>{
 const {tasks,weeks}=PayCourse,code=t=>`C${t.n}.${t.i+1}`,index=t=>(t.n-1)*4+t.i;
 const at=c=>{const [n,i]=c.slice(1).split(".");return tasks[(n-1)*4+ +i-1];};
 const regionHook=[
  "Test trên máy bạn xanh hết. Vì sao máy sạch vẫn đỏ?",
  "Bấm chuyển rồi mất mạng. Gửi lại thì bị trừ mấy lần?",
  "1.000 giao dịch, 10 ca gian lận. Đúng 99% mà không bắt được ca nào?",
  "Cùng mô hình, cùng giao dịch, Python báo động còn Java im. Lệch ở đâu?",
  "Trung bình rất nhanh. Vì sao vẫn có khách phải chờ lâu?",
  "Máy trống, 45 phút, một lỗi lạ. Bạn kiểm tra gì trước?"];
 const hook=[
  "Với double, 0,1 + 0,2 ≠ 0,3. Vậy lưu tiền kiểu gì?",
  "DB trống nâng cấp êm. DB đã có ví, thêm một cột NOT NULL thì sao?",
  "Token thật, chữ ký đúng. Vì sao vẫn phải chặn?",
  "IOException văng ra khỏi hàm @Transactional mặc định. Tiền có tự quay lại?",
  "Ví 100.000, hai lệnh 80.000. App đọc số dư, tự trừ rồi ghi đè. Sao cả hai lọt?",
  "Worker xử lý xong nhưng tắt trước khi đánh dấu. Sự kiện mất hay lặp?",
  "Điểm đẹp bất thường: mô hình giỏi hay đã thấy tương lai?",
  "Mỗi ngày chỉ kiểm được 20 cảnh báo. Chọn 20 cái nào?",
  "Chỉ đổi seed mà kết quả đổi theo. Tin lần chạy nào?",
  "Đảo hai cột, mô hình vẫn cho điểm. Ai phát hiện ra?",
  "Mô hình chết giữa lúc chuyển tiền. Tiền dừng hay điểm chờ?",
  "10 điểm đã đến hạn: 8 đúng giờ, 1 trễ, 1 mất. Tỷ lệ là 8/8, 8/9 hay 8/10?",
  "Đặt 1.000 yêu cầu/giây. Máy phát có gửi đủ không?",
  "Sửa xong, p99 giảm 5%. Nhờ bản sửa hay do may?",
  "Đang xem trang 1, cảnh báo mới chen vào. Trang 2 sai thế nào?",
  "Sao lưu lúc 2 giờ, DB hỏng lúc 3 giờ. Mất gì, cứu được gì?",
  "Người lạ chỉ có ba phút. Bằng chứng nào khiến họ tin bạn?",
  "Tải tăng 10 lần. Thứ gì gãy trước, số đo nào cho biết?"];
 // chapter: [[task that carries the needed idea, why], …]. Advice only; nothing is ever locked.
 const needs={2:[["C1.3","lưu lệnh từ POST đã có hợp đồng"]],3:[["C2.3","phân quyền trên truy vấn đọc, ghi thật"]],4:[["C2.1","bút toán gắn với bảng ví và lệnh"]],
  5:[["C4.2","chống lặp phải đếm đúng một cặp bút toán"]],6:[["C5.1","nghiệm thu bằng cách gửi lại cùng khóa"]],8:[["C7.3","dùng tập dữ liệu chia theo thời gian"]],
  9:[["C8.3","so MLP với hồi quy logistic"]],11:[["C6.3","consumer đọc outbox và khử trùng"],["C7.4","đối chiếu đặc trưng với Python"],["C10.3","gọi ONNX trong Java"]],
  12:[["C11.2","đo tỷ lệ có điểm khi chạy hai phiên bản"]],13:[["C11.2","đo API khi có và không có worker"]],14:[["C13.4","so A/B cần mốc đo lặp lại được"]],
  15:[["C11.3","phân trang trên hàng chờ cảnh báo"]],16:[["C3.3","rà soát quyền trước phát hành"],["C11.4","đóng gói và phục hồi worker"]],
  17:[["C15.3","hồ sơ dẫn một PR"],["C16.3","hồ sơ dẫn biên bản phục hồi"]],18:[["C12.4","nghiệm thu quay lui"],["C13.4","nghiệm thu tải"],["C16.4","dùng lại kịch bản sự cố"]]};
 const needTask={"pay-w10-2":["C9.4","bài này xuất mô hình PyTorch đã huấn luyện"]};
 const setup=new Set(["C1.1","C1.4","C2.1","C2.4","C7.1","C9.1","C10.2","C16.1"]);
 const pg="https://www.postgresql.org/docs/current/";
 const special={"pay-w05-3":{
  ask:"Ví có 100.000đ. Hai lệnh 80.000đ khác khóa cùng đến. App đọc số dư, tự trừ rồi ghi đè. Chuyện gì xảy ra?",
  when:"Điều kiện: READ COMMITTED, chưa khóa hàng.",
  options:["Một lệnh bị từ chối","Cả hai thành công, ví còn 20.000đ","Ví âm 60.000đ","PostgreSQL báo deadlock"],right:1,
  told:"Cả hai cùng đọc 100.000 và cùng ghi 20.000. Nhìn số dư thì tưởng đúng, nhưng 160.000đ đã được chấp nhận. Ví chỉ âm khi SQL trừ trực tiếp mà không có điều kiện và không có CHECK.",
  steps:["Mở hai cửa sổ psql. Cả hai chạy BEGIN rồi SELECT balance.","A rồi B chạy UPDATE … SET balance=20000. B phải chờ A.","A COMMIT, rồi B COMMIT. Đếm: mấy lệnh báo UPDATE 1?","Đặt lại 100.000. Cả hai chạy câu UPDATE có điều kiện dưới đây. A COMMIT thì B phải nhận 0 dòng."],
  sql:"UPDATE lab_debit SET balance = balance - 80000\nWHERE id = 1 AND balance >= 80000\nRETURNING balance;",
  pass:"Lần đầu có hai lần UPDATE 1. Lần sau còn 20.000đ và chỉ một lệnh thành công. Sau đó chạy test nhiều luồng: bản sai phải đỏ trước, bản sửa mới xanh.",
  hints:["Lúc B ghi, con số B dùng được đọc từ khi nào?","Tìm khoảng hở giữa SELECT và UPDATE. B có kiểm lại số dư sau khi A commit không?","Gộp kiểm tra và trừ vào một câu UPDATE, hoặc khóa hàng trước khi đọc số dư. Xem số dòng bị tác động.","Trong một transaction: khóa hai ví theo thứ tự ID, kiểm tiền, trừ và cộng, ghi hai bút toán, commit. UPDATE trả 0 dòng thì rollback. Tạo lệnh sau khi đã khóa ví."],
  quiz:"Vì sao số dư 20.000đ chưa chứng minh hệ thống đúng?",
  answer:"Cả hai lệnh cùng đọc số cũ nên cùng ghi 20.000. Phải đếm cả lệnh được chấp nhận và bút toán. Khác khóa thì một lệnh bị từ chối, cùng khóa thì trả về cùng một ID.",
  deep:[["MVCC","Mỗi câu SQL thấy một ảnh chụp dữ liệu, nên đọc không chặn ghi. SELECT thường không giữ chỗ số dư cho bạn.",pg+"mvcc-intro.html"],
   ["Khóa hàng","SELECT … FOR UPDATE bắt lệnh sau chờ tới khi transaction trước kết thúc. Ở READ COMMITTED, nó trả về hàng đã cập nhật.",pg+"explicit-locking.html"],
   ["UPDATE có điều kiện","Chờ xong, PostgreSQL xét lại WHERE trên phiên bản hàng mới. Không đủ tiền thì 0 dòng, và code phải kiểm con số đó.",pg+"transaction-iso.html"],
   ["Deadlock","Hai lệnh giữ khóa bên kia cần, PostgreSQL hủy một bên. Khóa theo cùng thứ tự và lấy khóa đủ mạnh ngay từ đầu.",pg+"explicit-locking.html#LOCKING-DEADLOCKS"],
   ["Idempotency","Chống lặp một ý định. Không thay cho việc chặn hai ý định khác nhau cùng tiêu một số dư.","https://docs.stripe.com/api/idempotent_requests"]]}};
 // s is the saved game: {learning,done,proof}. A lesson ticked before this map existed still counts as known.
 const rep=(s,t)=>s.learning.records[t.id]?.rep;
 const proven=(s,t)=>!!s.proof[index(t)]&&rep(s,t)?.step>0;
 const known=(s,t)=>s.done.has(index(t))||proven(s,t);
 const firm=(s,t)=>proven(s,t)&&rep(s,t).step===4;
 const due=(s,t,day)=>!!rep(s,t)&&PayStudy.dueOn(rep(s,t))<=day;
 const missing=(s,n)=>(needs[n]||[]).filter(([c])=>!known(s,at(c)));
 // At most three ways on, each with its reason: one recall, then chapters whose ground is ready.
 function next(s,day){
  const out=[],late=tasks.filter(t=>due(s,t,day)).sort((a,b)=>PayStudy.dueOn(rep(s,a)).localeCompare(PayStudy.dueOn(rep(s,b))))[0];
  if(late)out.push({action:"again:"+late.id,label:"Nhớ lại "+code(late)+" · "+late.name,why:"Lời mời ôn, một câu"});
  const last=s.learning.recent.find(id=>PayStudy.tasks.has(id)),here=last&&PayStudy.tasks.get(last).n;
  const count=w=>w.rows.filter(t=>known(s,t)).length;
  const open=weeks.filter(w=>count(w)<4&&!missing(s,w.n).length);
  open.sort((a,b)=>(b.n===here)-(a.n===here)||(count(b)>0)-(count(a)>0)||a.n-b.n);
  const used=new Set();
  for(const w of open){
   if(out.length===3)break;
   if(used.has(w.site))continue;
   used.add(w.site);
   const t=w.rows.find(t=>!known(s,t));
   out.push({action:"go:"+t.id,label:hook[w.n-1],why:w.n===here?"Nhánh bạn đang đi · "+code(t):needs[w.n]?"Đã đủ nền từ "+needs[w.n].map(([c])=>c).join(", "):"Bắt đầu được ngay, không cần nền"});
  }
  return out;
 }
 return {regionHook,hook,needs,needTask,setup,special,code,index,at,rep,proven,known,firm,due,missing,next};
})();
