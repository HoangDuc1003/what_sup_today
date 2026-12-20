// Grouped by week. Shuffle copies of options at encounter time.
const PayQuestions=(`GET /api/status hoạt động bình thường. Mã HTTP nào phù hợp?|200|201|400|409|200 trả kết quả đọc thành công. 201 dành cho tài nguyên mới.
Kiểu nào phù hợp để biểu diễn số VND nguyên trong giới hạn đã quy định?|long có kiểm tra tràn|double|float|int bỏ qua tràn|Số nguyên tránh sai số dấu phẩy động. Vẫn phải giới hạn và kiểm tra phép tính.
Test nào kiểm hợp đồng JSON của controller Spring mà không mở cổng HTTP?|MockMvc|EXPLAIN|JFR|Flyway|MockMvc gửi yêu cầu qua hạ tầng MVC trong môi trường test.
Điều gì giúp dựng lại lược đồ DB từ đầu trong CI?|Migration có phiên bản|Dump trên máy cá nhân|Tạo bảng bằng tay|Tắt kiểm tra schema|Migration lưu thứ tự thay đổi và có thể chạy trên DB sạch.
Muốn kiểm tra hành vi khóa PostgreSQL, nên dùng gì?|PostgreSQL trong Testcontainers|Mock repository|H2 mặc định|Map trong Java|Khóa và isolation phụ thuộc vào engine thật.
Client tra đúng định dạng ID nhưng không tìm thấy lệnh. Mã nào hợp lý?|404|201|401|500|404 chỉ tài nguyên không tồn tại hoặc không được tiết lộ.
A có token hợp lệ nhưng gửi lệnh rút từ ví B. Cần kiểm tra gì?|Quyền của A trên ví B|Token có ký tự số|ID dài bao nhiêu|IP có thuộc công ty|Quyền trên từng đối tượng phải được kiểm tra tại máy chủ.
Thông tin nào phù hợp để nối log các bước xử lý?|Trace ID không chứa dữ liệu cá nhân|Bearer token|Mật khẩu|Toàn bộ hồ sơ khách|Mã truy vết cho phép lần theo yêu cầu mà không lộ bí mật.
JWT có chữ ký hợp lệ nhưng audience thuộc ứng dụng khác. Phải làm gì?|Từ chối token|Chấp nhận vì đã ký|Tin userId trong body|Bỏ qua audience|Audience giới hạn dịch vụ được phép dùng token đó.
Chuyển 30 không phí, hai bút toán đúng là gì?|−30 và +30|−30 và 0|+30 và +30|0 và +30|Mỗi lệnh phải cân bằng riêng trên cùng loại tiền.
Gặp lỗi sau khi trừ và trước khi cộng trong cùng transaction. Kết quả mong muốn?|Rollback toàn bộ|Commit phần đã trừ|Chỉ xóa log|Tự nhân đôi số dư|Tính nguyên tử ngăn trạng thái chỉ một bên được ghi.
Vì sao truy vấn đối soát bắt đầu từ transfers rồi LEFT JOIN entries?|Phát hiện lệnh thiếu cả hai dòng|Tự khóa toàn DB|Tự sửa số dư|Tránh phải lọc trạng thái|INNER JOIN bỏ qua giao dịch không có dòng tương ứng.
Client timeout sau khi server có thể đã commit. Thử lại thế nào?|Cùng khóa và nội dung|Khóa mới mỗi lần|Đổi số tiền|Tự hoàn tiền|Timeout không quyết định được kết quả phía máy chủ.
Hai giao dịch khóa A rồi B và B rồi A. Cách giảm nguy cơ deadlock?|Khóa theo thứ tự ID chung|Tăng số luồng|Thêm cache|Tăng số lần retry vô hạn|Thứ tự thống nhất loại một chu trình chờ tài nguyên.
Ví có 100, 32 lệnh khác khóa cùng rút 10. Tối đa bao nhiêu lệnh thành công khi cấm âm?|10|32|1|11|Kiểm tra và cập nhật phải nguyên tử để không chi vượt số dư.
Ghi outbox lúc nào để tránh mất sự kiện sau commit?|Cùng transaction với sổ cái|Sau khi trả HTTP|Trong RAM trước commit|Theo cron cuối ngày|Trạng thái nghiệp vụ và sự kiện được commit hoặc rollback cùng nhau.
Worker dừng sau xử lý nhưng trước xác nhận. Consumer cần gì?|Khử trùng theo event_id|Xóa toàn bộ hàng chờ|Tắt retry|Chỉ xử lý khi DB rỗng|Sự kiện có thể được phát lại dù lần đầu đã có tác dụng.
Một sự kiện sai schema liên tục làm worker thất bại. Cách phù hợp?|Cách ly sau số lần thử giới hạn|Thử vô hạn|Xóa không ghi dấu|Chặn vĩnh viễn hàng chờ|Khu cách ly giúp điều tra và phát lại có kiểm soát.
Dự báo ở thời điểm t. Cửa sổ lịch sử nào hợp lệ?|[t−1h, t)|[t, t+1h)|Cả ngày chứa t|Cả tập test|Chỉ dùng lịch sử đã biết trước quyết định.
Bộ chuẩn hóa học mean và scale từ đâu?|Chỉ tập train|Toàn bộ dữ liệu|Tập test|Train và test|Fit trên tương lai làm rò rỉ thông tin vào quá trình huấn luyện.
Hai giao dịch trùng timestamp, không có thứ tự tin cậy. Cách tạo đặc trưng?|Chấm cả nhóm rồi cập nhật lịch sử|Sắp theo nhãn|Ưu tiên giao dịch dương|Dùng tổng cuối ngày|Chấm theo nhóm tránh đưa sự kiện đồng thời vào quá khứ giả.
Chọn 20 cảnh báo, có 5 đúng trong tổng 10 ca dương. Recall@20 bằng bao nhiêu?|50%|25%|5%|100%|Recall bằng 5 chia 10. Precision ở đây là 5 chia 20.
Chỉ 0,1% mẫu dương. Luôn đoán âm có accuracy bao nhiêu?|99,9%|0,1%|50%|0%|Accuracy cao vẫn có thể bỏ sót mọi mẫu dương.
Dữ liệu AML tổng hợp cho phép kết luận trực tiếp điều gì?|Hiệu quả trên bộ mô phỏng đã đo|Nhận diện đánh bạc thật|Áp dụng được mọi ngân hàng|Lợi nhuận chắc chắn|Nhãn và miền dữ liệu giới hạn phạm vi kết luận.
BCEWithLogitsLoss nhận đầu vào nào?|Logit thô|Kết quả đã sigmoid|Nhãn dự đoán 0/1|Giá trị đã làm tròn|Hàm loss kết hợp sigmoid với binary cross entropy ổn định số học.
Cần gọi gì để tránh cộng dồn gradient ngoài ý muốn?|optimizer.zero_grad()|model.eval()|model.train()|loss.item()|PyTorch tích lũy gradient qua các lần backward.
Khi đánh giá, thao tác nào xử lý dropout và tắt theo dõi gradient?|eval() cùng inference_mode()|Chỉ eval()|Chỉ zero_grad()|Chỉ train()|Chế độ module và theo dõi gradient là hai cơ chế độc lập.
Số cột giống nhau nhưng điểm Java khác Python rõ rệt. Kiểm tra gì trước?|Thứ tự cột và chuẩn hóa|Tăng RAM|Tăng số epoch|Giảm timeout|Cùng shape không đảm bảo cùng ý nghĩa đặc trưng.
Đánh giá parity nên so gì trên cùng bộ mẫu?|Sai số từng điểm và quyết định tại ngưỡng|Chỉ tên file|Chỉ kích thước file|Chỉ accuracy chung|Điểm gần ngưỡng có thể đổi quyết định dù sai lệch nhỏ.
Giảm chi phí nạp mô hình Java bằng cách nào?|Tái dùng session và đóng tensor đúng lúc|Nạp lại từng giao dịch|Giữ mọi tensor mãi|Chạy GC mỗi lần|Session được khởi tạo có kiểm soát. Tài nguyên native phải được giải phóng.
Suy luận ở chế độ quan sát bị timeout. Nên làm gì?|Đánh dấu chờ chấm lại|Gán rủi ro 0|Đảo giao dịch|Xóa sự kiện|Chưa có điểm khác với đã xác nhận rủi ro thấp.
Lưu nhiều phiên bản chấm điểm cho một event. Khóa nào phù hợp?|event_id và model_version|Chỉ event_id|Chỉ model_version|Giờ hệ thống|Khóa ghép hỗ trợ nhiều phiên bản mà không nhân đôi cùng một phiên bản.
Top 20 toàn ngày được biết chính xác từ khi nào?|Sau khi có đủ dữ liệu ngày|Khi giao dịch đầu tiên đến|Luôn biết từ hôm trước|Sau cảnh báo đầu tiên|Xếp hạng cuối kỳ có thể thay đổi khi giao dịch mới đến.
Nhãn metric nào dễ gây quá nhiều chuỗi dữ liệu?|transaction_id|Loại thao tác|Nhóm mã HTTP|Tên dịch vụ|ID duy nhất tạo cardinality cao, nên để ở trace hoặc log.
Phân phối score thay đổi nhưng chưa có nhãn mới. Có thể khẳng định gì?|Có thay đổi phân phối|Recall chắc chắn giảm|Mô hình chắc chắn tốt hơn|Không cần kiểm tra|Cần nhãn đáng tin và phép đo để kết luận chất lượng thay đổi.
Phiên bản mới cần schema chưa hỗ trợ. Xử lý an toàn nhất?|Giữ bản đang chạy và báo lỗi|Điền mọi cột bằng 0|Ghi đè bản cũ|Xóa hàng đợi|Kiểm tra tương thích trước khi chuyển lưu lượng giúp quay lui.
p99 của độ trễ là 230 ms. Diễn giải gần đúng?|99% mẫu không quá 230 ms|Trung bình là 230 ms|99% mẫu chậm hơn 230 ms|Không có timeout|Phân vị mô tả phân phối trên các mẫu đo được, cần báo lỗi riêng.
k6 báo dropped_iterations. Cần kiểm tra gì?|Tải thực đạt và tài nguyên máy phát|Chỉ điểm mô hình|Màu biểu đồ|Tự coi là API thành công|Lượt không bắt đầu không thể tính là giao dịch thành công.
Mục tiêu tách warm-up khi đo ổn định là gì?|Tránh trộn khởi động với tải ổn định|Loại mọi mẫu chậm|Giảm số giao dịch lỗi|Che thời gian nạp model|Đo cold start riêng khi cần, không tự bỏ các ngoại lệ trong cửa sổ đo.
Muốn biết tác động của index mới. So sánh thế nào?|Đổi index, giữ nguyên tải và dữ liệu|Đổi luôn CPU và pool|Chạy sau với nửa tải|Chỉ xem một truy vấn nhanh nhất|Một biến thay đổi làm kết quả dễ diễn giải hơn.
Batch lớn tăng mẫu/giây nhưng p99 xấu đi. Vì sao?|Tăng thời gian đợi đủ lô|Luôn làm sai nhãn|Luôn giảm số request|Làm mất transaction|Đo thời gian chờ và tính toán riêng để nhìn đúng đánh đổi.
Tăng tốc 1% trong khi dao động giữa các lượt là 4%. Kết luận gì?|Chưa đủ căn cứ|Nhanh hơn chắc chắn|Chậm hơn chắc chắn|Đã tối ưu tối đa|Lặp lại theo cặp và báo mức bất định trước khi kết luận.
Đặc trưng trễ 5 phút tại t. Cửa sổ 60 phút là gì?|[t−65 phút, t−5 phút)|[t−60 phút, t)|[t, t+60 phút)|[t−5 phút, t)|Dịch cả hai biên để giữ nguyên chiều dài cửa sổ.
So chất lượng khi đổi độ trễ đặc trưng, yếu tố nào cần cố định?|ID giao dịch, mô hình và K|Kết quả mong muốn|Số dự đoán đúng|Giá trị từng đặc trưng|Đặc trưng sẽ thay đổi theo độ trễ. Các điều kiện đối chứng phải giữ nguyên.
Replay offline cho biết chắc điều gì?|Kết quả trên thiết lập replay đã ghi|p99 production bất kỳ|Độ mới khoa học|Giá GPU năm tới|Độ trễ thực còn phụ thuộc hạ tầng và tải.
Bằng chứng mạnh nhất rằng backup dùng được?|Restore và đối soát ở DB riêng|File có dung lượng lớn|Lệnh backup đã bắt đầu|Tên file có ngày|Phục hồi và kiểm chứng dữ liệu mới kiểm tra toàn bộ đường khôi phục.
Postmortem nên kết thúc bằng gì?|Hành động có người phụ trách và test|Chỉ nêu người mắc lỗi|Chỉ ảnh màn hình|Xóa log|Theo dõi hành động phòng ngừa giúp giảm nguy cơ tái diễn.
Chạy thử trên máy sạch giúp phát hiện gì?|Phụ thuộc ngầm trên máy dev|Mọi lỗi production|Thị phần sản phẩm|Mức lương mục tiêu|Môi trường sạch kiểm tra tính tái lập của hướng dẫn và gói chạy.
Câu nào thuyết phục hơn trong CV?|p99 trước và sau ở cùng tải kèm log|Nhanh nhất thị trường|Biết mọi framework|Chắc chắn top 1%|Số đo cần có bối cảnh và nguồn kiểm chứng.
Demo ngắn nên thể hiện điểm nào?|Một ca lỗi, khôi phục và đối soát|Đọc tên mọi class|Chỉ lướt giao diện|Liệt kê thư viện|Ca lỗi thể hiện cách hệ thống giữ tính đúng.
Phỏng vấn về GPU nhưng chỉ đo CPU. Trả lời sao?|Nêu giới hạn và thiết kế phép thử GPU|Nhân tốc độ theo số lõi|Khẳng định GPU luôn thắng|Đổi tên số đo|Tách bằng chứng khỏi giả thuyết là kỹ năng thực nghiệm.
Lỗi truy cập chéo ví còn tái hiện. Có nên phát hành?|Hoãn, sửa và thêm test hồi quy|Có nếu p99 thấp|Có nếu đang thiếu thời gian|Tắt log rồi phát hành|Tính đúng và phân quyền là điều kiện phát hành.
Tải tăng 10 lần. Bước đầu để chọn kiến trúc?|Tìm tài nguyên bão hòa và đo lại|Tách mọi lớp thành service|Tăng batch vô hạn|Tắt đối soát|Giải pháp phụ thuộc vào điểm nghẽn và yêu cầu nhất quán.
XP cao chứng minh điều gì?|Tiến độ ghi nhận trong game|Kinh nghiệm production thật|Đảm bảo được tuyển|Đã qua review độc lập|Cần kiểm tra mã, số đo và khả năng tự giải thích để đánh giá năng lực.`).split("\n").map((line,i)=>{
  const [q,answer,b,c,d,why]=line.split("|");
  return {id:"pay-q-"+(i+1),week:1+Math.floor(i/3),site:Math.floor(i/9),q,answer,options:[answer,b,c,d],why};
});
