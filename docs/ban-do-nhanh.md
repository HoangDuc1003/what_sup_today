# Bản đồ nhánh: nghiên cứu và quyết định

Trạng thái: **đã có trong PayAI** từ 22/12/2026. Bản demo dùng để duyệt đã gỡ.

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
| 7 | Backend thanh toán | Khung đúng, có năm chỗ phải sửa trong nội dung (đã sửa, xem bên dưới). | [PostgreSQL](https://www.postgresql.org/docs/current/explicit-locking.html), chạy thử trên PostgreSQL 16 | Cao |
| 8 | ML, AI systems | C7 bắt đầu ngay được. C10.1, C10.3, C10.4 được khi có mô hình mẫu. C10.2 cần C9. | Chạy thử scikit-learn, PyTorch, ONNX Runtime | Cao |
| 9 | Di động, trợ năng | Danh sách lồng nhau với `aria-expanded`, không dùng `role="tree"`. | [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/examples/treeview-navigation/) | Cao |
| 10 | Kiến trúc repo | Bốn PR nhỏ, ba trường dữ liệu mới, không đổi id hay khóa lưu trữ. | Đọc mã | Cao |
| 11 | Đo thành thạo | Bậc tính từ bằng chứng, không từ nút tự bấm. Học đến thạo có hiệu quả (+0,52 SD), nhưng tự định nhịp dễ bỏ dở hơn một chút. | [Kulik 1990](https://www.academia.edu/81783373/) | Cao |

Nhiều bài chỉ đọc được tóm tắt hoặc trích đoạn. Không tìm thấy nghiên cứu nào đo trực tiếp “bản đồ bung nhánh” cho người tự học backend. Các con số khoảng ôn, số gợi ý và kích thước là lựa chọn thiết kế, cần thử.

Bài của Ariely và Wertenbroch 2002 về hạn chót [đã bị rút năm 2026](https://journals.sagepub.com/doi/10.1177/09567976261488042). Không dùng làm căn cứ.

## Quyết định

- Sáu vùng → ba nhánh → bốn bài → sáu bước. Mỗi cấp mở một nhánh.
- Nhánh nằm ngay trên sáu bản đồ gốc: nhà chương là gốc nhánh, bốn đồng xu nằm dọc đường. Chưa có bộ ảnh thì dùng cây ngang trên bản vẽ thay thế.
- Đồng xu, sáu bước, đường nối và biển tên là hình pixel tự vẽ theo kiểu máy GBA, viết bằng chữ ngay trong `extension/branch.js`. Không hình nào lấy từ bộ ảnh. Mỗi điểm ảnh rộng đúng một số nguyên điểm màn hình nên nét không bị nhòe.
- Sáu bước xếp từ dễ đến khó: **Đoán thử, Xem mẫu, Tự làm, Kiểm chứng, Giảng lại, Đào sâu**. Bước nào cũng bấm được ngay, đoán trước hay xem mẫu trước là tùy bạn.
- Vòng quanh đồng xu: dự đoán 25%, kết quả chạy 50%, nhớ lại 25%. Đánh dấu xong thì đầy ngay.
- “Đã tự kiểm” cần cả kết quả chạy và nhớ lại được. “Vững” cần nhớ lại lần nữa sau ít nhất 7 ngày.
- Ôn sau 1, 3, 7, 21 ngày. Ôn sớm không tăng bậc. Sai thì quay lại 1 ngày. Không có chữ trễ hay nợ.
- Tối đa ba lối đi tiếp, mỗi lối có lý do. Thiếu nền thì chỉ nhắc, vẫn vào được.
- Không khóa cứng, không ngày tháng, không XP trên nhánh.

## Mười lỗi nội dung đã sửa

Số đo dưới đây lấy từ lượt chạy thật trên PostgreSQL 16, Java 21, k6 1.8, PyTorch 2.16 và ONNX Runtime 1.32.

| Bài | Lỗi | Căn cứ | Đã sửa |
|---|---|---|---|
| C4.2, C5.1 | Tạo lệnh có khóa ngoại trước khi khóa ví | Chỉ hai luồng đã deadlock (SQLSTATE 40P01) | Khóa hai ví trước mọi lần ghi khác |
| C5.1 | Chưa nói lệnh thiếu tiền có giữ khóa chống lặp hay không | Rollback thì khóa không được lưu, gửi lại sau khi nạp sẽ chạy | Phải chọn một cách và ghi vào hợp đồng |
| C5.3 | Không chạy bản sai trước | Bản đọc rồi ghi đè nhận cả 32 lệnh mà ví vẫn dương | Test phải đỏ trên bản sai rồi mới sửa |
| C5.4 | Đòi đúng 10 lệnh thành công | Bản version với 3 lượt thử có 0–4 lệnh hết lượt mỗi vòng | Đếm riêng lệnh hết lượt, tổng phải đủ 32 |
| C6.2 | Chỉ tăng số lần thử sau khi bắt được lỗi | Worker sập thì không tới được dòng tăng số lần thử. Câu lệnh mới đã chạy: nhận lại ngay thì 0 dòng, đủ năm lần thì nằm lại | Tăng và commit trước khi xử lý, cách ly sau năm lần |
| C8, C9 | Bộ 240 dòng không có tín hiệu, dừng học quá sớm | Cả ba mô hình bắt 0/9 ca | Nhãn mới: xếp theo số tiền bắt 2/9, logistic bắt 7/9. Dừng sau mười epoch không tăng |
| C10.2 | Dùng bộ xuất ONNX cũ | PyTorch báo sắp bỏ `dynamo=False` | Bộ xuất mới, một tệp duy nhất, lệch tối đa dưới 10⁻⁵ |
| C13.2 | Endpoint quá nhanh nên không bao giờ thiếu VU | 2 VU gọi route 300 ms bỏ một nửa số vòng, p99 vẫn đẹp | Thêm route chậm và số đo thật |
| C5.4, C14.2 | Ba cặp A/B | Phép thử dấu: ba cặp cùng nghiêng một phía do may rủi là 25% | Ít nhất sáu cặp, còn khoảng 3% |
| C15.2 | Con trỏ `double` so với cột `real` | Mất hoặc lặp dòng ở trang sau | Ép kiểu con trỏ về `real` |

## Chưa kiểm

- iPhone thật, VoiceOver và bộ 25 ảnh gốc trên máy người học. Bản chạy thử dùng ảnh thay thế.
- Hiệu quả học của cách bung nhánh. Khoảng ôn 1, 3, 7, 21 ngày và số bước là lựa chọn thiết kế, cần dùng rồi chỉnh.
