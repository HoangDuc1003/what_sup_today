# Pareto audit · second pass

Baseline: c18e34957cfcfc35591cd30dff061ec7c829c307. CI của baseline: https://github.com/HoangDuc1003/what_sup_today/actions/runs/49136775285 (success khi kiểm tra). Audit 11 góc độ do một trợ lý thực hiện, không phải 11 agent hoặc chuyên gia có bằng cấp được triệu tập. 100/10 là tham vọng thiết kế, không phải đo hiệu quả; Pareto là heuristic, không khẳng định 20% công việc tạo đúng 80% kết quả.

## Đòn bẩy ưu tiên

P0: tính trung thực của lần đo đầu và chuẩn đầu ra. P1: chuyển giao trì hoãn, triage lỗi có bằng chứng, đồng hồ thống nhất. P2: giảm ma sát ghi nhật ký, giảm ôn lặp. Không tăng thời lượng; giữ lịch 34h chính + 4h optional, năm mock, ID, schema, proof và kết quả gốc. Không sửa tiến độ cá nhân từ lời kể trong chat.

| Góc độ | Điểm yếu thấy trong baseline | Sửa / tiêu chí kiểm |
|---|---|---|
| 1. Nhận thức | Có thể ôn cùng lỗi liên tục mà chưa kiểm trì hoãn | Chỉ giảm ưu tiên nếu bài mới khác, L0, AC sạch, cùng pattern ghi rõ, ở ngày sau; +1/+3/+7 vẫn để kiểm lại |
| 2. Khoa học học tập | Cần phân biệt học lại và đo năng lực | Giữ novelty/level, không dùng test local để nâng gate; không suy diễn từ cảm giác thuộc |
| 3. Thiết kế giảng dạy | Hướng dẫn cũ vẫn mở được từ lịch sử trong lượt đo | Chặn xem/chữa khi còn lượt chưa chốt; cho phép đóng từng lượt nhập đồng bộ, kể cả đã hết giờ |
| 4. C++/systems | Lỗi debug chung bị ánh xạ thành BFS, complexity thành stack/binary | Chỉ gán chủ đề từ pattern đã ghi, không gán thuật toán từ lỗi chung; nếu không có dữ liệu dùng hàng đợi đề mới |
| 5. DSA | Một bài thành công không chứng minh mọi kỹ năng | Cùng pattern cụ thể, đề khác, ngày khác, AC độc lập và không ghi lỗi mới mới là tín hiệu chuyển giao; không khẳng định thành thạo cả nhóm |
| 6. Kiểm thử | Lượt v2 thiếu paper có thể bị đánh giá như đề coding thuần | Loại khỏi bằng chứng hiện hành, giữ record lịch sử; dùng cùng gate hợp lệ cho hoàn thành task |
| 7. Chiến thuật OA | Chỉ dẫn 5/50/5 mâu thuẫn 3/21/31/5 của mixed; khối chữa 60′ hiển thị trong timer 35′ | Hiển thị pha theo đồng hồ gốc, mixed 3/21/31/5; coding 5/50/5; retest chỉ đếm 35′ |
| 8. Đo lường | Hai loại mock cùng ngày có thể bị nhập thành chuỗi ổn định; giờ chưa ghi bị cộng như zero | S/S+ yêu cầu các ngày khác nhau; báo số phút đã ghi kèm số lượt chưa đo, không coi thiếu dữ liệu là tốt |
| 9. Tối ưu thời gian | Optional bị thúc đẩy bởi lỗi đã có bằng chứng sửa ở ngày sau | Nhóm tối đa 2 nguyên nhân, xếp theo phút mất đã đo rồi số lượt; không đề xuất optional khi không có dữ liệu; dừng khi có tín hiệu chuyển giao đúng điều kiện |
| 10. Động lực/phục hồi | Có thể mở lượt mới sau khi timer cũ hết mà chưa chốt; xem rank dễ thành mục tiêu ảo | Một lượt chưa chốt chặn bắt đầu mới; vẫn đóng được lượt cũ. Không tăng tải, không đuổi theo streak |
| 11. UX & kiến trúc | Phải nhập lại mốc thủ công; roadmap và summary có thể nhắc số lỗi khác nhau | Nút ghi phút nộp/AC theo đồng hồ, không ghi sau cutoff và không tự xác nhận AC; không ghi đè mốc đã có. Roadmap dùng recallFocus chung, không nhắc trong taper |

## Quy tắc học 80/20

- Bảo vệ thời gian L0 trong các block đang có. Trước code: contract, giới hạn, bất biến, chi phí. Không chuyển ngay sang giải mẫu; sau cutoff ghi bản đầu.
- Trong giờ chữa chọn một lỗi chính và tối đa hai lỗi cần nhớ lại. Câu hỏi chẩn đoán một lần, sửa ca hỏng nhỏ nhất, kiểm bằng biến thể; nếu chưa độc lập ghi đúng L-level. Không dành cả tối để trả lời hàng chục biến thể nối tiếp.
- Đánh giá top lỗi trên ba lượt C++ mới hợp lệ gần nhất. Ưu tiên tổng phút đã ghi, sau đó số lượt. Thiếu thời gian hiện riêng. Không có pattern phù hợp thì không đoán bài cần luyện.
- Mỗi bài drill/retet có thời hạn riêng; nút thời gian chỉ ghi dấu mốc do người học bấm, không xác minh HackerRank. Kết quả tự khai. Không biến AC cục bộ thành AC platform.
- Chuẩn S/S+ vẫn là 2/3 mock ≥90/95%, khác dạng/ngày, cả mixed và coding, mọi code AC đúng giờ, L0, đã giải thích/chữa. Không phải chuẩn tuyển dụng.
- Ngày 14/12 giữ hai drill, pointer/mảng + SQL, Python. Không thêm task từ audit; nếu chưa có log ngày 13, dùng giờ chính để đo baseline. Các lỗi overflow, iterator, signed/unsigned, map operator[], complexity trong chat chỉ dùng làm gợi ý ôn, chưa ghi thành kết quả app.
- Cửa sổ 13–25/12 là 13 ngày thực tế trong repo; không tự kéo dài đến 14 ngày hay coi 25/12 là ngày thi.

## Bằng chứng nghiên cứu đối chiếu

- Donoghue & Hattie (2021), meta-analysis 242 nghiên cứu: practice testing và distributed practice có hỗ trợ mạnh; self-explanation/interleaving có hỗ trợ vừa: https://doi.org/10.3389/feduc.2021.581216
- Metcalfe (2017), Learning from Errors: thử sai trong môi trường luyện tập và corrective feedback, phân tích lý do sai: https://pubmed.ncbi.nlm.nih.gov/27648988/
- Sweller, van Merrienboer & Paas (2019), Cognitive Architecture and Instructional Design: guidance fading, hiệu ứng đảo chiều theo chuyên môn: https://doi.org/10.1007/s10648-019-09465-5

Các nghiên cứu hỗ trợ nguyên tắc, không chứng minh chính xác mốc phút, ngưỡng rank, lựa chọn ba lượt gần nhất hay hiệu quả với NVIDIA Vietnam. Các tham số này cần kiểm tra từ mock thật. Không dùng điểm của solver mô phỏng thay cho kết quả người học.

## Kiểm thử

Regression hiện hữu cộng test về pattern có/không có chứng cứ, giải lỗi trì hoãn, paper bị thiếu, pha thời gian/timestamp, khóa lượt chưa chốt, recall giới hạn và taper. Chạy node --test trong CI Node 22/24. Kiểm trình duyệt thiết bị thật vẫn là bước riêng. Tất cả logic đọc từ dữ liệu hiện có, không thêm cơ chế chấm điểm dựa trên tick hay dữ liệu giả lập.
