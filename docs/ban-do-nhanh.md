# Bản đồ nhánh: nghiên cứu và quyết định

Trạng thái: **demo chờ duyệt**, chưa đổi ứng dụng chính. Demo ở `payai/map-demo.html`, dùng dữ liệu thật của khóa học và không đọc hay ghi tiến độ thật.

Mục tiêu: bấm tòa nhà thì bung chương, nhiệm vụ rồi nhánh con để tự chọn, thay cho lịch theo ngày.

## 11 lĩnh vực, kết luận chính

| # | Lĩnh vực | Kết luận dùng cho thiết kế | Nguồn chính | Độ chắc |
|---|---|---|---|---|
| 1 | Khoa học ghi nhớ | Bỏ ngày cho bài mới, giữ hạn ôn theo từng nhánh. Ôn giãn hơn ôn dồn (g = 0,74), khoảng tăng dần không hơn khoảng đều, nên không cần thuật toán phức tạp. | [Latimier 2021](https://eric.ed.gov/?id=EJ1310148), [Dunlosky 2013](https://pubmed.ncbi.nlm.nih.gov/26173288/) | Cao |
| 2 | Động lực, quyền chọn | Quyền chọn tăng hứng thú (d = 0,30), nhưng tác động lên học về sau nhỏ và không có ý nghĩa thống kê (0,10). | [Patall 2008](https://selfdeterminationtheory.org/wp-content/uploads/2019/10/2008_PatallCooperRobinson_PsychBulletin.pdf) | Cao / vừa |
| 3 | Thiết kế dạy học | Khám phá không trợ giúp thua dạy trực tiếp (d = −0,38), khám phá có trợ giúp thì hơn (+0,30). | [Alfieri 2011](https://eric.ed.gov/?id=EJ933606), [Lazonder 2016](https://eric.ed.gov/?id=EJ1108443) | Cao |
| 4 | Cấu trúc kiến thức | Gợi ý mục vừa đủ nền, không khóa. Đồ thị 21 cạnh “cần” giữa 18 chương, đã kiểm không có chu trình. | [ALEKS](https://www.mheducation.com/content/dam/mhe/research/prek-12/essa-tier-4/aleks-practical-perspective-knowledge-space-theory.pdf) | Vừa |
| 5 | Trực quan hóa | Cây ngang, cột cố định, mỗi cấp mở một nhánh. Bố cục tròn đọc kém hơn. | [Burch 2011](https://pubmed.ncbi.nlm.nih.gov/22034365/), [SpaceTree 2002](https://3dvar.com/Plaisant2002SpaceTree.pdf) | Vừa–cao |
| 6 | Thiết kế game | Nhãn chính là câu hỏi, tên chủ đề ở dòng phụ. Câu mồi phải được trả lời ngay trong nhánh. | [Kang 2009](http://neuroecon.berkeley.edu/public/papers//Psychol%20Sci%202009%20Kang.pdf), [phân tích gộp câu hỏi trước](https://par.nsf.gov/servlets/purl/10511812) | Vừa |
| 7 | Backend thanh toán | Khung đúng, có năm chỗ phải sửa trong nội dung (bên dưới). | [PostgreSQL](https://www.postgresql.org/docs/current/explicit-locking.html), chạy thử trên PostgreSQL 16 | Cao |
| 8 | ML, AI systems | C7 bắt đầu ngay được. C10.1, C10.3, C10.4 được khi có mô hình mẫu. C10.2 cần C9. | Chạy thử scikit-learn, PyTorch, ONNX Runtime | Cao |
| 9 | Di động, trợ năng | Danh sách lồng nhau với `aria-expanded`, không dùng `role="tree"`. | [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/examples/treeview-navigation/) | Cao |
| 10 | Kiến trúc repo | Bốn PR nhỏ, ba trường dữ liệu mới, không đổi id hay khóa lưu trữ. | Đọc mã | Cao |
| 11 | Đo thành thạo | Bậc tính từ bằng chứng, không từ nút tự bấm. Học đến thạo có hiệu quả (+0,52 SD), nhưng tự định nhịp dễ bỏ dở hơn một chút. | [Kulik 1990](https://www.academia.edu/81783373/) | Cao |

Nhiều bài chỉ đọc được tóm tắt hoặc trích đoạn. Không tìm thấy nghiên cứu nào đo trực tiếp “bản đồ bung nhánh” cho người tự học backend. Các con số khoảng ôn, số gợi ý và kích thước là lựa chọn thiết kế, cần thử.

Bài của Ariely và Wertenbroch 2002 về hạn chót [đã bị rút năm 2026](https://journals.sagepub.com/doi/10.1177/09567976261488042). Không dùng làm căn cứ.

## Quyết định

- Sáu vùng → ba chương → bốn nhiệm vụ → năm nhánh con. Mỗi cấp mở một nhánh.
- Nhánh con: **Đoán, Thử, Gỡ bí** (bốn bậc), **Giảng lại, Đào sâu**. Chọn được “Thử trước” hoặc “Xem mẫu trước”.
- “Đã tự kiểm” cần cả kết quả chạy và nhớ lại được. “Vững” cần nhớ lại lần nữa sau ít nhất 7 ngày.
- Ôn sau 1, 3, 7, 21 ngày. Ôn sớm không tăng bậc. Sai thì quay lại 1 ngày. Không có chữ trễ hay nợ.
- Tối đa ba lối đi tiếp, mỗi lối có lý do. Thiếu nền thì chỉ nhắc, vẫn vào được.
- Không khóa cứng, không ngày tháng, không XP trên nhánh.

## Lỗi nội dung hiện có, cần sửa khi làm thật

1. **C5.1–C5.3:** `INSERT transfers` có khóa ngoại rồi mới `SELECT … FOR UPDATE` trong cùng transaction có thể gây deadlock (đã tái hiện). Khóa ví trước khi tạo lệnh, hoặc dùng `FOR NO KEY UPDATE`.
2. **C5.3:** thiếu bước chạy test trên bản sai để thấy đỏ trước.
3. **C5.4:** bản khóa lạc quan với 3 lượt thử có thể không đủ 10 lệnh thành công, làm test đỏ oan (suy luận, chưa chạy).
4. **C5.1:** chưa nói lệnh bị từ chối vì thiếu tiền có được lưu theo khóa hay không.
5. **C6.2:** `attempt_count` phải tăng và commit trước khi xử lý, nếu không sự kiện làm sập worker sẽ lặp mãi.
6. **C8:** bộ 240 dòng không có tín hiệu nên không so được mô hình (đã chạy, cả ba bắt 0/9).
7. **C10.2:** `dynamo=False` đã báo lỗi thời.
8. **C13.2:** với 2 VU, endpoint trạng thái quá nhanh để thiếu tải như bảng mẫu.
9. **C14:** ba cặp A/B chưa đủ kết luận, nên dùng ít nhất sáu.
10. **C15.2:** con trỏ trên cột `real` lặp dòng nếu không ép kiểu (đã tái hiện).

## Làm thật sau khi duyệt

1. Dữ liệu: `guess`, `teach`, `rep` trong `payai/study.js`, kèm khôi phục, gộp, đồng bộ và test. Mọi máy phải cập nhật bản này trước bước 3.
2. Cây nhánh thay `graph()`, bấm nhà thì bung nhánh.
3. Năm nhánh con thay 12 phần thu gọn, sửa các lỗi nội dung ở trên.
4. Lời mời ôn, đưa lịch 10 tuần xuống vai trò phụ, cập nhật README.
