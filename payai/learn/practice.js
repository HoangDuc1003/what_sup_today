const PayTopics = ["Status API","PostgreSQL","Wallet access","Rollback","Retry","Outbox","Features","Top K","MLP","ONNX","Scoring","Model A/B","Load test","Index A/B","Cursor","Restore","Portfolio","Capacity"];
function practiceId(e){return e.id;}
function practicePicture(e){
 const topic=PayTopics[e.n-1];
 return {
  trace:`file Đầu vào>java ${topic}>ok Đầu ra`,
  read:`web ${topic}>file Dự đoán>test Chạy thử`,
  explain:`chart ${topic}>user Phản biện>test Đo lại`,
  fault:`bug Lỗi mẫu>test ${topic}>ok Khôi phục`,
  audit:`file ${topic}>chart Đối chứng>ok Kết luận`
 }[e.kind];
}
const PayPractice={
 trace:["Chọn một đầu vào nhỏ.", "Vẽ đường đi qua từng thành phần và ghi trạng thái thay đổi.", "Bước nào có thể thất bại mà người gọi chưa biết?"],
 read:["Đọc mã, che phần kết quả.", "Dự đoán từng giá trị trung gian rồi so với bảng mẫu.", "Đổi một đầu vào. Dòng nào đổi đầu tiên?"],
 explain:["Nêu quyết định đã chọn và một phương án khác.", "Chỉ ra bằng chứng phân biệt hai phương án.", "Khi nào bạn sẽ đổi ý?"],
 fault:["Chạy ca chuẩn trên dữ liệu thử.", "Thay một giả định để tạo lỗi. Ghi trạng thái trước và sau.", "Khôi phục và viết test bắt đúng lỗi đó."],
 audit:["Tự tính kết quả mong đợi ngoài hệ thống.", "Đối chiếu với log và tìm sai lệch đầu tiên.", "Lặp lại từ trạng thái sạch. Có cùng kết quả không?"]
};
