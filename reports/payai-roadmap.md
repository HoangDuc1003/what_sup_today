# PayAI · Từ Payment Core đến AI Systems

**PayAI** · Xây dịch vụ chuyển tiền giả lập, kiểm tính đúng, đưa mô hình vào Java và đo chi phí vận hành. [Vào ứng dụng](../payai/play.html) · [Nghiệm thu](payai-production.md)

## Tự chọn hành trình

Mở vùng, chương hoặc khóa học bất kỳ. Mốc kỹ thuật giúp biết cần gì để thử. Chọn **Đã xong** theo đánh giá cá nhân. Quiz, ghi chú, minh chứng và sáu Boss độc lập với thao tác này.

| Chương | Trọng tâm | Việc cần làm | Kết quả kỹ thuật mong muốn |
|---|---|---|---|
| 1–6 | Payment Core | Xây API chuyển tiền bằng Spring Boot và PostgreSQL. Mỗi bài kiểm chứng một câu hỏi về hệ thống. | Kiểm tra chuyển tiền đồng thời, gửi lại, rollback và đối soát. So sánh thông lượng và p99 của hai cách khóa ở C5.4 rồi chốt v0.1 tại C6.4. |
| 7–8 | Phát hiện giao dịch đáng ngờ | Học Python khi cần đọc dữ liệu. Dùng CS50 AI để xây mô hình đối chứng trên dữ liệu mô phỏng. | Chia dữ liệu theo thời gian, kiểm rò rỉ và so các mô hình trên validation với cùng ngân sách cảnh báo. Giữ kín tập test. |
| 9–18 | Deep Learning và AI Systems | Học lan truyền ngược, thử MLP rồi đưa mô hình vào Java. Đo riêng thời gian chuyển tiền và thời gian chấm điểm. | Tái lập kết quả từ bản sạch, kiểm sai số, độ trễ và phục hồi. Chỉ thử GPU khi phép đo cho thấy cần thiết. |

## Lịch tham khảo 10 tuần

28/12/2026 – 07/03/2027 · **270 giờ**. 72 nhiệm vụ × 3 giờ và 54 giờ thử nghiệm PayAI. Mỗi chương có ba buổi 30 phút để lần theo luồng, dự đoán kết quả và bảo vệ quyết định, cùng hai buổi 45 phút để thử lỗi và đối chiếu. Giữ ngày nghỉ 01/01 và 04–10/02. Học mở rộng tính riêng.

Nếu đi theo thứ tự gợi ý, 90 giờ đầu gồm 45 giờ backend, 27 giờ kiểm chứng hệ thống và 18 giờ thử nghiệm. Các phần [tự kiểm A–G](../docs/payai-80-20.md) đã nằm trong ngân sách. Bạn có thể vào CS50P ngay và quay lại C7.1 để thực hành sau.

### Tuần 1 · 28/12–03/01 · 30 giờ

| Ngày | Gợi ý dự án | Bổ trợ | Tổng |
|---|---|---|---|
| T2 28/12 | [C1.1 Khởi tạo PayAI](#pay-w01-1)<br>[C1.2 Định nghĩa lệnh chuyển tiền](#pay-w01-2) | [Lần theo luồng · C1](#c1) · [Học qua hình](../payai/learn/index.html#trace-1)<br>[Thử tình huống lỗi · C1](#c1) · [Học qua hình](../payai/learn/index.html#fault-1) | 7h15 |
| T3 29/12 | Ôn nhẹ | [Đọc mã và dự đoán · C1](#c1) · [Học qua hình](../payai/learn/index.html#read-1)<br>[Đối chiếu kết quả · C1](#c1) · [Học qua hình](../payai/learn/index.html#audit-1) | 1h15 |
| T4 30/12 | [C1.3 Từ ticket mơ hồ đến hợp đồng HTTP](#pay-w01-3)<br>[C1.4 Thiết lập kiểm tra cho mỗi PR](#pay-w01-4) | [Bảo vệ quyết định · C1](#c1) · [Học qua hình](../payai/learn/index.html#explain-1) | 6h30 |
| T5 31/12 | [C2.1 Khởi động PostgreSQL](#pay-w02-1)<br>[C2.2 Lưu lệnh chờ xử lý](#pay-w02-2) | [Lần theo luồng · C2](#c2) · [Học qua hình](../payai/learn/index.html#trace-2)<br>[Thử tình huống lỗi · C2](#c2) · [Học qua hình](../payai/learn/index.html#fault-2) | 7h15 |
| T6 01/01 | Nghỉ | — | 0h |
| T7 02/01 | [C2.3 Đọc mã và giữ tương thích API](#pay-w02-3)<br>[C2.4 Kiểm thử bằng Testcontainers](#pay-w02-4) | [Đọc mã và dự đoán · C2](#c2) · [Học qua hình](../payai/learn/index.html#read-2) | 6h30 |
| CN 03/01 | Ôn nhẹ | [Bảo vệ quyết định · C2](#c2) · [Học qua hình](../payai/learn/index.html#explain-2)<br>[Đối chiếu kết quả · C2](#c2) · [Học qua hình](../payai/learn/index.html#audit-2) | 1h15 |

### Tuần 2 · 04/01–10/01 · 30 giờ

| Ngày | Gợi ý dự án | Bổ trợ | Tổng |
|---|---|---|---|
| T2 04/01 | [C3.1 Vẽ ranh giới tin cậy](#pay-w03-1)<br>[C3.2 Nhận danh tính từ máy chủ](#pay-w03-2) | [Lần theo luồng · C3](#c3) · [Học qua hình](../payai/learn/index.html#trace-3)<br>[Thử tình huống lỗi · C3](#c3) · [Học qua hình](../payai/learn/index.html#fault-3) | 7h15 |
| T3 05/01 | Ôn nhẹ | [Đọc mã và dự đoán · C3](#c3) · [Học qua hình](../payai/learn/index.html#read-3)<br>[Đối chiếu kết quả · C3](#c3) · [Học qua hình](../payai/learn/index.html#audit-3) | 1h15 |
| T4 06/01 | [C3.3 Giới hạn quyền theo ví](#pay-w03-3)<br>[C3.4 Review thay đổi và chốt v0.0](#pay-w03-4) **+ nghiệm thu** | [Bảo vệ quyết định · C3](#c3) · [Học qua hình](../payai/learn/index.html#explain-3) | 6h30 |
| T5 07/01 | [C4.1 Mô hình hóa bút toán](#pay-w04-1)<br>[C4.2 Trừ và cộng trong một transaction](#pay-w04-2) | [Lần theo luồng · C4](#c4) · [Học qua hình](../payai/learn/index.html#trace-4)<br>[Thử tình huống lỗi · C4](#c4) · [Học qua hình](../payai/learn/index.html#fault-4) | 7h15 |
| T6 08/01 | Ôn nhẹ | [Đọc mã và dự đoán · C4](#c4) · [Học qua hình](../payai/learn/index.html#read-4)<br>[Đối chiếu kết quả · C4](#c4) · [Học qua hình](../payai/learn/index.html#audit-4) | 1h15 |
| T7 09/01 | [C4.3 Mô phỏng lỗi giữa hai lần ghi](#pay-w04-3)<br>[C4.4 Đối soát dữ liệu](#pay-w04-4) | [Bảo vệ quyết định · C4](#c4) · [Học qua hình](../payai/learn/index.html#explain-4) | 6h30 |
| CN 10/01 | Nghỉ | — | 0h |

### Tuần 3 · 11/01–17/01 · 30 giờ

| Ngày | Gợi ý dự án | Bổ trợ | Tổng |
|---|---|---|---|
| T2 11/01 | [C5.1 Định nghĩa khóa chống lặp](#pay-w05-1)<br>[C5.2 Thử mất phản hồi sau commit](#pay-w05-2) | [Lần theo luồng · C5](#c5) · [Học qua hình](../payai/learn/index.html#trace-5)<br>[Thử tình huống lỗi · C5](#c5) · [Học qua hình](../payai/learn/index.html#fault-5) | 7h15 |
| T3 12/01 | Ôn nhẹ | [Đọc mã và dự đoán · C5](#c5) · [Học qua hình](../payai/learn/index.html#read-5)<br>[Đối chiếu kết quả · C5](#c5) · [Học qua hình](../payai/learn/index.html#audit-5) | 1h15 |
| T4 13/01 | [C5.3 Kiểm thử ví nóng](#pay-w05-3)<br>[C5.4 Đo hai cách khóa và chốt retry](#pay-w05-4) | [Bảo vệ quyết định · C5](#c5) · [Học qua hình](../payai/learn/index.html#explain-5) | 6h30 |
| T5 14/01 | [C6.1 Lưu sự kiện cùng giao dịch](#pay-w06-1)<br>[C6.2 Xây worker phát sự kiện](#pay-w06-2) | [Lần theo luồng · C6](#c6) · [Học qua hình](../payai/learn/index.html#trace-6)<br>[Thử tình huống lỗi · C6](#c6) · [Học qua hình](../payai/learn/index.html#fault-6) | 7h15 |
| T6 15/01 | Ôn nhẹ | [Đọc mã và dự đoán · C6](#c6) · [Học qua hình](../payai/learn/index.html#read-6)<br>[Đối chiếu kết quả · C6](#c6) · [Học qua hình](../payai/learn/index.html#audit-6) | 1h15 |
| T7 16/01 | [C6.3 Khử trùng và cô lập lỗi](#pay-w06-3)<br>[C6.4 Chốt bản giao dịch v0.1](#pay-w06-4) **+ nghiệm thu** | [Bảo vệ quyết định · C6](#c6) · [Học qua hình](../payai/learn/index.html#explain-6) | 6h30 |
| CN 17/01 | Nghỉ | — | 0h |

### Tuần 4 · 18/01–24/01 · 30 giờ

| Ngày | Gợi ý dự án | Bổ trợ | Tổng |
|---|---|---|---|
| T2 18/01 | [C7.1 Đọc dữ liệu bằng Python](#pay-w07-1)<br>[C7.2 Hiểu dữ liệu AML tổng hợp](#pay-w07-2) | [Lần theo luồng · C7](#c7) · [Học qua hình](../payai/learn/index.html#trace-7)<br>[Thử tình huống lỗi · C7](#c7) · [Học qua hình](../payai/learn/index.html#fault-7) | 7h15 |
| T3 19/01 | Ôn nhẹ | [Đọc mã và dự đoán · C7](#c7) · [Học qua hình](../payai/learn/index.html#read-7)<br>[Đối chiếu kết quả · C7](#c7) · [Học qua hình](../payai/learn/index.html#audit-7) | 1h15 |
| T4 20/01 | [C7.3 Chia tập theo thời gian](#pay-w07-3)<br>[C7.4 Tạo đặc trưng quá khứ](#pay-w07-4) | [Bảo vệ quyết định · C7](#c7) · [Học qua hình](../payai/learn/index.html#explain-7) | 6h30 |
| T5 21/01 | [C8.1 Đặt ngân sách kiểm tra](#pay-w08-1)<br>[C8.2 So sánh quy tắc đơn giản](#pay-w08-2) | [Lần theo luồng · C8](#c8) · [Học qua hình](../payai/learn/index.html#trace-8)<br>[Thử tình huống lỗi · C8](#c8) · [Học qua hình](../payai/learn/index.html#fault-8) | 7h15 |
| T6 22/01 | Ôn nhẹ | [Đọc mã và dự đoán · C8](#c8) · [Học qua hình](../payai/learn/index.html#read-8)<br>[Đối chiếu kết quả · C8](#c8) · [Học qua hình](../payai/learn/index.html#audit-8) | 1h15 |
| T7 23/01 | [C8.3 Huấn luyện hồi quy logistic](#pay-w08-3)<br>[C8.4 Phân tích cảnh báo sai và bỏ sót](#pay-w08-4) | [Bảo vệ quyết định · C8](#c8) · [Học qua hình](../payai/learn/index.html#explain-8) | 6h30 |
| CN 24/01 | Nghỉ | — | 0h |

### Tuần 5 · 25/01–31/01 · 30 giờ

| Ngày | Gợi ý dự án | Bổ trợ | Tổng |
|---|---|---|---|
| T2 25/01 | [C9.1 Học tensor qua một batch](#pay-w09-1)<br>[C9.2 Viết vòng lặp huấn luyện](#pay-w09-2) | [Lần theo luồng · C9](#c9) · [Học qua hình](../payai/learn/index.html#trace-9)<br>[Thử tình huống lỗi · C9](#c9) · [Học qua hình](../payai/learn/index.html#fault-9) | 7h15 |
| T3 26/01 | Ôn nhẹ | [Đọc mã và dự đoán · C9](#c9) · [Học qua hình](../payai/learn/index.html#read-9)<br>[Đối chiếu kết quả · C9](#c9) · [Học qua hình](../payai/learn/index.html#audit-9) | 1h15 |
| T4 27/01 | [C9.3 Chọn checkpoint](#pay-w09-3)<br>[C9.4 Đánh giá trên tập giữ kín](#pay-w09-4) **+ nghiệm thu** | [Bảo vệ quyết định · C9](#c9) · [Học qua hình](../payai/learn/index.html#explain-9) | 6h30 |
| T5 28/01 | [C10.1 Khóa hợp đồng đầu vào](#pay-w10-1)<br>[C10.2 Xuất mô hình ở chế độ đánh giá](#pay-w10-2) | [Lần theo luồng · C10](#c10) · [Học qua hình](../payai/learn/index.html#trace-10)<br>[Thử tình huống lỗi · C10](#c10) · [Học qua hình](../payai/learn/index.html#fault-10) | 7h15 |
| T6 29/01 | Ôn nhẹ | [Đọc mã và dự đoán · C10](#c10) · [Học qua hình](../payai/learn/index.html#read-10)<br>[Đối chiếu kết quả · C10](#c10) · [Học qua hình](../payai/learn/index.html#audit-10) | 1h15 |
| T7 30/01 | [C10.3 Chấm điểm trên JVM](#pay-w10-3)<br>[C10.4 Đối chiếu Java và Python](#pay-w10-4) | [Bảo vệ quyết định · C10](#c10) · [Học qua hình](../payai/learn/index.html#explain-10) | 6h30 |
| CN 31/01 | Nghỉ | — | 0h |

### Tuần 6 · 01/02–07/02 · 15 giờ

| Ngày | Gợi ý dự án | Bổ trợ | Tổng |
|---|---|---|---|
| T2 01/02 | [C11.1 Tạo đặc trưng trực tuyến](#pay-w11-1)<br>[C11.2 Nối consumer với ONNX](#pay-w11-2) | [Lần theo luồng · C11](#c11) · [Học qua hình](../payai/learn/index.html#trace-11)<br>[Thử tình huống lỗi · C11](#c11) · [Học qua hình](../payai/learn/index.html#fault-11) | 7h15 |
| T3 02/02 | Ôn nhẹ | [Đọc mã và dự đoán · C11](#c11) · [Học qua hình](../payai/learn/index.html#read-11)<br>[Đối chiếu kết quả · C11](#c11) · [Học qua hình](../payai/learn/index.html#audit-11) | 1h15 |
| T4 03/02 | [C11.3 Tạo hàng chờ rà soát](#pay-w11-3)<br>[C11.4 Xử lý khi mô hình hỏng](#pay-w11-4) | [Bảo vệ quyết định · C11](#c11) · [Học qua hình](../payai/learn/index.html#explain-11) | 6h30 |
| T5 04/02 | Nghỉ | — | 0h |
| T6 05/02 | Nghỉ | — | 0h |
| T7 06/02 | Nghỉ | — | 0h |
| CN 07/02 | Nghỉ | — | 0h |

### Tuần 7 · 08/02–14/02 · 15 giờ

| Ngày | Gợi ý dự án | Bổ trợ | Tổng |
|---|---|---|---|
| T2 08/02 | Nghỉ | — | 0h |
| T3 09/02 | Nghỉ | — | 0h |
| T4 10/02 | Nghỉ | — | 0h |
| T5 11/02 | [C12.1 Đặt chỉ số vận hành](#pay-w12-1)<br>[C12.2 Theo dõi chất lượng đầu vào](#pay-w12-2) | [Lần theo luồng · C12](#c12) · [Học qua hình](../payai/learn/index.html#trace-12)<br>[Thử tình huống lỗi · C12](#c12) · [Học qua hình](../payai/learn/index.html#fault-12) | 7h15 |
| T6 12/02 | Ôn nhẹ | [Đọc mã và dự đoán · C12](#c12) · [Học qua hình](../payai/learn/index.html#read-12)<br>[Đối chiếu kết quả · C12](#c12) · [Học qua hình](../payai/learn/index.html#audit-12) | 1h15 |
| T7 13/02 | [C12.3 So sánh hai phiên bản](#pay-w12-3)<br>[C12.4 Diễn tập quay lui](#pay-w12-4) **+ nghiệm thu** | [Bảo vệ quyết định · C12](#c12) · [Học qua hình](../payai/learn/index.html#explain-12) | 6h30 |
| CN 14/02 | Nghỉ | — | 0h |

### Tuần 8 · 15/02–21/02 · 30 giờ

| Ngày | Gợi ý dự án | Bổ trợ | Tổng |
|---|---|---|---|
| T2 15/02 | [C13.1 Chốt kịch bản đo](#pay-w13-1)<br>[C13.2 Tạo tải có tốc độ đến cố định](#pay-w13-2) | [Lần theo luồng · C13](#c13) · [Học qua hình](../payai/learn/index.html#trace-13)<br>[Thử tình huống lỗi · C13](#c13) · [Học qua hình](../payai/learn/index.html#fault-13) | 7h15 |
| T3 16/02 | Ôn nhẹ | [Đọc mã và dự đoán · C13](#c13) · [Học qua hình](../payai/learn/index.html#read-13)<br>[Đối chiếu kết quả · C13](#c13) · [Học qua hình](../payai/learn/index.html#audit-13) | 1h15 |
| T4 17/02 | [C13.3 Đo hai đường xử lý](#pay-w13-3)<br>[C13.4 Tái lập kết quả](#pay-w13-4) | [Bảo vệ quyết định · C13](#c13) · [Học qua hình](../payai/learn/index.html#explain-13) | 6h30 |
| T5 18/02 | [C14.1 Xác định điểm nghẽn](#pay-w14-1)<br>[C14.2 Thay đổi một biến](#pay-w14-2) | [Lần theo luồng · C14](#c14) · [Học qua hình](../payai/learn/index.html#trace-14)<br>[Thử tình huống lỗi · C14](#c14) · [Học qua hình](../payai/learn/index.html#fault-14) | 7h15 |
| T6 19/02 | Ôn nhẹ | [Đọc mã và dự đoán · C14](#c14) · [Học qua hình](../payai/learn/index.html#read-14)<br>[Đối chiếu kết quả · C14](#c14) · [Học qua hình](../payai/learn/index.html#audit-14) | 1h15 |
| T7 20/02 | [C14.3 Thử bác bỏ giả thuyết hiệu năng](#pay-w14-3)<br>[C14.4 Quyết định giữ hay bỏ](#pay-w14-4) | [Bảo vệ quyết định · C14](#c14) · [Học qua hình](../payai/learn/index.html#explain-14) | 6h30 |
| CN 21/02 | Nghỉ | — | 0h |

### Tuần 9 · 22/02–28/02 · 30 giờ

| Ngày | Gợi ý dự án | Bổ trợ | Tổng |
|---|---|---|---|
| T2 22/02 | [C15.1 Đọc codebase và chốt yêu cầu](#pay-w15-1)<br>[C15.2 Giao một thay đổi tương thích](#pay-w15-2) | [Lần theo luồng · C15](#c15) · [Học qua hình](../payai/learn/index.html#trace-15)<br>[Thử tình huống lỗi · C15](#c15) · [Học qua hình](../payai/learn/index.html#fault-15) | 7h15 |
| T3 23/02 | Ôn nhẹ | [Đọc mã và dự đoán · C15](#c15) · [Học qua hình](../payai/learn/index.html#read-15)<br>[Đối chiếu kết quả · C15](#c15) · [Học qua hình](../payai/learn/index.html#audit-15) | 1h15 |
| T4 24/02 | [C15.3 Đọc PR và xử lý phản hồi](#pay-w15-3)<br>[C15.4 Sửa lỗi từ ticket của người khác](#pay-w15-4) **+ nghiệm thu** | [Bảo vệ quyết định · C15](#c15) · [Học qua hình](../payai/learn/index.html#explain-15) | 6h30 |
| T5 25/02 | [C16.1 Đóng gói dịch vụ](#pay-w16-1)<br>[C16.2 Rà soát trước phát hành](#pay-w16-2) | [Lần theo luồng · C16](#c16) · [Học qua hình](../payai/learn/index.html#trace-16)<br>[Thử tình huống lỗi · C16](#c16) · [Học qua hình](../payai/learn/index.html#fault-16) | 7h15 |
| T6 26/02 | Ôn nhẹ | [Đọc mã và dự đoán · C16](#c16) · [Học qua hình](../payai/learn/index.html#read-16)<br>[Đối chiếu kết quả · C16](#c16) · [Học qua hình](../payai/learn/index.html#audit-16) | 1h15 |
| T7 27/02 | [C16.3 Khôi phục dữ liệu](#pay-w16-3)<br>[C16.4 Diễn tập sự cố](#pay-w16-4) | [Bảo vệ quyết định · C16](#c16) · [Học qua hình](../payai/learn/index.html#explain-16) | 6h30 |
| CN 28/02 | Nghỉ | — | 0h |

### Tuần 10 · 01/03–07/03 · 30 giờ

| Ngày | Gợi ý dự án | Bổ trợ | Tổng |
|---|---|---|---|
| T2 01/03 | [C17.1 Viết README cho người review](#pay-w17-1)<br>[C17.2 Quay demo kỹ thuật](#pay-w17-2) | [Lần theo luồng · C17](#c17) · [Học qua hình](../payai/learn/index.html#trace-17)<br>[Thử tình huống lỗi · C17](#c17) · [Học qua hình](../payai/learn/index.html#fault-17) | 7h15 |
| T3 02/03 | Ôn nhẹ | [Đọc mã và dự đoán · C17](#c17) · [Học qua hình](../payai/learn/index.html#read-17)<br>[Đối chiếu kết quả · C17](#c17) · [Học qua hình](../payai/learn/index.html#audit-17) | 1h15 |
| T4 03/03 | [C17.3 Đối chiếu hồ sơ với vị trí](#pay-w17-3)<br>[C17.4 Phỏng vấn thử có câu hỏi bất ngờ](#pay-w17-4) | [Bảo vệ quyết định · C17](#c17) · [Học qua hình](../payai/learn/index.html#explain-17) | 6h30 |
| T5 04/03 | [C18.1 Nâng cấp trên dữ liệu phiên bản cũ](#pay-w18-1)<br>[C18.2 Phỏng vấn thiết kế](#pay-w18-2) | [Lần theo luồng · C18](#c18) · [Học qua hình](../payai/learn/index.html#trace-18)<br>[Thử tình huống lỗi · C18](#c18) · [Học qua hình](../payai/learn/index.html#fault-18) | 7h15 |
| T6 05/03 | Ôn nhẹ | [Đọc mã và dự đoán · C18](#c18) · [Học qua hình](../payai/learn/index.html#read-18)<br>[Đối chiếu kết quả · C18](#c18) · [Học qua hình](../payai/learn/index.html#audit-18) | 1h15 |
| T7 06/03 | [C18.3 Chạy bộ nghiệm thu cuối](#pay-w18-3)<br>[C18.4 Bảo vệ phiên bản v1.0](#pay-w18-4) **+ nghiệm thu** | [Bảo vệ quyết định · C18](#c18) · [Học qua hình](../payai/learn/index.html#explain-18) | 6h30 |
| CN 07/03 | Nghỉ | — | 0h |

## Nghiệm thu trên tab mới

Chọn **Sổ nhiệm vụ → Nghiệm thu**. Chốt một bản ghi sau mỗi ba chương trong thời gian review đã có. [Hướng dẫn đối soát chương 6](payai-ledger.md) · [Đối chiếu tuyển dụng và cách đọc kết quả](payai-production.md). Bài nghiên cứu độ mới dữ liệu ở lịch cũ chuyển thành tùy chọn. Bản lưu cũ giữ mã bài và ghi chú. Nếu đã học chương 15 trước đây, bổ sung bằng chứng phân trang ở mốc 15.

## Sáu mốc nghiệm thu

| Chương | Địa điểm | Thử nghiệm phải giải thích được |
|---|---|---|
| 1–3 | Xưởng Java | CI chạy verify trên PostgreSQL, nâng cấp giữ dữ liệu cũ và từ chối truy cập sai quyền. |
| 4–6 | Ngân hàng | Kiểm tra đủ 2/2 ca lỗi, không ghi trùng, không lệch sổ. Lưu kết quả tranh chấp, số giao dịch thành công/giây và p99 của hai cách khóa. Chạy lại v0.1 từ README. |
| 7–9 | Phòng AI | Chốt lựa chọn trên validation với tối đa 20 cảnh báo/ngày trước khi chấm test. Giải thích ca bỏ sót. |
| 10–12 | Xưởng ONNX | Điểm Python và Java khớp trong ngưỡng. Đếm cả lệnh quá hạn chưa có điểm. Khôi phục worker và đối soát. |
| 13–15 | Trạm hiệu năng | Tái lập phép đo A/B. Phân trang không mất hoặc lặp ID. Sửa một lỗi mới qua PR và phản hồi review. |
| 16–18 | Học viện | Xử lý sự cố do người khác chọn trong 45 phút, báo tác động, phục hồi và đối soát. Bảo vệ số đo từ bản sạch. |

## Đối chiếu lịch cũ và nội dung từng bài

<a id="c1"></a>

### Chương 1 · API chạy được từ máy sạch · Tuần 1 · 28/12–30/12

**Đầu ra** · Bản chạy thử có CI và hợp đồng HTTP.

<a id="pay-w01-1"></a>

- [ ] **28/12 · Khởi tạo PayAI** · `pay-w01-1` · 28/12 cũ → tuần 1 · T2 28/12 · [Học qua hình](../payai/learn/index.html#pay-w01-1)<br>
  Dùng Spring Initializr tạo dự án Java 21, Maven, Web và Validation. Tạo GET /api/status trả về tên dịch vụ và trạng thái.<br>
  **Backend 135′ · Systems 45′** · HTTP 200 cho biết gì khi PostgreSQL chưa khởi động?<br>
  **Tự kiểm** · Chạy mvnw.cmd test rồi mvnw.cmd spring-boot:run. Lưu phản hồi HTTP 200 và một test MockMvc kiểm tra JSON.
<a id="pay-w01-2"></a>

- [ ] **28/12 · Định nghĩa lệnh chuyển tiền** · `pay-w01-2` · 29/12 cũ → tuần 1 · T2 28/12 · [Học qua hình](../payai/learn/index.html#pay-w01-2)<br>
  Viết record TransferRequest gồm from, to, amountMinor và currency. Chỉ hỗ trợ VND nguyên, không dùng double.<br>
  **Backend 135′ · Systems 45′** · Hai lệnh có cùng dữ liệu có luôn là cùng một lần chuyển tiền?<br>
  **Tự kiểm** · Test số âm, 0, tràn số, sai loại tiền và tự chuyển. Nêu giới hạn số tiền và cách xử lý từng lỗi. Tự kiểm A · 10 phút trong buổi này. So sánh hai DTO trùng dữ liệu bằng == và equals, rồi tra lại khóa trong Map.
<a id="pay-w01-3"></a>

- [ ] **30/12 · Từ ticket mơ hồ đến hợp đồng HTTP** · `pay-w01-3` · 30/12 cũ → tuần 1 · T4 30/12 · [Học qua hình](../payai/learn/index.html#pay-w01-3)<br>
  Nhận yêu cầu “chuyển tiền nhanh, báo lỗi dễ hiểu”. Hỏi rõ đơn vị tiền, ai được gửi và kết quả khi nhấn hai lần. Ghi giả định chưa xác nhận. Dựng POST /api/transfers giả lập.<br>
  **Backend 90′ · Systems 90′** · Trường nào bị từ chối trước khi request tới service?<br>
  **Tự kiểm** · Viết ba ví dụ Given/When/Then với JSON hợp lệ, thiếu trường, sai kiểu. Chạy MockMvc kiểm tra 400 và ProblemDetail. Để hành vi retry cho chương 5.
<a id="pay-w01-4"></a>

- [ ] **30/12 · Thiết lập kiểm tra cho mỗi PR** · `pay-w01-4` · 31/12 cũ → tuần 1 · T4 30/12 · [Học qua hình](../payai/learn/index.html#pay-w01-4)<br>
  Chạy ./mvnw verify (Windows dùng mvnw.cmd verify) trên PR. Ghi cách chạy lại và sơ đồ request → service → kho dữ liệu.<br>
  **Backend 90′ · Systems 90′** · Nếu CI bỏ sót test tích hợp thì làm sao phát hiện?<br>
  **Tự kiểm** · Lưu hai lượt CI trước và sau sửa một test đỏ. Từ chương 2 kiểm tra cả báo cáo tích hợp, tránh bỏ sót test.

**Tài liệu** · [Spring • Dịch vụ REST](https://spring.io/guides/gs/rest-service/) · [Spring Boot • Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html) · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html)

<a id="c2"></a>

### Chương 2 · Cơ sở dữ liệu thật trong test · Tuần 1 · 31/12–02/01

**Đầu ra** · Schema có phiên bản và kiểm thử tích hợp.

<a id="pay-w02-1"></a>

- [ ] **31/12 · Khởi động PostgreSQL** · `pay-w02-1` · 04/01 cũ → tuần 1 · T5 31/12 · [Học qua hình](../payai/learn/index.html#pay-w02-1)<br>
  Dùng Compose và Flyway tạo V1 accounts, V2 transfers với khóa ngoại, CHECK và mã tiền. Tách dữ liệu mẫu khỏi migration.<br>
  **Backend 135′ · Systems 45′** · Nâng cấp schema có giữ nguyên ID và số dư cũ?<br>
  **Tự kiểm** · So DB trống lên V2 với V1 đã có ví mẫu lên V2. Đối chiếu schema, ID và số dư cũ. Thử ghi số dư âm.
<a id="pay-w02-2"></a>

- [ ] **31/12 · Lưu lệnh chờ xử lý** · `pay-w02-2` · 05/01 cũ → tuần 1 · T5 31/12 · [Học qua hình](../payai/learn/index.html#pay-w02-2)<br>
  Lưu lệnh ở trạng thái PENDING bằng Spring JDBC. Dùng tham số truy vấn và trả về mã định danh. Chưa thay đổi số dư.<br>
  **Backend 135′ · Systems 45′** · Khi tiến trình khởi động lại, trạng thái nào còn trong DB?<br>
  **Tự kiểm** · Kiểm tra lệnh còn tồn tại sau khi khởi động lại và lệnh sai không tạo bản ghi rác. Tự kiểm B · 15 phút trong buổi này. Lần theo constructor từ service tới repository, thử thiếu một bean trong test và lưu nguyên nhân cùng kết quả sau sửa.
<a id="pay-w02-3"></a>

- [ ] **02/01 · Đọc mã và giữ tương thích API** · `pay-w02-3` · 06/01 cũ → tuần 1 · T7 02/01 · [Học qua hình](../payai/learn/index.html#pay-w02-3)<br>
  Lần theo POST từ controller đến câu SQL. Thêm GET /api/transfers/{id} với DTO riêng. Ghi trường nào thuộc hợp đồng và trường nào có thể đổi. Dùng EXPLAIN (ANALYZE, BUFFERS) trên truy vấn đọc theo ID trước và sau khi thêm dữ liệu giả.<br>
  **Backend 90′ · Systems 90′** · Khi bảng lớn dần, kế hoạch đọc theo ID có chuyển sang dùng chỉ mục?<br>
  **Tự kiểm** · Test 200 và 404. Thêm cột nội bộ rồi chạy lại client cũ và so JSON. Trace phải chỉ đúng nơi đọc DB và nơi chuyển DTO.
<a id="pay-w02-4"></a>

- [ ] **02/01 · Kiểm thử bằng Testcontainers** · `pay-w02-4` · 07/01 cũ → tuần 1 · T7 02/01 · [Học qua hình](../payai/learn/index.html#pay-w02-4)<br>
  Chạy POST → GET trên PostgreSQL Testcontainers trong CI. Cấu hình Failsafe chạy *IT ở integration-test và verify.<br>
  **Backend 90′ · Systems 90′** · Test nào chỉ phát hiện lỗi khi chạy với PostgreSQL thật?<br>
  **Tự kiểm** · Xem target/failsafe-reports có test thật. Cố ý làm sai kỳ vọng để verify thất bại rồi sửa và chạy lại.

**Tài liệu** · [Spring Boot • Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html) · [PostgreSQL • Khóa và deadlock](https://www.postgresql.org/docs/current/explicit-locking.html)

<a id="c3"></a>

### Chương 3 · Xác thực và phân quyền · Tuần 2 · 04/01–06/01

**Đầu ra** · Bộ test chặn truy cập chéo tài khoản.

<a id="pay-w03-1"></a>

- [ ] **04/01 · Vẽ ranh giới tin cậy** · `pay-w03-1` · 11/01 cũ → tuần 2 · T2 04/01 · [Học qua hình](../payai/learn/index.html#pay-w03-1)<br>
  Liệt kê tài sản, người gọi và điểm cần kiểm tra quyền. Chỉ dùng danh tính và số dư giả lập trong môi trường local.<br>
  **Backend 135′ · Systems 45′** · Ai được phép tạo lệnh, ai được phép đọc lại?<br>
  **Tự kiểm** · Viết bảng chủ tài khoản, người khác và khách chưa đăng nhập × tạo lệnh, đọc lệnh. Chốt kết quả mong đợi.
<a id="pay-w03-2"></a>

- [ ] **04/01 · Nhận danh tính từ máy chủ** · `pay-w03-2` · 12/01 cũ → tuần 2 · T2 04/01 · [Học qua hình](../payai/learn/index.html#pay-w03-2)<br>
  Dùng Spring Security Resource Server với issuer thử nghiệm. Kiểm tra chữ ký, issuer, audience và thời hạn, không tin userId do client truyền.<br>
  **Backend 135′ · Systems 45′** · Yêu cầu sai audience dừng ở đâu trong luồng xử lý?<br>
  **Tự kiểm** · Bổ sung test tích hợp cho token hợp lệ, hết hạn và sai audience. Không đưa token hoặc khóa riêng vào repo.
<a id="pay-w03-3"></a>

- [ ] **06/01 · Giới hạn quyền theo ví** · `pay-w03-3` · 13/01 cũ → tuần 2 · T4 06/01 · [Học qua hình](../payai/learn/index.html#pay-w03-3)<br>
  Ràng buộc ví nguồn với principal cho cả truy vấn đọc và ghi, áp dụng ở service. Kiểm tra người nhận tồn tại.<br>
  **Backend 90′ · Systems 90′** · Hai người dùng cùng hỏi một ID có nhìn thấy dữ liệu của nhau?<br>
  **Tự kiểm** · Chạy đủ ma trận quyền. Xác nhận yêu cầu bị chặn không tạo giao dịch và không tiết lộ chủ ví.
<a id="pay-w03-4"></a>

- [ ] **06/01 · Review thay đổi và chốt v0.0** · `pay-w03-4` · 14/01 cũ → tuần 2 · T4 06/01 · [Học qua hình](../payai/learn/index.html#pay-w03-4)<br>
  Dùng 30 phút cuối đọc diff của bạn học hoặc một PR Java công khai đã gộp. Che nhận xét có sẵn. Viết một câu hỏi về tính đúng, một test đề xuất và mức ưu tiên. Không gửi ra ngoài.<br>
  **Backend 90′ · Systems 90′** · Test nào sẽ đỏ nếu bỏ kiểm tra chủ ví?<br>
  **Tự kiểm** · Đối chiếu nhận xét thật. Áp dụng một phát hiện vào test quyền hoặc log của mình. Lưu link diff, điều mình đoán sai, mã truy vết và demo từ máy sạch.

**Tài liệu** · [OWASP • Quyền truy cập từng đối tượng](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) · [Spring Boot • Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html) · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html)

**Nghiệm thu** · CI chạy verify trên PostgreSQL, nâng cấp giữ dữ liệu cũ và từ chối truy cập sai quyền.

<a id="c4"></a>

### Chương 4 · Ghi sổ kép nguyên tử · Tuần 2 · 07/01–09/01

**Đầu ra** · Một giao dịch thành công có hai bút toán cân bằng.

<a id="pay-w04-1"></a>

- [ ] **07/01 · Mô hình hóa bút toán** · `pay-w04-1` · 18/01 cũ → tuần 2 · T5 07/01 · [Học qua hình](../payai/learn/index.html#pay-w04-1)<br>
  Tạo bảng entries bất biến gắn transfer_id, account_id và số tiền có dấu. Tách số dư mở đầu để đối soát.<br>
  **Backend 135′ · Systems 45′** · Một giao dịch thiếu cả hai bút toán có lọt qua đối soát?<br>
  **Tự kiểm** · Viết SQL tìm lệnh đã ghi sổ có số dòng khác hai hoặc tổng khác 0, kể cả lệnh thiếu cả hai dòng.
<a id="pay-w04-2"></a>

- [ ] **07/01 · Trừ và cộng trong một transaction** · `pay-w04-2` · 19/01 cũ → tuần 2 · T5 07/01 · [Học qua hình](../payai/learn/index.html#pay-w04-2)<br>
  Dùng @Transactional. Đặt cả hai lệnh A → B và B → A trong các transaction riêng. Dùng SELECT FOR UPDATE khóa hai ví theo cùng thứ tự ID trước mọi lần ghi khác, kiểm tra số dư rồi ghi sổ kép. So với lịch khóa ngược có thể gây deadlock.<br>
  **Backend 135′ · Systems 45′** · Hai phiên cùng đọc 100 rồi trừ 80. Vì sao số dư cuối 20 vẫn chưa đủ chứng minh đúng?<br>
  **Tự kiểm** · Chuyển 30 từ A=100 sang B=20. Kiểm tra A=70, B=50, tổng 120 và lệnh thiếu tiền không có bút toán. Tự kiểm C · 25 phút trong buổi này. Dùng hai phiên PostgreSQL cùng trừ 80 từ 100. So bản ghi cố định và UPDATE có điều kiện. Chứng minh chỉ một lệnh được ghi sổ.
<a id="pay-w04-3"></a>

- [ ] **09/01 · Mô phỏng lỗi giữa hai lần ghi** · `pay-w04-3` · 20/01 cũ → tuần 2 · T7 09/01 · [Học qua hình](../payai/learn/index.html#pay-w04-3)<br>
  Gọi service qua Spring proxy. Ném IOException sau ghi nợ, trước ghi có. Dự đoán trước, quan sát rồi cấu hình rollback cho lỗi này.<br>
  **Backend 90′ · Systems 90′** · Nếu lỗi xảy ra giữa ghi nợ và ghi có thì transaction nào thực sự rollback?<br>
  **Tự kiểm** · Chạy lại cùng test. Số dư và bút toán phải như cũ. Giải thích khác biệt giữa checked exception và RuntimeException.
<a id="pay-w04-4"></a>

- [ ] **09/01 · Đối soát dữ liệu** · `pay-w04-4` · 21/01 cũ → tuần 2 · T7 09/01 · [Học qua hình](../payai/learn/index.html#pay-w04-4)<br>
  Tính lại số dư từ số dư đầu và bút toán. Viết công cụ chỉ đọc báo cáo sai lệch theo ví và giao dịch.<br>
  **Backend 90′ · Systems 90′** · Có thể lần từ số dư lệch về đúng ví và bút toán nào?<br>
  **Tự kiểm** · Chạy với dữ liệu sạch rồi fixture lệch một đơn vị. Phải định vị được đúng ví và không tự sửa sổ. Tự kiểm D · 15 phút trong buổi này. Nhóm ba bút toán theo ví bằng Stream và so với GROUP BY trong SQL. Giải thích vai trò của List và Map.

**Tài liệu** · [PostgreSQL • Khóa và deadlock](https://www.postgresql.org/docs/current/explicit-locking.html) · [PostgreSQL • Mức cô lập giao dịch](https://www.postgresql.org/docs/current/transaction-iso.html) · [Spring Boot • Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html)

<a id="c5"></a>

### Chương 5 · Gửi lại và tranh chấp đồng thời · Tuần 3 · 11/01–13/01

**Đầu ra** · Chống chi vượt số dư, gửi lại an toàn và so hai cách khóa dưới tải.

<a id="pay-w05-1"></a>

- [ ] **11/01 · Định nghĩa khóa chống lặp** · `pay-w05-1` · 25/01 cũ → tuần 3 · T2 11/01 · [Học qua hình](../payai/learn/index.html#pay-w05-1)<br>
  Ràng buộc duy nhất trên người gửi, loại thao tác và Idempotency-Key. Lưu dấu vân tay nội dung chuẩn hóa và kết quả cùng transaction. Khóa hai ví trước rồi mới tạo lệnh. Ghi vào hợp đồng: lệnh thiếu tiền có giữ khóa hay không.<br>
  **Backend 135′ · Systems 45′** · Ràng buộc nào ngăn hai tiến trình cùng chấp nhận một khóa?<br>
  **Tự kiểm** · Cùng khóa cùng lệnh trả cùng ID. Đổi số tiền trả lỗi xung đột. Hai người dùng khác nhau không nhận kết quả của nhau. Gửi lại khóa của lệnh từng thiếu tiền sau khi nạp thêm, kết quả phải đúng hợp đồng.
<a id="pay-w05-2"></a>

- [ ] **11/01 · Thử mất phản hồi sau commit** · `pay-w05-2` · 26/01 cũ → tuần 3 · T2 11/01 · [Học qua hình](../payai/learn/index.html#pay-w05-2)<br>
  Giả lập mất kết nối sau commit. Gửi lại cùng khóa với số lần thử hữu hạn, backoff và jitter.<br>
  **Backend 135′ · Systems 45′** · Client bị timeout thì dùng dữ liệu nào để biết đã commit?<br>
  **Tự kiểm** · Đếm đúng một lần chuyển tiền và một cặp bút toán. Lưu chuỗi sự kiện phân biệt timeout và rollback.
<a id="pay-w05-3"></a>

- [ ] **13/01 · Kiểm thử ví nóng** · `pay-w05-3` · 27/01 cũ → tuần 3 · T4 13/01 · [Học qua hình](../payai/learn/index.html#pay-w05-3)<br>
  Chạy test trên bản đọc số dư rồi ghi đè trước và lưu kết quả đỏ. Với bản đã khóa ví, thả đồng thời hai lệnh chuyển 80.000 VND từ ví có 100.000 VND, mỗi lệnh một khóa. Lặp trên DB mới với cùng khóa. Sau đó dùng barrier cho 32 luồng cùng rút 10.000 từ 100.000 VND với khóa riêng, khóa chung và chuyển ngược chiều.<br>
  **Backend 90′ · Systems 90′** · Hai lệnh khác khóa tranh một ví khác thế nào với một lệnh gửi hai lần?<br>
  **Tự kiểm** · Bản sai phải đỏ vì nhận nhiều lệnh hơn số tiền có. Bản đã khóa thì hai lệnh khác khóa có một thành công, một từ chối thiếu tiền. Cùng khóa trả cùng ID. Mỗi ca còn 20.000 VND, đúng một cặp bút toán. Với 32 luồng, kỳ vọng 10 lần ghi khi khác khóa, một lần khi trùng. Kiểm tổng tiền, lỗi khóa và timeout.
<a id="pay-w05-4"></a>

- [ ] **13/01 · Đo hai cách khóa và chốt retry** · `pay-w05-4` · 28/01 cũ → tuần 3 · T4 13/01 · [Học qua hình](../payai/learn/index.html#pay-w05-4)<br>
  So khóa bi quan (SELECT FOR UPDATE) với khóa lạc quan (cột version). Nếu xung đột, rollback và thử lại cả transaction có giới hạn. Viết ADR phân biệt lỗi nghiệp vụ, tạm thời và mất phản hồi.<br>
  **Backend 90′ · Systems 90′** · Khóa theo thứ tự ID hay kiểm tra phiên bản có p99 thấp hơn trên cùng tải?<br>
  **Tự kiểm** · Chạy lại C5.3 ít nhất 10 vòng. Mỗi vòng, số thành công, thiếu tiền và hết lượt thử cộng lại phải đủ 32 và sổ phải khớp. Chỉ đòi đúng 10 thành công khi không có lệnh hết lượt. Đo riêng ít nhất sáu cặp A/B sau làm nóng với cùng seed, tải, pool và số dư đủ. Ghi số commit duy nhất/giây, p95, p99, retry, timeout, lỗi và sai lệch. Chỉ so tốc độ khi cả hai đối soát đúng.

**Tài liệu** · [Stripe • Idempotency](https://docs.stripe.com/api/idempotent_requests) · [AWS • Thử lại an toàn](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [PostgreSQL • Khóa và deadlock](https://www.postgresql.org/docs/current/explicit-locking.html) · [PostgreSQL • Mức cô lập giao dịch](https://www.postgresql.org/docs/current/transaction-iso.html) · [Grafana k6 • Ngưỡng kiểm thử](https://grafana.com/docs/k6/latest/using-k6/thresholds/)

<a id="c6"></a>

### Chương 6 · Outbox và nghiệm thu Payment Core · Tuần 3 · 14/01–16/01

**Đầu ra** · Bản v0.1 có thể phát lại sự kiện, đối soát và đo lại trên DB sạch.

<a id="pay-w06-1"></a>

- [ ] **14/01 · Lưu sự kiện cùng giao dịch** · `pay-w06-1` · 01/02 cũ → tuần 3 · T5 14/01 · [Học qua hình](../payai/learn/index.html#pay-w06-1)<br>
  Viết bản ghi TransferPosted trong outbox ngay khi ghi sổ. Dùng event_id và schema_version, chỉ giữ dữ liệu giả cần để đối soát.<br>
  **Backend 135′ · Systems 45′** · Mất kết nối trước commit có để lại sự kiện mồ côi?<br>
  **Tự kiểm** · Kiểm tra rollback không sinh sự kiện và mỗi giao dịch đã commit có đúng một sự kiện nguồn.
<a id="pay-w06-2"></a>

- [ ] **14/01 · Xây worker phát sự kiện** · `pay-w06-2` · 02/02 cũ → tuần 3 · T5 14/01 · [Học qua hình](../payai/learn/index.html#pay-w06-2)<br>
  Nhận theo lô nhỏ từ PostgreSQL: tăng attempt_count, hẹn giờ thử lại và commit trước khi xử lý. Làm xong mới đánh dấu hoàn tất. Quá số lần thử thì cách ly. Tạm dùng consumer nội bộ.<br>
  **Backend 135′ · Systems 45′** · Worker dừng trước lúc xác nhận thì sự kiện nào sẽ xuất hiện lại?<br>
  **Tự kiểm** · Dừng worker sau xử lý trước khi xác nhận. Khởi động lại và chứng minh có thể nhận trùng. Một sự kiện luôn làm worker dừng phải bị cách ly sau đúng số lần thử. Tự kiểm E · 20 phút trong buổi này. Làm đầy hàng đợi hữu hạn. Kiểm sự kiện bị từ chối vẫn chờ xử lý, sau đó thử lại và đối chiếu ID.
<a id="pay-w06-3"></a>

- [ ] **16/01 · Khử trùng và cô lập lỗi** · `pay-w06-3` · 03/02 cũ → tuần 3 · T7 16/01 · [Học qua hình](../payai/learn/index.html#pay-w06-3)<br>
  Ghi dấu event_id cùng kết quả consumer trong một transaction. Cách ly sự kiện sai schema sau số lần thử giới hạn.<br>
  **Backend 90′ · Systems 90′** · Phát lại một lô hai lần có tạo thêm kết quả?<br>
  **Tự kiểm** · Phát lại 100 sự kiện hai lần. Chỉ có 100 kết quả. Một sự kiện sai không cản sự kiện tốt và có thể xử lý lại.
<a id="pay-w06-4"></a>

- [ ] **16/01 · Chốt bản giao dịch v0.1** · `pay-w06-4` · 11/02 cũ → tuần 3 · T7 16/01 · [Học qua hình](../payai/learn/index.html#pay-w06-4)<br>
  Từ hai DB riêng có A=100, B=20, chuyển 30. Lỗi trước commit hoặc mất phản hồi sau commit. Dự đoán rồi retry cùng khóa. Xuất báo cáo bằng test hoặc SQL cho hai ca.<br>
  **Backend 90′ · Systems 90′** · Người khác chạy lại được cả hai ca lỗi và phép đo tải trên DB sạch chưa?<br>
  **Tự kiểm** · Đối chiếu bằng tools/check-payai-ledger.cjs của bộ học. Mỗi ca kết thúc 70/50, hai bút toán, một outbox. Đính kèm kết quả C5.3 và bảng đo C5.4. Dành 30 phút chạy lại v0.1 từ README, ghi rõ ai chạy. Chỉ nghiệm thu v0.1 khi test đồng thời đạt, sai lệch bằng 0 và đã có số đo.

**Tài liệu** · [AWS • Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) · [AWS • Thử lại an toàn](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [Grafana k6 • Ngưỡng kiểm thử](https://grafana.com/docs/k6/latest/using-k6/thresholds/)

**Nghiệm thu** · Kiểm tra đủ 2/2 ca lỗi, không ghi trùng, không lệch sổ. Lưu kết quả tranh chấp, số giao dịch thành công/giây và p99 của hai cách khóa. Chạy lại v0.1 từ README.

<a id="c7"></a>

### Chương 7 · Python và dữ liệu giao dịch · Tuần 4 · 18/01–20/01

**Đầu ra** · Bộ dữ liệu theo thời gian và test chống nhìn trước.

<a id="pay-w07-1"></a>

- [ ] **18/01 · Đọc dữ liệu bằng Python** · `pay-w07-1` · 15/02 cũ → tuần 4 · T2 18/01 · [Học qua hình](../payai/learn/index.html#pay-w07-1)<br>
  Học chọn lọc CS50P về hàm, vòng lặp, ngoại lệ, kiểm thử và tệp. Tạo venv, đọc 20 dòng CSV mô phỏng bằng csv.DictReader, nhóm theo ví với dict và viết pytest.<br>
  **Tự kiểm** · Tính tổng theo tài khoản và đối chiếu bằng SQL. Test dòng thiếu trường và trường số sai kiểu.
<a id="pay-w07-2"></a>

- [ ] **18/01 · Hiểu dữ liệu AML tổng hợp** · `pay-w07-2` · 16/02 cũ → tuần 4 · T2 18/01 · [Học qua hình](../payai/learn/index.html#pay-w07-2)<br>
  Lấy mẫu IBM AML-Data theo điều kiện sử dụng. Ghi nguồn, giấy phép, cột, thời gian, tỷ lệ nhãn và đơn vị tiền.<br>
  **Tự kiểm** · Tạo data card, đếm số nhãn dương theo ngày và kiểm tra trùng dòng. Ghi rõ nhãn rửa tiền mô phỏng. Không suy rộng sang mọi loại gian lận thanh toán.
<a id="pay-w07-3"></a>

- [ ] **20/01 · Chia tập theo thời gian** · `pay-w07-3` · 17/02 cũ → tuần 4 · T4 20/01 · [Học qua hình](../payai/learn/index.html#pay-w07-3)<br>
  Cắt train, validation và test theo mốc ngày tăng dần. Giữ nguyên thứ tự thời gian, tách timestamp trùng cùng phía. Khóa tập test.<br>
  **Tự kiểm** · Lưu mốc cắt và checksum. Kiểm tra không chồng thời gian, đủ hai lớp ở mỗi tập, chỉ fit bộ chuẩn hóa trên train.
<a id="pay-w07-4"></a>

- [ ] **20/01 · Tạo đặc trưng quá khứ** · `pay-w07-4` · 18/02 cũ → tuần 4 · T4 20/01 · [Học qua hình](../payai/learn/index.html#pay-w07-4)<br>
  Tính số giao dịch đi và tổng tiền cùng loại trong 1 giờ trước t, cùng log số tiền hiện tại. Xử lý cả nhóm cùng timestamp rồi mới cập nhật lịch sử.<br>
  **Tự kiểm** · Thêm giao dịch tương lai và thay nhãn. Vector quá khứ phải bất biến. Kiểm tra tay cửa sổ [t−1h, t) bằng 5 dòng.

**Tài liệu** · [Harvard CS50P • Hàm, vòng lặp, ngoại lệ, kiểm thử và tệp](https://cs50.harvard.edu/python/) · [Python • Cú pháp và mô-đun](https://docs.python.org/3/tutorial/) · [IBM • Dữ liệu AML tổng hợp](https://github.com/IBM/AML-Data) · [scikit-learn • Tránh rò rỉ dữ liệu](https://scikit-learn.org/stable/common_pitfalls.html)

<a id="c8"></a>

### Chương 8 · Mô hình đối chứng · Tuần 4 · 21/01–23/01

**Đầu ra** · So sánh phân loại trên dữ liệu lệch lớp với cùng ngân sách cảnh báo.

<a id="pay-w08-1"></a>

- [ ] **21/01 · Đặt ngân sách kiểm tra** · `pay-w08-1` · 22/02 cũ → tuần 4 · T5 21/01 · [Học qua hình](../payai/learn/index.html#pay-w08-1)<br>
  Học phần Learning của CS50 AI về phân loại. Chọn tối đa 20 cảnh báo/ngày. Tính precision@K, recall@K theo ngày, AP và diện tích hình thang dưới đường precision–recall (PR-AUC) trên validation.<br>
  **Tự kiểm** · Với 10 giao dịch, 2 dương và top 3 trúng một, precision là 1/3 và recall là 1/2. Ghi cách xử lý ngày rỗng.
<a id="pay-w08-2"></a>

- [ ] **21/01 · So sánh quy tắc đơn giản** · `pay-w08-2` · 23/02 cũ → tuần 4 · T5 21/01 · [Học qua hình](../payai/learn/index.html#pay-w08-2)<br>
  Xếp hạng theo số tiền trong từng loại tiền hoặc tần suất. Lưu cùng danh sách ID và nhãn để mọi mô hình đánh giá trên cùng mẫu.<br>
  **Tự kiểm** · Báo tỷ lệ dương, AP, số cảnh báo và recall@20 trên validation. Giải thích vì sao accuracy có thể rất cao dù bỏ sót hết.
<a id="pay-w08-3"></a>

- [ ] **23/01 · Huấn luyện hồi quy logistic** · `pay-w08-3` · 24/02 cũ → tuần 4 · T7 23/01 · [Học qua hình](../payai/learn/index.html#pay-w08-3)<br>
  Dùng scikit-learn tạo pipeline chuẩn hóa và LogisticRegression. So với XGBoost trên cùng đặc trưng và mốc chia. Lưu seed, phiên bản và tên cột.<br>
  **Tự kiểm** · So logistic có và không cân bằng lớp với XGBoost. Báo precision, recall, AP, PR-AUC và recall@20 trên validation. Lưu confusion matrix ở ngưỡng chọn từ validation.
<a id="pay-w08-4"></a>

- [ ] **23/01 · Phân tích cảnh báo sai và bỏ sót** · `pay-w08-4` · 25/02 cũ → tuần 4 · T7 23/01 · [Học qua hình](../payai/learn/index.html#pay-w08-4)<br>
  Trên validation, lấy tối đa 10 cảnh báo sai và 10 ca bỏ sót. Ghi số thực có, nhóm nguyên nhân và phân biệt lỗi dữ liệu với giới hạn mô hình.<br>
  **Tự kiểm** · Chọn hai ca để viết test cho dữ liệu đầu vào hoặc xếp hạng. Giữ kín tập test. Đề xuất thay đổi kèm điều kiện bác bỏ.

**Tài liệu** · [Harvard CS50 AI • Learning](https://cs50.harvard.edu/ai/) · [scikit-learn • Average precision](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html) · [scikit-learn • Đường precision–recall](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_curve.html) · [scikit-learn • Tránh rò rỉ dữ liệu](https://scikit-learn.org/stable/common_pitfalls.html) · [XGBoost • Bộ phân loại cho scikit-learn](https://xgboost.readthedocs.io/en/stable/python/sklearn_estimator.html)

<a id="c9"></a>

### Chương 9 · Tự huấn luyện với PyTorch · Tuần 5 · 25/01–27/01

**Đầu ra** · Checkpoint MLP và báo cáo mô hình.

<a id="pay-w09-1"></a>

- [ ] **25/01 · Học tensor qua một batch** · `pay-w09-1` · 01/03 cũ → tuần 5 · T2 25/01 · [Học qua hình](../payai/learn/index.html#pay-w09-1)<br>
  Học phần micrograd của Karpathy. Tự tính một logit và gradient của một trọng số. Chuyển đặc trưng sang float32, dựng Dataset, DataLoader và một lớp Linear rồi so với autograd.<br>
  **Tự kiểm** · Kiểm tra shape, dtype, gradient hữu hạn và kết quả phép nhân trên ví dụ hai đặc trưng.
<a id="pay-w09-2"></a>

- [ ] **25/01 · Viết vòng lặp huấn luyện** · `pay-w09-2` · 02/03 cũ → tuần 5 · T2 25/01 · [Học qua hình](../payai/learn/index.html#pay-w09-2)<br>
  Dựng MLP nhỏ Linear → ReLU → Linear. Dùng BCEWithLogitsLoss, zero_grad, backward, step. Thử học thuộc 32 mẫu đủ hai lớp.<br>
  **Tự kiểm** · Vẽ loss theo epoch. Kiểm tra tham số thực sự thay đổi và giải thích vì sao không sigmoid hai lần.
<a id="pay-w09-3"></a>

- [ ] **27/01 · Chọn checkpoint** · `pay-w09-3` · 03/03 cũ → tuần 5 · T4 27/01 · [Học qua hình](../payai/learn/index.html#pay-w09-3)<br>
  Huấn luyện với ba seed, dừng sớm theo AP validation. Dùng eval và inference_mode khi đánh giá. Lưu state_dict cùng schema.<br>
  **Tự kiểm** · Nạp lại trên CPU, đối chiếu dự đoán. Báo trung bình và khoảng dao động, lưu cả lần kém nhất.
<a id="pay-w09-4"></a>

- [ ] **27/01 · Đánh giá trên tập giữ kín** · `pay-w09-4` · 04/03 cũ → tuần 5 · T4 27/01 · [Học qua hình](../payai/learn/index.html#pay-w09-4)<br>
  Chốt trước múi giờ, xử lý hòa theo ID, tối đa 20 cảnh báo/ngày. So quy tắc, logistic, XGBoost và MLP theo recall@20 trên validation. Nếu hòa ưu tiên đơn giản. Khóa commit và danh sách ID trước khi chấm test một lượt.<br>
  **Tự kiểm** · Lưu AP, recall@20, số ngày không có ca dương, số mẫu theo ngày, sai dương và sai âm. Đối chiếu baseline và giới hạn nhãn AML mô phỏng. MLP ở bài ONNX là mẫu học tích hợp.

**Tài liệu** · [Karpathy • Zero to Hero, micrograd và MLP](https://karpathy.ai/zero-to-hero.html) · [PyTorch • Huấn luyện và đánh giá](https://docs.pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html) · [scikit-learn • Average precision](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html) · [PyTorch • Đọc profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)

**Nghiệm thu** · Chốt lựa chọn trên validation với tối đa 20 cảnh báo/ngày trước khi chấm test. Giải thích ca bỏ sót.

<a id="c10"></a>

### Chương 10 · Chuyển mô hình sang ONNX · Tuần 5 · 28/01–30/01

**Đầu ra** · Cùng một vector cho điểm nhất quán trên Python và JVM.

<a id="pay-w10-1"></a>

- [ ] **28/01 · Khóa hợp đồng đầu vào** · `pay-w10-1` · 08/03 cũ → tuần 5 · T5 28/01 · [Học qua hình](../payai/learn/index.html#pay-w10-1)<br>
  Lưu thứ tự đặc trưng, đơn vị tiền, cách xử lý thiếu, mean, scale và phiên bản. Tạo bộ 100 mẫu gồm biên và trường hợp bình thường.<br>
  **Tự kiểm** · Đảo hai cột phải bị phát hiện. So sánh thủ công một dòng từ giá trị thô đến tensor chuẩn hóa.
<a id="pay-w10-2"></a>

- [ ] **28/01 · Xuất mô hình ở chế độ đánh giá** · `pay-w10-2` · 09/03 cũ → tuần 5 · T5 28/01 · [Học qua hình](../payai/learn/index.html#pay-w10-2)<br>
  Xuất MLP PyTorch sang ONNX, cố định phiên bản opset tương thích. Đưa chuẩn hóa và sigmoid vào đúng một nơi.<br>
  **Tự kiểm** · Đối chiếu PyTorch với ONNX Runtime Python cho 100 mẫu, lưu sai số tuyệt đối lớn nhất và các mẫu sát ngưỡng.
<a id="pay-w10-3"></a>

- [ ] **30/01 · Chấm điểm trên JVM** · `pay-w10-3` · 10/03 cũ → tuần 5 · T7 30/01 · [Học qua hình](../payai/learn/index.html#pay-w10-3)<br>
  Nạp một OrtSession khi ứng dụng khởi động, quản lý vòng đời tensor bằng try-with-resources. Gắn model_version vào kết quả.<br>
  **Tự kiểm** · Chạy 1.000 lần trên CPU. Kiểm tra shape sai trả lỗi rõ ràng và tài nguyên được đóng.
<a id="pay-w10-4"></a>

- [ ] **30/01 · Đối chiếu Java và Python** · `pay-w10-4` · 11/03 cũ → tuần 5 · T7 30/01 · [Học qua hình](../payai/learn/index.html#pay-w10-4)<br>
  Cho Java đọc cùng fixture và so với Python trong CI. Đặt mục tiêu ban đầu max |Δscore| ≤ 10⁻⁵ cho float32.<br>
  **Tự kiểm** · Lưu giá trị thực, kiểm tra cả quyết định đổi phía tại ngưỡng. Nếu sai, định vị ở tiền xử lý, mô hình hay hậu xử lý.

**Tài liệu** · [PyTorch • Xuất ONNX](https://docs.pytorch.org/docs/stable/onnx.html) · [ONNX Runtime • Suy luận trong Java](https://onnxruntime.ai/docs/get-started/with-java.html) · [PyTorch • Huấn luyện và đánh giá](https://docs.pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html)

<a id="c11"></a>

### Chương 11 · Chấm điểm sau khi ghi sổ · Tuần 6 · 01/02–03/02

**Đầu ra** · Chế độ quan sát không can thiệp giao dịch.

<a id="pay-w11-1"></a>

- [ ] **01/02 · Tạo đặc trưng trực tuyến** · `pay-w11-1` · 15/03 cũ → tuần 6 · T2 01/02 · [Học qua hình](../payai/learn/index.html#pay-w11-1)<br>
  Tính lại cửa sổ từ sự kiện, loại bản ghi trùng. Định nghĩa xử lý sự kiện đến muộn và tỷ giá không có trong mô phỏng.<br>
  **Tự kiểm** · So sánh vector với Python trên luồng đảo thứ tự, trùng giờ và giao dịch đầu tiên của ví.
<a id="pay-w11-2"></a>

- [ ] **01/02 · Nối consumer với ONNX** · `pay-w11-2` · 16/03 cũ → tuần 6 · T2 01/02 · [Học qua hình](../payai/learn/index.html#pay-w11-2)<br>
  Ghi risk_scores theo khóa event_id và model_version. Giữ suy luận ngoài transaction ghi sổ. Ghi thời điểm sự kiện, đặc trưng và kết quả.<br>
  **Tự kiểm** · Theo một trace từ API đến điểm. Phát lại sự kiện không tăng số dòng cùng phiên bản.
<a id="pay-w11-3"></a>

- [ ] **03/02 · Tạo hàng chờ rà soát** · `pay-w11-3` · 17/03 cũ → tuần 6 · T4 03/02 · [Học qua hình](../payai/learn/index.html#pay-w11-3)<br>
  Liệt kê cảnh báo top K theo ngày đã kết thúc, giới hạn quyền xem. Phân biệt điểm thời gian thực với xếp hạng cuối ngày.<br>
  **Tự kiểm** · Test đồng điểm với quy tắc phụ cố định. Kiểm tra cảnh báo không tự động khóa ví, đảo tiền hay gắn nhãn người dùng.
<a id="pay-w11-4"></a>

- [ ] **03/02 · Xử lý khi mô hình hỏng** · `pay-w11-4` · 18/03 cũ → tuần 6 · T4 03/02 · [Học qua hình](../payai/learn/index.html#pay-w11-4)<br>
  Thử thiếu tệp, sai schema và quá hạn xử lý. Đưa vào trạng thái chờ chấm lại, có giới hạn hàng đợi và cảnh báo.<br>
  **Tự kiểm** · Tắt mô hình trong lúc chuyển tiền. Khôi phục, xử lý backlog và đối soát. Không gán điểm 0 khi chưa có kết quả.

**Tài liệu** · [ONNX Runtime • Suy luận trong Java](https://onnxruntime.ai/docs/get-started/with-java.html) · [AWS • Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) · [Google SRE • Giám sát dịch vụ](https://sre.google/sre-book/monitoring-distributed-systems/)

<a id="c12"></a>

### Chương 12 · Vận hành phiên bản mô hình · Tuần 7 · 11/02–13/02

**Đầu ra** · Bản v0.2 theo dõi được và có thể quay lui.

<a id="pay-w12-1"></a>

- [ ] **11/02 · Đặt chỉ số vận hành** · `pay-w12-1` · 22/03 cũ → tuần 7 · T5 11/02 · [Học qua hình](../payai/learn/index.html#pay-w12-1)<br>
  Chốt hạn D. Trong nhóm giao dịch đã đến hạn, tính tỷ lệ có điểm trong D trên toàn bộ nhóm. Đếm cả giao dịch chưa có điểm ở mẫu số. Theo dõi tuổi outbox và lỗi.<br>
  **Tự kiểm** · Dừng worker. Với 8 đúng hạn, 1 trễ, 1 mất, kết quả là 80%. Khi chưa có lệnh đến hạn hiển thị chưa đủ dữ liệu. Đối chiếu bằng SQL.
<a id="pay-w12-2"></a>

- [ ] **11/02 · Theo dõi chất lượng đầu vào** · `pay-w12-2` · 23/03 cũ → tuần 7 · T5 11/02 · [Học qua hình](../payai/learn/index.html#pay-w12-2)<br>
  Đo tỷ lệ thiếu và phân phối score theo phiên bản. Mô phỏng thay đổi phân phối số tiền ở một luồng riêng.<br>
  **Tự kiểm** · Chỉ ra thay đổi phân phối. Phân biệt drift với giảm recall khi chưa có nhãn.
<a id="pay-w12-3"></a>

- [ ] **13/02 · So sánh hai phiên bản** · `pay-w12-3` · 24/03 cũ → tuần 7 · T7 13/02 · [Học qua hình](../payai/learn/index.html#pay-w12-3)<br>
  Chạy song song phiên bản A và B trên cùng bản sao sự kiện. Kiểm tra checksum và schema trước khi nạp, giữ A để rollback.<br>
  **Tự kiểm** · So khác biệt điểm và độ trễ. Thử tệp không tương thích, A phải tiếp tục phục vụ.
<a id="pay-w12-4"></a>

- [ ] **13/02 · Diễn tập quay lui** · `pay-w12-4` · 25/03 cũ → tuần 7 · T7 13/02 · [Học qua hình](../payai/learn/index.html#pay-w12-4)<br>
  Viết hướng dẫn phát hiện, tắt B, trở lại A và xử lý lại backlog. Chốt điều kiện rollback trước khi chạy.<br>
  **Tự kiểm** · Đo thời gian khôi phục và số sự kiện còn thiếu. Lưu log xác nhận không ghi lại tiền khi chạy lại mô hình.

**Tài liệu** · [Google SRE • Giám sát dịch vụ](https://sre.google/sre-book/monitoring-distributed-systems/) · [Google SRE • Phân tích sự cố](https://sre.google/sre-book/postmortem-culture/) · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html)

**Nghiệm thu** · Điểm Python và Java khớp trong ngưỡng. Đếm cả lệnh quá hạn chưa có điểm. Khôi phục worker và đối soát.

<a id="c13"></a>

### Chương 13 · Đo hiệu năng khi thêm mô hình · Tuần 8 · 15/02–17/02

**Đầu ra** · Bộ chạy tải k6 tách chi phí API và worker.

<a id="pay-w13-1"></a>

- [ ] **15/02 · Chốt kịch bản đo** · `pay-w13-1` · 29/03 cũ → tuần 8 · T2 15/02 · [Học qua hình](../payai/learn/index.html#pay-w13-1)<br>
  Dùng lại cấu hình và kịch bản chuyển tiền C5.4. Ghi CPU, RAM, JDK, DB, seed, tỷ lệ ví nóng và pool. Đo lại API cùng phiên bản khi tắt worker để làm đối chứng. Tách dữ liệu đo khỏi dữ liệu test ML.<br>
  **Tự kiểm** · Chạy smoke test và đối soát. Chọn ngưỡng p99, lỗi và thời hạn cảnh báo dựa vào lần chạy đầu, ghi rõ là mục tiêu lab.
<a id="pay-w13-2"></a>

- [ ] **15/02 · Tạo tải có tốc độ đến cố định** · `pay-w13-2` · 30/03 cũ → tuần 8 · T2 15/02 · [Học qua hình](../payai/learn/index.html#pay-w13-2)<br>
  Chạy k6 constant-arrival-rate, tách warm-up và retry. Giữ tốc độ, so số VU quá ít với đủ VU. Ghi CPU máy phát, JVM và DB.<br>
  **Tự kiểm** · So số lượt dự kiến, thực chạy, dropped_iterations và commit. Chỉ dùng lượt chuẩn không rớt vòng để so A/B. Nếu quá tải, hạ tốc độ và đo lại.
<a id="pay-w13-3"></a>

- [ ] **17/02 · Đo hai đường xử lý** · `pay-w13-3` · 31/03 cũ → tuần 8 · T4 17/02 · [Học qua hình](../payai/learn/index.html#pay-w13-3)<br>
  Chạy API riêng và API kèm worker với cùng cấu hình. Đo độ trễ client, thời gian chờ chấm điểm và throughput thành công riêng.<br>
  **Tự kiểm** · Lưu p50, p95, p99, lỗi, timeout, CPU và RAM. Không gộp thời gian API với thời gian đến khi có điểm.
<a id="pay-w13-4"></a>

- [ ] **17/02 · Tái lập kết quả** · `pay-w13-4` · 01/04 cũ → tuần 8 · T4 17/02 · [Học qua hình](../payai/learn/index.html#pay-w13-4)<br>
  Chạy ít nhất ba lượt đo mỗi cấu hình, ghi thời lượng và số mẫu. Báo median p99 từng lượt cùng khoảng dao động.<br>
  **Tự kiểm** · Giữ log thô và cờ cấu hình. Kiểm tra đối soát và đặt k6 thresholds khiến CI báo lỗi khi vi phạm.

**Tài liệu** · [Grafana k6 • Ngưỡng kiểm thử](https://grafana.com/docs/k6/latest/using-k6/thresholds/) · [Google SRE • Giám sát dịch vụ](https://sre.google/sre-book/monitoring-distributed-systems/)

<a id="c14"></a>

### Chương 14 · Tối ưu có đối chứng · Tuần 8 · 18/02–20/02

**Đầu ra** · Một thay đổi có số đo trước và sau.

<a id="pay-w14-1"></a>

- [ ] **18/02 · Xác định điểm nghẽn** · `pay-w14-1` · 05/04 cũ → tuần 8 · T5 18/02 · [Học qua hình](../payai/learn/index.html#pay-w14-1)<br>
  Lấy JFR và EXPLAIN ANALYZE trên dữ liệu thử. Đo thời gian preprocessing và suy luận riêng. Chỉ chọn một điểm nóng.<br>
  **Tự kiểm** · Lưu trace và giả thuyết có thể sai. Giải thích chỉ số nào sẽ thay đổi nếu giả thuyết đúng. Tự kiểm F · 15 phút trong buổi này. Dùng cùng bản JFR để so mẫu cấp phát và heap sau GC. Nêu dữ kiện còn thiếu trước khi kết luận rò rỉ.
<a id="pay-w14-2"></a>

- [ ] **18/02 · Thay đổi một biến** · `pay-w14-2` · 06/04 cũ → tuần 8 · T5 18/02 · [Học qua hình](../payai/learn/index.html#pay-w14-2)<br>
  Thử index cho truy vấn cửa sổ hoặc tái sử dụng vùng đệm phù hợp với trace. Giữ nguyên tải, dữ liệu và phần cứng.<br>
  **Tự kiểm** · Chạy A/B theo thứ tự xen kẽ, ít nhất sáu cặp. Ghi tác động đến p99, CPU, RAM và số lỗi.
<a id="pay-w14-3"></a>

- [ ] **20/02 · Thử bác bỏ giả thuyết hiệu năng** · `pay-w14-3` · 07/04 cũ → tuần 8 · T7 20/02 · [Học qua hình](../payai/learn/index.html#pay-w14-3)<br>
  Dùng lại kịch bản A/B, thay phân bố ví nóng. Dự đoán điểm nghẽn có dịch chuyển không rồi đối chiếu trace với p99.<br>
  **Tự kiểm** · Loại lượt máy phát quá tải. Kiểm tra số dư, điểm và lỗi. Chỉ thử gom lô thay cho bài này nếu suy luận là nút thắt.
<a id="pay-w14-4"></a>

- [ ] **20/02 · Quyết định giữ hay bỏ** · `pay-w14-4` · 08/04 cũ → tuần 8 · T7 20/02 · [Học qua hình](../payai/learn/index.html#pay-w14-4)<br>
  Tổng hợp bảng kết quả, đối soát số dư và parity. Nếu không vượt dao động tự nhiên hoặc tăng lỗi, quay lại bản cũ.<br>
  **Tự kiểm** · Viết ADR một trang với lệnh chạy lại. Nếu tính toán là điểm nghẽn, đọc chọn lọc phần Systems của Stanford CS336 rồi so CPU/GPU cùng batch, tính cả thời gian truyền dữ liệu. Nếu không, dừng ở tối ưu CPU hoặc DB.

**Tài liệu** · [PyTorch • Đọc profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html) · [PostgreSQL • Khóa và deadlock](https://www.postgresql.org/docs/current/explicit-locking.html) · [Grafana k6 • Ngưỡng kiểm thử](https://grafana.com/docs/k6/latest/using-k6/thresholds/) · [Stanford CS336 • Systems, đọc chọn lọc](https://cs336.stanford.edu/spring2025/)

<a id="c15"></a>

### Chương 15 · Giao tính năng trên mã có sẵn · Tuần 9 · 22/02–24/02

**Đầu ra** · PR phân trang tương thích và một ticket sửa lỗi độc lập.

<a id="pay-w15-1"></a>

- [ ] **22/02 · Đọc codebase và chốt yêu cầu** · `pay-w15-1` · 12/04 cũ → tuần 9 · T2 22/02 · [Học qua hình](../payai/learn/index.html#pay-w15-1)<br>
  Nhận ticket “mở trang sau bị lặp cảnh báo”. Trên phiên bản chương 12, lần từ API tới SQL, chốt thứ tự khi bằng điểm và hành vi khi có điểm đến muộn. Ghi điều chưa rõ trước khi sửa.<br>
  **Tự kiểm** · Dùng 5 dòng, mỗi trang 2 dòng, có hai điểm bằng nhau sát ranh giới. Tạo test tái hiện thiếu hoặc trùng khi chèn một điểm mới giữa hai lần đọc. Nếu chưa có phân trang, dựng ca kiểm thử hợp đồng trước.
<a id="pay-w15-2"></a>

- [ ] **22/02 · Giao một thay đổi tương thích** · `pay-w15-2` · 13/04 cũ → tuần 9 · T2 22/02 · [Học qua hình](../payai/learn/index.html#pay-w15-2)<br>
  Phân trang trên một lượt xếp hạng ngày đã cố định. Dùng thứ tự điểm giảm, ID tăng và con trỏ gắn với phiên bản lượt chạy. Giữ cách gọi cũ trong thời gian chuyển đổi.<br>
  **Tự kiểm** · Đọc hết các trang phải trả đúng tập ID, mỗi ID một lần. Kiểm tra trang rỗng, điểm bằng nhau, sai phiên bản và quyền đọc. Ghi cách trở lại API cũ. Tự kiểm G · 20 phút trong buổi này. Đếm câu SQL cho một trang 2 và 20 cảnh báo. Loại truy vấn theo từng dòng, kiểm lại thứ tự ID và quyền đọc.
<a id="pay-w15-3"></a>

- [ ] **24/02 · Đọc PR và xử lý phản hồi** · `pay-w15-3` · 14/04 cũ → tuần 9 · T4 24/02 · [Học qua hình](../payai/learn/index.html#pay-w15-3)<br>
  Viết PR ngắn cho thay đổi phân trang. Nhờ bạn học đổi vai review. Trong phiên cuối, tự đánh giá lại nếu không có bạn và ghi rõ giới hạn. Dùng lại kịch bản k6 thay cho một báo cáo mới.<br>
  **Tự kiểm** · So p99, lỗi và kế hoạch truy vấn ở cùng tải. Ghi một phản biện, lý do chấp nhận hoặc bác bỏ, commit sửa và test. Tách số liệu lab khỏi dự đoán khi tải tăng.
<a id="pay-w15-4"></a>

- [ ] **24/02 · Sửa lỗi từ ticket của người khác** · `pay-w15-4` · 15/04 cũ → tuần 9 · T4 24/02 · [Học qua hình](../payai/learn/index.html#pay-w15-4)<br>
  Nhờ bạn giao một lỗi mới chỉ có triệu chứng và tiêu chí chấp nhận. Tái hiện trên nhánh riêng, viết test đỏ, sửa nhỏ nhất, mở PR. Giới hạn ba giờ.<br>
  **Tự kiểm** · Đính kèm lệnh, log đỏ và xanh, rủi ro và phản hồi review. Nếu tự tạo lỗi, ghi rõ chưa được đánh giá độc lập.

**Tài liệu** · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html) · [PostgreSQL • Khóa và deadlock](https://www.postgresql.org/docs/current/explicit-locking.html) · [Grafana k6 • Ngưỡng kiểm thử](https://grafana.com/docs/k6/latest/using-k6/thresholds/)

**Nghiệm thu** · Tái lập phép đo A/B. Phân trang không mất hoặc lặp ID. Sửa một lỗi mới qua PR và phản hồi review.

<a id="c16"></a>

### Chương 16 · Phát hành an toàn · Tuần 9 · 25/02–27/02

**Đầu ra** · Gói chạy local có hướng dẫn khôi phục.

<a id="pay-w16-1"></a>

- [ ] **25/02 · Đóng gói dịch vụ** · `pay-w16-1` · 19/04 cũ → tuần 9 · T5 25/02 · [Học qua hình](../payai/learn/index.html#pay-w16-1)<br>
  Dựng Compose gồm API, PostgreSQL và worker. Chạy không phải root, cấu hình bằng biến môi trường, chỉ mở cổng local cần thiết.<br>
  **Tự kiểm** · Tạo DB trống, chạy migration, health check và smoke test. Thử thiếu cấu hình để thấy thông báo rõ.
<a id="pay-w16-2"></a>

- [ ] **25/02 · Rà soát trước phát hành** · `pay-w16-2` · 20/04 cũ → tuần 9 · T5 25/02 · [Học qua hình](../payai/learn/index.html#pay-w16-2)<br>
  Kiểm tra quyền, log, giới hạn tài nguyên, dependency và dữ liệu trong image. Đảm bảo bộ mẫu có quyền phân phối.<br>
  **Tự kiểm** · Lưu checklist và xử lý lỗi nghiêm trọng. Kiểm tra không có bí mật hoặc giao dịch thật trong lịch sử công khai.
<a id="pay-w16-3"></a>

- [ ] **27/02 · Khôi phục dữ liệu** · `pay-w16-3` · 21/04 cũ → tuần 9 · T7 27/02 · [Học qua hình](../payai/learn/index.html#pay-w16-3)<br>
  Sao lưu DB mô phỏng, phục hồi vào DB mới, kiểm tra schema, sổ cái, outbox và risk_scores trước khi mở dịch vụ.<br>
  **Tự kiểm** · Đo thời gian phục hồi, số bản ghi mất theo mốc sao lưu và kết quả đối soát. Không thử trên dữ liệu thật.
<a id="pay-w16-4"></a>

- [ ] **27/02 · Diễn tập sự cố** · `pay-w16-4` · 22/04 cũ → tuần 9 · T7 27/02 · [Học qua hình](../payai/learn/index.html#pay-w16-4)<br>
  Nhờ bạn chọn kín một lỗi trên máy thử, như dừng worker hoặc sai cấu hình mô hình. Trong 45 phút phát hiện, báo tác động, phục hồi và đối soát.<br>
  **Tự kiểm** · Ghi mốc thời gian, số sự kiện còn thiếu và số dư. Viết test hồi quy và nhờ người khác chạy lại hướng dẫn. Ghi rõ phần cần trợ giúp.

**Tài liệu** · [Google SRE • Phân tích sự cố](https://sre.google/sre-book/postmortem-culture/) · [OWASP • Quyền truy cập từng đối tượng](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) · [Spring Boot • Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html)

<a id="c17"></a>

### Chương 17 · Hồ sơ kỹ sư · Tuần 10 · 01/03–03/03

**Đầu ra** · Repo, demo và CV dựa trên số đo.

<a id="pay-w17-1"></a>

- [ ] **01/03 · Viết README cho người review** · `pay-w17-1` · 26/04 cũ → tuần 10 · T2 01/03 · [Học qua hình](../payai/learn/index.html#pay-w17-1)<br>
  Đưa vấn đề, sơ đồ luồng, lệnh chạy, giới hạn và bảng kết quả có nguồn lên đầu. Tách tài liệu dài thành ADR.<br>
  **Tự kiểm** · Nhờ người khác hoặc tự thử từ thư mục sạch. Ghi thời gian đến giao dịch đầu và sửa chỗ bị kẹt.
<a id="pay-w17-2"></a>

- [ ] **01/03 · Quay demo kỹ thuật** · `pay-w17-2` · 27/04 cũ → tuần 10 · T2 01/03 · [Học qua hình](../payai/learn/index.html#pay-w17-2)<br>
  Trong 3 phút, cho thấy chuyển tiền, mất phản hồi, retry, điểm AI và rollback. Dùng dữ liệu giả, ẩn thông tin cá nhân.<br>
  **Tự kiểm** · Gắn mốc thời gian và link đến test cho từng khẳng định. Kiểm tra video có thể xem mà không cần môi trường dev.
<a id="pay-w17-3"></a>

- [ ] **03/03 · Đối chiếu hồ sơ với vị trí** · `pay-w17-3` · 28/04 cũ → tuần 10 · T4 03/03 · [Học qua hình](../payai/learn/index.html#pay-w17-3)<br>
  Viết ba dòng CV có số đo từ repo. Đối chiếu Java backend và AI systems với yêu cầu thực tế. Dẫn một PR, một lần đo tải và một biên bản phục hồi của PayAI.<br>
  **Tự kiểm** · Đánh dấu kỹ năng còn thiếu so với tin tuyển dụng đã chọn. Không tự nhận kinh nghiệm triển khai ngân hàng thực.
<a id="pay-w17-4"></a>

- [ ] **03/03 · Phỏng vấn thử có câu hỏi bất ngờ** · `pay-w17-4` · 29/04 cũ → tuần 10 · T4 03/03 · [Học qua hình](../payai/learn/index.html#pay-w17-4)<br>
  Dùng một phiên để sửa một lỗi PayAI chưa thấy do người khác chọn. Trong 45 phút, làm rõ đề, nêu cách đơn giản, lập trình, kiểm thử và giải thích chi phí. Dùng thời gian còn lại cho demo PayAI.<br>
  **Tự kiểm** · Ghi thời gian, ca biên bị bỏ sót, mức gợi ý. Trả lời 90 giây về một quyết định thật rồi xử lý một yêu cầu thay đổi bất ngờ. Lưu rubric của người nghe hoặc ghi tự kiểm.

**Tài liệu** · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html) · [Google SRE • Giám sát dịch vụ](https://sre.google/sre-book/monitoring-distributed-systems/)

<a id="c18"></a>

### Chương 18 · Bảo vệ dự án · Tuần 10 · 04/03–06/03

**Đầu ra** · Bản v1.0 và biên bản tự đánh giá.

<a id="pay-w18-1"></a>

- [ ] **04/03 · Nâng cấp trên dữ liệu phiên bản cũ** · `pay-w18-1` · 03/05 cũ → tuần 10 · T5 04/03 · [Học qua hình](../payai/learn/index.html#pay-w18-1)<br>
  Nhận một thay đổi schema mới. Nâng cấp bản có dữ liệu mô phỏng từ phiên bản cũ, kiểm tra rollout và đường phục hồi khi nâng cấp lỗi.<br>
  **Tự kiểm** · So ID, số dư, bút toán, outbox trước và sau. Gửi lại cùng khóa cũ không được ghi nợ thêm. Lưu log, thời gian và mọi gợi ý đã dùng.
<a id="pay-w18-2"></a>

- [ ] **04/03 · Phỏng vấn thiết kế** · `pay-w18-2` · 04/05 cũ → tuần 10 · T5 04/03 · [Học qua hình](../payai/learn/index.html#pay-w18-2)<br>
  Trong 45 phút, vẽ lại luồng khi tải tăng 10 lần. Thảo luận pool, backpressure, ordering, ngưỡng cảnh báo và lỗi mô hình.<br>
  **Tự kiểm** · Nêu giới hạn từng lớp bằng số đo. Giải thích điều kiện cần để tách worker hay thêm broker.
<a id="pay-w18-3"></a>

- [ ] **06/03 · Chạy bộ nghiệm thu cuối** · `pay-w18-3` · 05/05 cũ → tuần 10 · T7 06/03 · [Học qua hình](../payai/learn/index.html#pay-w18-3)<br>
  Từ clone sạch, chạy test quyền, trùng lệnh, đối soát, leakage, parity, tải và rollback. Ghi kết quả từng nhóm cùng commit.<br>
  **Tự kiểm** · Nếu sai số dư, sai quyền hoặc dùng dữ liệu tương lai, hoãn phát hành và sửa trước. Tách các chỉ số chưa đo.
<a id="pay-w18-4"></a>

- [ ] **06/03 · Bảo vệ phiên bản v1.0** · `pay-w18-4` · 06/05 cũ → tuần 10 · T7 06/03 · [Học qua hình](../payai/learn/index.html#pay-w18-4)<br>
  Nhờ người khác chọn lỗi trên bản clone sạch, dùng 45 phút để phát hiện, báo tác động, phục hồi và đối soát. Tận dụng kịch bản chương 16 nhưng đổi nguyên nhân. Dành thời gian còn lại cho demo và phản biện.<br>
  **Tự kiểm** · Xuất sáu mốc minh chứng, nêu phần chưa tái lập và mức gợi ý. Chỉ gắn tag khi đạt điều kiện. Nếu còn lỗi chặn, lưu kế hoạch sửa và ngày thử lại. XP không xác nhận thứ hạng.

**Tài liệu** · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html) · [Google SRE • Phân tích sự cố](https://sre.google/sre-book/postmortem-culture/)

**Nghiệm thu** · Xử lý sự cố do người khác chọn trong 45 phút, báo tác động, phục hồi và đối soát. Bảo vệ số đo từ bản sạch.

## Gợi ý đọc thêm khi chuẩn bị hồ sơ OJT

Bài mở rộng tùy chọn sau kỳ học là khi dữ liệu lịch sử đến chậm, chất lượng xếp hạng ở cùng ngân sách cảnh báo thay đổi thế nào. Giữ nguyên mô hình, tập ID, múi giờ và số cảnh báo. Ghi số ngày có nhãn dương, độ trễ đầu cuối, average precision và recall@20. So sánh với mốc không chậm. Nếu chỉ phát lại dữ liệu cũ, ghi rõ hạn chế khi suy luận về hệ thống thực. Xem [GFP • Đặc trưng đồ thị thời gian thực](https://arxiv.org/abs/2402.08593).

Ưu tiên PR sửa lỗi, báo cáo đo tải có lệnh tái lập và biên bản phục hồi. Ghi dự án cá nhân mô phỏng. Không suy ra kinh nghiệm vận hành ngân hàng từ các bài lab.

**Câu lệnh tự phản biện cuối tuần**

> Hãy đóng vai người duyệt mã của nhóm thanh toán. Chỉ dựa trên phần thay đổi, lệnh chạy và kết quả mình cung cấp. Kiểm tra một bất biến nghiệp vụ và một tình huống lỗi, rồi nêu phép thử nhỏ nhất có thể bác bỏ kết luận của mình. Phân biệt điều đã chứng minh, giả định và điều chưa đo. Đặt một câu hỏi phản biện để mình tự trả lời. Chưa đưa đáp án trước lần thử đầu.
