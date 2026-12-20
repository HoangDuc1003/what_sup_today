# PayAI · 18 tuần từ Java/NAB đến AI Systems

**Mục tiêu trước OJT** · Bạn tự làm một dịch vụ chuyển tiền giả lập có thể chạy từ máy sạch, chịu được yêu cầu trùng, có mô hình đánh giá rủi ro và có cách khôi phục khi lỗi. Trong buổi bảo vệ, bạn phải chỉ ra một lỗi thật từng gặp, một phép đo lặp lại được và một giới hạn chưa xử lý.

[Cài tab mới](../README.md) · [Cách đánh giá năng lực](payai-production.md) · Lịch mẫu có thể dời theo học kỳ.

## Ngân sách 80/20

Từ 28/12/2026 đến 09/05/2027, nghỉ Tết 04–10/02. Kế hoạch dùng 18 tuần học, tương đương 270 giờ nếu giữ nhịp 15 giờ mỗi tuần. Bài cuối dự kiến vào 06/05, trước OJT giả định vào 10/05. Trong game, lịch tự dời bài chưa xong theo ngày mở ứng dụng. Các ngày dưới đây là mốc ban đầu.

| Thời gian | Việc làm | Kết quả cần giữ |
|---|---|---|
| Thứ Hai đến thứ Năm, mỗi ngày 2 × 90 phút | 10 giờ xây và test, 2 giờ vận hành và review | Commit, lệnh chạy, kết quả mong đợi và thực tế |
| Hai tối, mỗi tối 45 phút | Một bài thuật toán và một biến thể tuần trước | Độ phức tạp, ca biên, một lỗi tự sửa |
| Ba tối, mỗi tối 30 phút | Hỏi rõ ticket, viết PR dưới 120 từ, demo và trả lời câu hỏi mới | Bản ghi âm 90 giây có ví dụ từ mã |
| Thứ Sáu nếu cần | Thay cho buổi bị lỡ | Ưu tiên sửa lỗi và hoàn thành test |
| Cuối tuần | Nghỉ, hoặc xem lại minh chứng còn thiếu | Không nhận thêm tính năng để bù điểm |

**Giới hạn phạm vi** · Một ứng dụng Spring Boot, một PostgreSQL, một worker và một mô hình CPU. Chỉ thêm hạ tầng khi có số đo chứng minh nhu cầu. Lịch NVIDIA là nhánh tham khảo riêng, không cộng thêm vào 15 giờ này. Minh chứng cũ dùng để ôn khi cần.

## Tự kiểm sau 7 ngày

Tuần 1 đo đầu vào. Từ tuần 2 dành 5 phút dự đoán, 25 phút viết mã, 10 phút thử ca biên và 5 phút giải thích chi phí. Ghi dấu nếu cần gợi ý. Trong tiện ích, mở **Bốn bài trong tuần → Ôn biến thể** để lưu kết quả. Mục tiêu thử nghiệm là tự giải được 3 trong 4 tuần gần nhất. Nếu chưa đạt, thay bài mới bằng lần thử lại và giữ nguyên tổng giờ. Khi cần giảm tải, cắt phần đọc mở rộng trước.

## Sáu mốc nghiệm thu

| Tuần | Địa điểm | Thử nghiệm phải giải thích được |
|---|---|---|
| 1–3 | Xưởng Java | CI chạy verify trên PostgreSQL, nâng cấp giữ dữ liệu cũ và từ chối truy cập sai quyền. |
| 4–6 | Ngân hàng | Lỗi trước commit và mất phản hồi sau commit đều cho đúng một lần chuyển. Người khác chạy v0.1 từ README. |
| 7–9 | Phòng AI | Chốt lựa chọn trên validation với tối đa 20 cảnh báo/ngày trước khi chấm test. Giải thích ca bỏ sót. |
| 10–12 | Xưởng ONNX | Điểm Python và Java khớp trong ngưỡng. Đếm cả lệnh quá hạn chưa có điểm. Khôi phục worker và đối soát. |
| 13–15 | Trạm hiệu năng | Tái lập phép đo A/B. Nhận lỗi mới, thêm test hồi quy, sửa qua PR và phản hồi người duyệt. |
| 16–18 | Học viện | Xử lý sự cố do người khác chọn trong 45 phút, báo tác động, phục hồi và đối soát. Bảo vệ số đo từ bản sạch. |

## Lịch thực hành

### Tuần 1 · API chạy được từ máy sạch · 28/12–31/12

**Đầu ra** · Bản chạy thử có CI và hợp đồng HTTP.

- [ ] **28/12 · Khởi tạo PayAI**<br>
  Dùng Spring Initializr tạo dự án Java 21, Maven, Web và Validation. Tạo GET /api/status trả về tên dịch vụ và trạng thái.<br>
  **Tự kiểm** · Chạy mvnw.cmd test rồi mvnw.cmd spring-boot:run. Lưu phản hồi HTTP 200 và một test MockMvc kiểm tra JSON.
- [ ] **29/12 · Định nghĩa lệnh chuyển tiền**<br>
  Viết record TransferRequest gồm from, to, amountMinor và currency. Chỉ hỗ trợ VND nguyên, không dùng double.<br>
  **Tự kiểm** · Test số âm, 0, tràn số, sai loại tiền và tự chuyển. Nêu giới hạn số tiền và cách xử lý từng lỗi.
- [ ] **30/12 · Nhận lệnh qua REST**<br>
  Tạo POST /api/transfers với cổng xử lý giả. Chuẩn hóa lỗi bằng ProblemDetail. Đánh dấu rõ đây là bản mô phỏng.<br>
  **Tự kiểm** · Lưu mẫu request và response hợp lệ, thiếu trường và sai kiểu. Kiểm tra lỗi 400 không lộ stack trace.
- [ ] **31/12 · Thiết lập kiểm tra cho mỗi PR**<br>
  Chạy ./mvnw verify (Windows dùng mvnw.cmd verify) trên PR. Ghi cách chạy lại và sơ đồ request → service → kho dữ liệu.<br>
  **Tự kiểm** · Lưu hai lượt CI trước và sau sửa một test đỏ. Từ tuần 2 kiểm tra cả báo cáo tích hợp, tránh bỏ sót test.

**Bài chính · 45 phút** · [#1 Two Sum](https://leetcode.com/problems/two-sum/) · Dự phòng nếu đã biết bài chính [#49 Group Anagrams](https://leetcode.com/problems/group-anagrams/)<br>
**Biến thể · 45 phút** · Đo đầu vào. Tìm cặp khoản thu có tổng cho trước. Cấm dùng một dòng hai lần, kể cả khi số tiền bằng nhau.<br>
**Phỏng vấn** · How does a teammate run your service on a clean machine?<br>
**Tài liệu** · [Spring • Dịch vụ REST](https://spring.io/guides/gs/rest-service/) · [Spring Boot • Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html) · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html)

### Tuần 2 · Cơ sở dữ liệu thật trong test · 04/01–07/01

**Đầu ra** · Schema có phiên bản và kiểm thử tích hợp.

- [ ] **04/01 · Khởi động PostgreSQL**<br>
  Dùng Compose và Flyway tạo V1 accounts, V2 transfers với khóa ngoại, CHECK và mã tiền. Tách dữ liệu mẫu khỏi migration.<br>
  **Tự kiểm** · So DB trống lên V2 với V1 đã có ví mẫu lên V2. Đối chiếu schema, ID và số dư cũ. Thử ghi số dư âm.
- [ ] **05/01 · Lưu lệnh chờ xử lý**<br>
  Lưu lệnh ở trạng thái PENDING bằng Spring JDBC. Dùng tham số truy vấn và trả về mã định danh. Chưa thay đổi số dư.<br>
  **Tự kiểm** · Kiểm tra lệnh còn tồn tại sau khi khởi động lại và lệnh sai không tạo bản ghi rác.
- [ ] **06/01 · Tra cứu trạng thái**<br>
  Viết GET /api/transfers/{id} với DTO riêng, chỉ xuất các trường cần thiết. Tách lớp HTTP khỏi logic nghiệp vụ.<br>
  **Tự kiểm** · Kiểm thử 200 và 404. Thay đổi trường nội bộ của bảng và chứng minh hợp đồng JSON không đổi.
- [ ] **07/01 · Kiểm thử bằng Testcontainers**<br>
  Chạy POST → GET trên PostgreSQL Testcontainers trong CI. Cấu hình Failsafe chạy *IT ở integration-test và verify.<br>
  **Tự kiểm** · Xem target/failsafe-reports có test thật. Cố ý làm sai kỳ vọng để verify thất bại rồi sửa và chạy lại.

**Bài chính · 45 phút** · [#125 Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) · Dự phòng nếu đã biết bài chính [#167 Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)<br>
**Biến thể · 45 phút** · Phát hiện ID trùng nhưng payload khác trong một lần quét. Thử đầu vào rỗng và hai ID giống nhau ở cuối.<br>
**Phỏng vấn** · Which constraint belongs in PostgreSQL and why?<br>
**Tài liệu** · [Spring Boot • Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html) · [PostgreSQL • Khóa và deadlock](https://www.postgresql.org/docs/current/explicit-locking.html)

### Tuần 3 · Xác thực và phân quyền · 11/01–14/01

**Đầu ra** · Bộ test chặn truy cập chéo tài khoản.

- [ ] **11/01 · Vẽ ranh giới tin cậy**<br>
  Liệt kê tài sản, người gọi và điểm cần kiểm tra quyền. Chỉ dùng danh tính và số dư giả lập trong môi trường local.<br>
  **Tự kiểm** · Viết bảng chủ tài khoản, người khác và khách chưa đăng nhập × tạo lệnh, đọc lệnh. Chốt kết quả mong đợi.
- [ ] **12/01 · Nhận danh tính từ máy chủ**<br>
  Dùng Spring Security Resource Server với issuer thử nghiệm. Kiểm tra chữ ký, issuer, audience và thời hạn, không tin userId do client truyền.<br>
  **Tự kiểm** · Bổ sung test tích hợp cho token hợp lệ, hết hạn và sai audience. Không đưa token hoặc khóa riêng vào repo.
- [ ] **13/01 · Giới hạn quyền theo ví**<br>
  Ràng buộc ví nguồn với principal cho cả truy vấn đọc và ghi, áp dụng ở service. Kiểm tra người nhận tồn tại.<br>
  **Tự kiểm** · Chạy đủ ma trận quyền. Xác nhận yêu cầu bị chặn không tạo giao dịch và không tiết lộ chủ ví.
- [ ] **14/01 · Rà soát API trước khi ghi tiền**<br>
  Thêm mã truy vết, giới hạn kích thước đầu vào và loại thông tin nhạy cảm khỏi log. Mời review hoặc tự review diff sau khi nghỉ.<br>
  **Tự kiểm** · Báo cáo kết quả test quyền, một lỗi đã sửa và mẫu log an toàn. Demo từ máy sạch trong 3 phút.

**Bài chính · 45 phút** · [#3 Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) · Dự phòng nếu đã biết bài chính [#424 Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/)<br>
**Biến thể · 45 phút** · Đối chiếu hai danh sách ID đã sắp xếp, trả ID thiếu ở mỗi bên. Xử lý cả danh sách rỗng.<br>
**Phỏng vấn** · Why is authentication insufficient to access an account?<br>
**Tài liệu** · [OWASP • Quyền truy cập từng đối tượng](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) · [Spring Boot • Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html) · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html)

**Nghiệm thu** · CI chạy verify trên PostgreSQL, nâng cấp giữ dữ liệu cũ và từ chối truy cập sai quyền.

### Tuần 4 · Ghi sổ kép nguyên tử · 18/01–21/01

**Đầu ra** · Một giao dịch thành công có hai bút toán cân bằng.

- [ ] **18/01 · Mô hình hóa bút toán**<br>
  Tạo bảng entries bất biến gắn transfer_id, account_id và số tiền có dấu. Tách số dư mở đầu để đối soát.<br>
  **Tự kiểm** · Viết SQL tìm lệnh đã ghi sổ có số dòng khác hai hoặc tổng khác 0, kể cả lệnh thiếu cả hai dòng.
- [ ] **19/01 · Trừ và cộng trong một transaction**<br>
  Khóa hai tài khoản theo thứ tự ID cố định, kiểm tra đủ tiền rồi ghi hai bút toán, cập nhật số dư và trạng thái một lần.<br>
  **Tự kiểm** · Chuyển 30 từ A=100 sang B=20. Kiểm tra A=70, B=50, tổng 120 và lệnh thiếu tiền không có bút toán.
- [ ] **20/01 · Mô phỏng lỗi giữa hai lần ghi**<br>
  Gọi service qua Spring proxy. Ném IOException sau ghi nợ, trước ghi có. Dự đoán trước, quan sát rồi cấu hình rollback cho lỗi này.<br>
  **Tự kiểm** · Chạy lại cùng test. Số dư và bút toán phải như cũ. Giải thích khác biệt giữa checked exception và RuntimeException.
- [ ] **21/01 · Đối soát dữ liệu**<br>
  Tính lại số dư từ số dư đầu và bút toán. Viết công cụ chỉ đọc báo cáo sai lệch theo ví và giao dịch.<br>
  **Tự kiểm** · Chạy với dữ liệu sạch rồi fixture lệch một đơn vị. Phải định vị được đúng ví và không tự sửa sổ.

**Bài chính · 45 phút** · [#20 Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) · Dự phòng nếu đã biết bài chính [#739 Daily Temperatures](https://leetcode.com/problems/daily-temperatures/)<br>
**Biến thể · 45 phút** · Tìm đoạn yêu cầu liên tiếp dài nhất không lặp khóa. Thử hai khóa giống nhau liền nhau.<br>
**Phỏng vấn** · What happens if the process stops after the debit?<br>
**Tài liệu** · [PostgreSQL • Khóa và deadlock](https://www.postgresql.org/docs/current/explicit-locking.html) · [Spring Boot • Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html)

### Tuần 5 · Gửi lại và tranh chấp đồng thời · 25/01–28/01

**Đầu ra** · Có thể lặp yêu cầu mà không ghi tiền hai lần.

- [ ] **25/01 · Định nghĩa khóa chống lặp**<br>
  Ràng buộc duy nhất trên người gửi, loại thao tác và Idempotency-Key. Lưu dấu vân tay nội dung chuẩn hóa và kết quả cùng transaction.<br>
  **Tự kiểm** · Cùng khóa cùng lệnh trả cùng ID. Đổi số tiền trả lỗi xung đột. Hai người dùng khác nhau không nhận kết quả của nhau.
- [ ] **26/01 · Thử mất phản hồi sau commit**<br>
  Giả lập mất kết nối sau commit. Gửi lại cùng khóa với số lần thử hữu hạn, backoff và jitter.<br>
  **Tự kiểm** · Đếm đúng một lần chuyển tiền và một cặp bút toán. Lưu chuỗi sự kiện phân biệt timeout và rollback.
- [ ] **27/01 · Kiểm thử ví nóng**<br>
  Dùng barrier cho 32 luồng cùng rút 10 từ ví có 100, mỗi lệnh một khóa. Chạy thêm lượt cùng khóa và lượt chuyển ngược chiều.<br>
  **Tự kiểm** · Đợt rút có đúng 10 lệnh thành công, không số dư âm. Đợt trùng chỉ ghi một lần. Báo cả lỗi khóa và timeout.
- [ ] **28/01 · Tài liệu hóa chính sách retry**<br>
  Phân loại lỗi nghiệp vụ, lỗi tạm thời và kết quả chưa rõ. Ghi ADR về thứ tự khóa, thời hạn lưu khóa và cách truy vấn lại.<br>
  **Tự kiểm** · Chạy lặp ít nhất 10 vòng, lưu seed và báo cáo đối soát. Giải thích cách tái hiện một lỗi cạnh tranh.

**Bài chính · 45 phút** · [#704 Binary Search](https://leetcode.com/problems/binary-search/) · Dự phòng nếu đã biết bài chính [#33 Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/)<br>
**Biến thể · 45 phút** · Từ chuỗi BEGIN, WRITE và ROLLBACK lồng nhau, liệt kê lệnh còn hiệu lực. Từ chối đóng khối thừa.<br>
**Phỏng vấn** · How do you distinguish a retry from a second payment?<br>
**Tài liệu** · [Stripe • Idempotency](https://docs.stripe.com/api/idempotent_requests) · [AWS • Thử lại an toàn](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [PostgreSQL • Khóa và deadlock](https://www.postgresql.org/docs/current/explicit-locking.html)

### Tuần 6 · Chuyển sự kiện đến hệ thống AI · 01/02–11/02

**Đầu ra** · Luồng sự kiện có thể phát lại sau khi dừng dịch vụ.

- [ ] **01/02 · Lưu sự kiện cùng giao dịch**<br>
  Viết bản ghi TransferPosted trong outbox ngay khi ghi sổ. Dùng event_id và schema_version, chỉ giữ dữ liệu giả cần chấm điểm.<br>
  **Tự kiểm** · Kiểm tra rollback không sinh sự kiện và mỗi giao dịch đã commit có đúng một sự kiện nguồn.
- [ ] **02/02 · Xây worker phát sự kiện**<br>
  Đọc theo lô nhỏ từ PostgreSQL, đánh dấu sau khi xử lý. Lưu attempt_count và thời điểm thử lại. Tạm dùng consumer nội bộ.<br>
  **Tự kiểm** · Dừng worker sau xử lý trước khi xác nhận. Khởi động lại và chứng minh có thể nhận trùng.
- [ ] **03/02 · Khử trùng và cô lập lỗi**<br>
  Ghi dấu event_id cùng kết quả consumer trong một transaction. Cách ly sự kiện sai schema sau số lần thử giới hạn.<br>
  **Tự kiểm** · Phát lại 100 sự kiện hai lần. Chỉ có 100 kết quả. Một sự kiện sai không cản sự kiện tốt và có thể xử lý lại.
- [ ] **11/02 · Chốt bản giao dịch v0.1**<br>
  Mô phỏng hai ca độc lập từ A=100, B=20. Lỗi trước commit hoặc mất phản hồi sau commit. Dự đoán trạng thái rồi retry 30 cùng khóa. Xuất CSV giả lập.<br>
  **Tự kiểm** · Mỗi ca kết thúc 70/50, hai bút toán, một outbox. Dành 30 phút nhờ bạn chạy v0.1 từ README. Ghi phản hồi vào PR hoặc đánh dấu chỉ tự kiểm.

**Bài chính · 45 phút** · [#102 Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) · Dự phòng nếu đã biết bài chính [#994 Rotting Oranges](https://leetcode.com/problems/rotting-oranges/)<br>
**Biến thể · 45 phút** · Tìm sự kiện đầu tiên tại hoặc sau mốc t trong log đã sắp xếp. Thử ba mốc trùng và trường hợp hết log.<br>
**Phỏng vấn** · What happens when the worker sees the same event twice?<br>
**Tài liệu** · [AWS • Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) · [AWS • Thử lại an toàn](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [IBM • Dữ liệu AML tổng hợp](https://github.com/IBM/AML-Data)

**Nghiệm thu** · Lỗi trước commit và mất phản hồi sau commit đều cho đúng một lần chuyển. Người khác chạy v0.1 từ README.

### Tuần 7 · Python và dữ liệu giao dịch · 15/02–18/02

**Đầu ra** · Bộ dữ liệu theo thời gian và test chống nhìn trước.

- [ ] **15/02 · Đọc dữ liệu bằng Python**<br>
  Tạo venv, học hàm, list, dict, đọc CSV với csv.DictReader và viết pytest cho 20 dòng mô phỏng từ PayAI.<br>
  **Tự kiểm** · Tính tổng theo tài khoản và đối chiếu bằng SQL. Test dòng thiếu trường và trường số sai kiểu.
- [ ] **16/02 · Hiểu dữ liệu AML tổng hợp**<br>
  Lấy mẫu IBM AML-Data theo điều kiện sử dụng. Ghi nguồn, giấy phép, cột, thời gian, tỷ lệ nhãn và đơn vị tiền.<br>
  **Tự kiểm** · Tạo data card, đếm số nhãn dương theo ngày và kiểm tra trùng dòng. Nếu thiếu nhãn, mở rộng mẫu trước khi huấn luyện.
- [ ] **17/02 · Chia tập theo thời gian**<br>
  Cắt train, validation và test theo mốc ngày tăng dần. Giữ nguyên thứ tự thời gian, tách timestamp trùng cùng phía. Khóa tập test.<br>
  **Tự kiểm** · Lưu mốc cắt và checksum. Kiểm tra không chồng thời gian, đủ hai lớp ở mỗi tập, chỉ fit bộ chuẩn hóa trên train.
- [ ] **18/02 · Tạo đặc trưng quá khứ**<br>
  Tính số giao dịch đi và tổng tiền cùng loại trong 1 giờ trước t, cùng log số tiền hiện tại. Xử lý cả nhóm cùng timestamp rồi mới cập nhật lịch sử.<br>
  **Tự kiểm** · Thêm giao dịch tương lai và thay nhãn. Vector quá khứ phải bất biến. Kiểm tra tay cửa sổ [t−1h, t) bằng 5 dòng.

**Bài chính · 45 phút** · [#56 Merge Intervals](https://leetcode.com/problems/merge-intervals/) · Dự phòng nếu đã biết bài chính [#57 Insert Interval](https://leetcode.com/problems/insert-interval/)<br>
**Biến thể · 45 phút** · Xử lý hàng đợi có giao dịch trùng và một lần thất bại tạm thời. Thử lại hữu hạn, giữ thứ tự lệnh độc lập.<br>
**Phỏng vấn** · Which features were actually available at decision time?<br>
**Tài liệu** · [Python • Cú pháp và mô-đun](https://docs.python.org/3/tutorial/) · [IBM • Dữ liệu AML tổng hợp](https://github.com/IBM/AML-Data) · [scikit-learn • Tránh rò rỉ dữ liệu](https://scikit-learn.org/stable/common_pitfalls.html)

### Tuần 8 · Mô hình đối chứng · 22/02–25/02

**Đầu ra** · Bảng so sánh theo ngân sách cảnh báo.

- [ ] **22/02 · Đặt ngân sách kiểm tra**<br>
  Chọn ví dụ tối đa 20 cảnh báo/ngày. Viết hàm tính precision@K, recall@K theo ngày rồi tổng hợp và AP trên toàn tập.<br>
  **Tự kiểm** · Với 10 giao dịch, 2 dương và top 3 trúng một, precision là 1/3 và recall là 1/2. Ghi cách xử lý ngày rỗng.
- [ ] **23/02 · So sánh quy tắc đơn giản**<br>
  Xếp hạng theo số tiền trong từng loại tiền hoặc tần suất. Lưu cùng danh sách ID và nhãn để mọi mô hình đánh giá trên cùng mẫu.<br>
  **Tự kiểm** · Báo tỷ lệ dương, AP, số cảnh báo và recall@20 trên validation. Giải thích vì sao accuracy có thể rất cao dù bỏ sót hết.
- [ ] **24/02 · Huấn luyện hồi quy logistic**<br>
  Viết pipeline chuẩn hóa và LogisticRegression. Lưu random seed, phiên bản thư viện và tên đặc trưng.<br>
  **Tự kiểm** · So sánh có và không cân bằng lớp trên validation. Lưu confusion matrix ở ngưỡng chọn từ validation.
- [ ] **25/02 · Phân tích cảnh báo sai và bỏ sót**<br>
  Trên validation, lấy tối đa 10 cảnh báo sai và 10 ca bỏ sót. Ghi số thực có, nhóm nguyên nhân và phân biệt lỗi dữ liệu với giới hạn mô hình.<br>
  **Tự kiểm** · Chọn hai ca để viết test cho dữ liệu đầu vào hoặc xếp hạng. Giữ kín tập test. Đề xuất thay đổi kèm điều kiện bác bỏ.

**Bài chính · 45 phút** · [#347 Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) · Dự phòng nếu đã biết bài chính [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/)<br>
**Biến thể · 45 phút** · Gộp các khoảng worker ngừng hoạt động để tránh đếm hai lần. Nêu quy ước khi hai khoảng chạm nhau.<br>
**Phỏng vấn** · How would you rank alerts if analysts can review only twenty per day?<br>
**Tài liệu** · [scikit-learn • Average precision](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html) · [scikit-learn • Tránh rò rỉ dữ liệu](https://scikit-learn.org/stable/common_pitfalls.html) · [IBM • Dữ liệu AML tổng hợp](https://github.com/IBM/AML-Data)

### Tuần 9 · Tự huấn luyện với PyTorch · 01/03–04/03

**Đầu ra** · Checkpoint MLP và báo cáo mô hình.

- [ ] **01/03 · Học tensor qua một batch**<br>
  Chuyển đặc trưng sang float32. Dựng Dataset, DataLoader và một lớp Linear. Tự tính một logit trước khi dùng autograd.<br>
  **Tự kiểm** · Kiểm tra shape, dtype, gradient hữu hạn và kết quả phép nhân trên ví dụ hai đặc trưng.
- [ ] **02/03 · Viết vòng lặp huấn luyện**<br>
  Dựng MLP nhỏ Linear → ReLU → Linear. Dùng BCEWithLogitsLoss, zero_grad, backward, step. Thử học thuộc 32 mẫu đủ hai lớp.<br>
  **Tự kiểm** · Vẽ loss theo epoch. Kiểm tra tham số thực sự thay đổi và giải thích vì sao không sigmoid hai lần.
- [ ] **03/03 · Chọn checkpoint**<br>
  Huấn luyện với ba seed, dừng sớm theo AP validation. Dùng eval và inference_mode khi đánh giá. Lưu state_dict cùng schema.<br>
  **Tự kiểm** · Nạp lại trên CPU, đối chiếu dự đoán. Báo trung bình và khoảng dao động, lưu cả lần kém nhất.
- [ ] **04/03 · Đánh giá trên tập giữ kín**<br>
  Chọn giữa quy tắc, logistic và MLP trên validation theo recall với tối đa 20 cảnh báo/ngày. Nếu hòa ưu tiên đơn giản. Khóa cấu hình rồi chấm test một lần.<br>
  **Tự kiểm** · Lưu model card gồm AP, recall@20, sai dương, sai âm, hạn chế nhãn AML mô phỏng. MLP ở bài ONNX là mẫu học tích hợp dù mô hình khác thắng.

**Bài chính · 45 phút** · [#54 Spiral Matrix](https://leetcode.com/problems/spiral-matrix/) · Dự phòng nếu đã biết bài chính [#73 Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/)<br>
**Biến thể · 45 phút** · Chọn tối đa 20 cảnh báo khác ID mỗi ngày. Xử lý đồng điểm theo ID và thử ngày chỉ có 3 cảnh báo.<br>
**Phỏng vấn** · When would you choose logistic regression over an MLP?<br>
**Tài liệu** · [PyTorch • Huấn luyện và đánh giá](https://docs.pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html) · [scikit-learn • Average precision](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html) · [PyTorch • Đọc profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)

**Nghiệm thu** · Chốt lựa chọn trên validation với tối đa 20 cảnh báo/ngày trước khi chấm test. Giải thích ca bỏ sót.

### Tuần 10 · Chuyển mô hình sang ONNX · 08/03–11/03

**Đầu ra** · Cùng một vector cho điểm nhất quán trên Python và JVM.

- [ ] **08/03 · Khóa hợp đồng đầu vào**<br>
  Lưu thứ tự đặc trưng, đơn vị tiền, cách xử lý thiếu, mean, scale và phiên bản. Tạo bộ 100 mẫu gồm biên và trường hợp bình thường.<br>
  **Tự kiểm** · Đảo hai cột phải bị phát hiện. So sánh thủ công một dòng từ giá trị thô đến tensor chuẩn hóa.
- [ ] **09/03 · Xuất mô hình ở chế độ đánh giá**<br>
  Xuất MLP PyTorch sang ONNX, cố định phiên bản opset tương thích. Đưa chuẩn hóa và sigmoid vào đúng một nơi.<br>
  **Tự kiểm** · Đối chiếu PyTorch với ONNX Runtime Python cho 100 mẫu, lưu sai số tuyệt đối lớn nhất và các mẫu sát ngưỡng.
- [ ] **10/03 · Chấm điểm trên JVM**<br>
  Nạp một OrtSession khi ứng dụng khởi động, quản lý vòng đời tensor bằng try-with-resources. Gắn model_version vào kết quả.<br>
  **Tự kiểm** · Chạy 1.000 lần trên CPU. Kiểm tra shape sai trả lỗi rõ ràng và tài nguyên được đóng.
- [ ] **11/03 · Đối chiếu Java và Python**<br>
  Cho Java đọc cùng fixture và so với Python trong CI. Đặt mục tiêu ban đầu max |Δscore| ≤ 10⁻⁵ cho float32.<br>
  **Tự kiểm** · Lưu giá trị thực, kiểm tra cả quyết định đổi phía tại ngưỡng. Nếu sai, định vị ở tiền xử lý, mô hình hay hậu xử lý.

**Bài chính · 45 phút** · [#36 Valid Sudoku](https://leetcode.com/problems/valid-sudoku/) · Dự phòng nếu đã biết bài chính [#238 Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/)<br>
**Biến thể · 45 phút** · Tìm dòng và cột sai đầu tiên giữa hai ma trận đặc trưng trong ngưỡng sai số. Thử lệch kích thước.<br>
**Phỏng vấn** · How would you locate a difference between Python and Java scores?<br>
**Tài liệu** · [PyTorch • Xuất ONNX](https://docs.pytorch.org/docs/stable/onnx.html) · [ONNX Runtime • Suy luận trong Java](https://onnxruntime.ai/docs/get-started/with-java.html) · [PyTorch • Huấn luyện và đánh giá](https://docs.pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html)

### Tuần 11 · Chấm điểm sau khi ghi sổ · 15/03–18/03

**Đầu ra** · Chế độ quan sát không can thiệp giao dịch.

- [ ] **15/03 · Tạo đặc trưng trực tuyến**<br>
  Tính lại cửa sổ từ sự kiện, loại bản ghi trùng. Định nghĩa xử lý sự kiện đến muộn và tỷ giá không có trong mô phỏng.<br>
  **Tự kiểm** · So sánh vector với Python trên luồng đảo thứ tự, trùng giờ và giao dịch đầu tiên của ví.
- [ ] **16/03 · Nối consumer với ONNX**<br>
  Ghi risk_scores theo khóa event_id và model_version. Giữ suy luận ngoài transaction ghi sổ. Ghi thời điểm sự kiện, đặc trưng và kết quả.<br>
  **Tự kiểm** · Theo một trace từ API đến điểm. Phát lại sự kiện không tăng số dòng cùng phiên bản.
- [ ] **17/03 · Tạo hàng chờ rà soát**<br>
  Liệt kê cảnh báo top K theo ngày đã kết thúc, giới hạn quyền xem. Phân biệt điểm thời gian thực với xếp hạng cuối ngày.<br>
  **Tự kiểm** · Test đồng điểm với quy tắc phụ cố định. Kiểm tra cảnh báo không tự động khóa ví, đảo tiền hay gắn nhãn người dùng.
- [ ] **18/03 · Xử lý khi mô hình hỏng**<br>
  Thử thiếu tệp, sai schema và quá hạn xử lý. Đưa vào trạng thái chờ chấm lại, có giới hạn hàng đợi và cảnh báo.<br>
  **Tự kiểm** · Tắt mô hình trong lúc chuyển tiền. Khôi phục, xử lý backlog và đối soát. Không gán điểm 0 khi chưa có kết quả.

**Bài chính · 45 phút** · [#155 Min Stack](https://leetcode.com/problems/min-stack/) · Dự phòng nếu đã biết bài chính [#150 Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/)<br>
**Biến thể · 45 phút** · Đổi thứ tự cột theo schema bằng bảng chỉ số. Từ chối cột thiếu và cột trùng trước khi suy luận.<br>
**Phỏng vấn** · Can a model outage affect balances in your design?<br>
**Tài liệu** · [ONNX Runtime • Suy luận trong Java](https://onnxruntime.ai/docs/get-started/with-java.html) · [AWS • Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) · [Google SRE • Giám sát dịch vụ](https://sre.google/sre-book/monitoring-distributed-systems/)

### Tuần 12 · Vận hành phiên bản mô hình · 22/03–25/03

**Đầu ra** · Bản v0.2 theo dõi được và có thể quay lui.

- [ ] **22/03 · Đặt chỉ số vận hành**<br>
  Chốt hạn D. Trong nhóm giao dịch đã đến hạn, tính tỷ lệ có điểm trong D trên toàn bộ nhóm. Đếm cả giao dịch chưa có điểm ở mẫu số. Theo dõi tuổi outbox và lỗi.<br>
  **Tự kiểm** · Dừng worker. Với 8 đúng hạn, 1 trễ, 1 mất, kết quả là 80%. Khi chưa có lệnh đến hạn hiển thị chưa đủ dữ liệu. Đối chiếu bằng SQL.
- [ ] **23/03 · Theo dõi chất lượng đầu vào**<br>
  Đo tỷ lệ thiếu và phân phối score theo phiên bản. Mô phỏng thay đổi phân phối số tiền ở một luồng riêng.<br>
  **Tự kiểm** · Chỉ ra thay đổi phân phối. Phân biệt drift với giảm recall khi chưa có nhãn.
- [ ] **24/03 · So sánh hai phiên bản**<br>
  Chạy song song phiên bản A và B trên cùng bản sao sự kiện. Kiểm tra checksum và schema trước khi nạp, giữ A để rollback.<br>
  **Tự kiểm** · So khác biệt điểm và độ trễ. Thử tệp không tương thích, A phải tiếp tục phục vụ.
- [ ] **25/03 · Diễn tập quay lui**<br>
  Viết hướng dẫn phát hiện, tắt B, trở lại A và xử lý lại backlog. Chốt điều kiện rollback trước khi chạy.<br>
  **Tự kiểm** · Đo thời gian khôi phục và số sự kiện còn thiếu. Lưu log xác nhận không ghi lại tiền khi chạy lại mô hình.

**Bài chính · 45 phút** · [#198 House Robber](https://leetcode.com/problems/house-robber/) · Dự phòng nếu đã biết bài chính [#309 Best Time to Buy and Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/)<br>
**Biến thể · 45 phút** · Tính tuổi lớn nhất của hàng đợi tại mỗi lần thêm hoặc lấy sự kiện ra. Kiểm tra hàng đợi rỗng.<br>
**Phỏng vấn** · How do you roll back one model without losing audit history?<br>
**Tài liệu** · [Google SRE • Giám sát dịch vụ](https://sre.google/sre-book/monitoring-distributed-systems/) · [Google SRE • Phân tích sự cố](https://sre.google/sre-book/postmortem-culture/) · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html)

**Nghiệm thu** · Điểm Python và Java khớp trong ngưỡng. Đếm cả lệnh quá hạn chưa có điểm. Khôi phục worker và đối soát.

### Tuần 13 · Đường cơ sở hiệu năng · 29/03–01/04

**Đầu ra** · Bộ chạy tải k6 có thể lặp lại.

- [ ] **29/03 · Chốt kịch bản đo**<br>
  Ghi CPU, RAM, JDK, DB, seed, tỷ lệ ví nóng và cấu hình pool. Tách dữ liệu đo khỏi dữ liệu test ML.<br>
  **Tự kiểm** · Chạy smoke test và đối soát. Chọn ngưỡng p99, lỗi và thời hạn cảnh báo dựa vào lần chạy đầu, ghi rõ là mục tiêu lab.
- [ ] **30/03 · Tạo tải có tốc độ đến cố định**<br>
  Chạy k6 constant-arrival-rate, tách warm-up và retry. Giữ tốc độ, so số VU quá ít với đủ VU. Ghi CPU máy phát, JVM và DB.<br>
  **Tự kiểm** · So số lượt dự kiến, thực chạy, dropped_iterations và commit. Chỉ dùng lượt chuẩn không rớt vòng để so A/B. Nếu quá tải, hạ tốc độ và đo lại.
- [ ] **31/03 · Đo hai đường xử lý**<br>
  Chạy API riêng và API kèm worker với cùng cấu hình. Đo độ trễ client, thời gian chờ chấm điểm và throughput thành công riêng.<br>
  **Tự kiểm** · Lưu p50, p95, p99, lỗi, timeout, CPU và RAM. Không gộp thời gian API với thời gian đến khi có điểm.
- [ ] **01/04 · Tái lập kết quả**<br>
  Chạy ít nhất ba lượt đo mỗi cấu hình, ghi thời lượng và số mẫu. Báo median p99 từng lượt cùng khoảng dao động.<br>
  **Tự kiểm** · Giữ log thô và cờ cấu hình. Kiểm tra đối soát và đặt k6 thresholds khiến CI báo lỗi khi vi phạm.

**Bài chính · 45 phút** · [#703 Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/) · Dự phòng nếu đã biết bài chính [#973 K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/)<br>
**Biến thể · 45 phút** · Cho log trạng thái chấm điểm, đếm đúng hạn, trễ và thiếu sau khi loại trùng. Kiểm tra sự kiện đúng hạn sát biên.<br>
**Phỏng vấn** · What does p99 hide when clients time out?<br>
**Tài liệu** · [Grafana k6 • Ngưỡng kiểm thử](https://grafana.com/docs/k6/latest/using-k6/thresholds/) · [Google SRE • Giám sát dịch vụ](https://sre.google/sre-book/monitoring-distributed-systems/)

### Tuần 14 · Tối ưu có đối chứng · 05/04–08/04

**Đầu ra** · Một thay đổi có số đo trước và sau.

- [ ] **05/04 · Xác định điểm nghẽn**<br>
  Lấy JFR và EXPLAIN ANALYZE trên dữ liệu thử. Đo thời gian preprocessing và suy luận riêng. Chỉ chọn một điểm nóng.<br>
  **Tự kiểm** · Lưu trace và giả thuyết có thể sai. Giải thích chỉ số nào sẽ thay đổi nếu giả thuyết đúng.
- [ ] **06/04 · Thay đổi một biến**<br>
  Thử index cho truy vấn cửa sổ hoặc tái sử dụng vùng đệm phù hợp với trace. Giữ nguyên tải, dữ liệu và phần cứng.<br>
  **Tự kiểm** · Chạy A/B theo thứ tự xen kẽ, ít nhất ba cặp. Ghi tác động đến p99, CPU, RAM và số lỗi.
- [ ] **07/04 · Thử bác bỏ giả thuyết hiệu năng**<br>
  Dùng lại kịch bản A/B, thay phân bố ví nóng. Dự đoán điểm nghẽn có dịch chuyển không rồi đối chiếu trace với p99.<br>
  **Tự kiểm** · Loại lượt máy phát quá tải. Kiểm tra số dư, điểm và lỗi. Chỉ thử gom lô thay cho bài này nếu suy luận là nút thắt.
- [ ] **08/04 · Quyết định giữ hay bỏ**<br>
  Tổng hợp bảng kết quả, đối soát số dư và parity. Nếu không vượt dao động tự nhiên hoặc tăng lỗi, quay lại bản cũ.<br>
  **Tự kiểm** · Viết ADR một trang với lệnh chạy lại. Chỉ mở nhánh GPU nếu profiler cho thấy chi phí tính toán đủ lớn.

**Bài chính · 45 phút** · [#128 Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) · Dự phòng nếu đã biết bài chính [#11 Container With Most Water](https://leetcode.com/problems/container-with-most-water/)<br>
**Biến thể · 45 phút** · Giữ k mẫu chậm nhất khi đọc log theo luồng. Trả kết quả ổn định khi bằng nhau và khi ít hơn k dòng.<br>
**Phỏng vấn** · What evidence would make you revert this optimization?<br>
**Tài liệu** · [PyTorch • Đọc profiler](https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html) · [PostgreSQL • Khóa và deadlock](https://www.postgresql.org/docs/current/explicit-locking.html) · [Grafana k6 • Ngưỡng kiểm thử](https://grafana.com/docs/k6/latest/using-k6/thresholds/)

### Tuần 15 · Độ mới dữ liệu và sửa lỗi qua PR · 12/04–15/04

**Đầu ra** · Bảng kết quả theo độ trễ và PR sửa một ticket mới.

- [ ] **12/04 · Đặt câu hỏi nghiên cứu**<br>
  Đọc bài GFP và ghi khác biệt giữa trích xuất đặc trưng đồ thị và trì hoãn cập nhật. Đăng ký trước các mức trễ 0, 5 và 60 phút.<br>
  **Tự kiểm** · Viết giả thuyết, cơ chế bác bỏ, mô hình cố định, chỉ số và rủi ro. Kiểm tra độ phân giải thời gian của dữ liệu.
- [ ] **13/04 · Phát lại luồng lịch sử**<br>
  Với mức trễ d, tính đặc trưng từ lịch sử ở [t−d−1h, t−d). Giữ nguyên giao dịch hiện tại. Dùng lát thời gian nghiên cứu riêng hoặc ghi rõ phân tích thăm dò.<br>
  **Tự kiểm** · Dùng ví dụ tay kiểm tra biên, sự kiện đến muộn và không đọc tương lai. Đặt d=0 phải khớp bản gốc.
- [ ] **14/04 · Đo chất lượng và độ trễ**<br>
  Giữ cùng ID, mô hình, K, tải và seed. Đo AP, recall@20 theo ngày và p99 đến khi có điểm. Báo riêng độ cũ dữ liệu.<br>
  **Tự kiểm** · Vẽ biểu đồ theo d, ghi số nhãn dương và biên dao động qua ngày. Không suy ra tốc độ thực từ replay offline.
- [ ] **15/04 · Sửa lỗi từ ticket của người khác**<br>
  Nhờ bạn giao một lỗi mới chỉ có triệu chứng và tiêu chí chấp nhận. Tái hiện trên nhánh riêng, viết test đỏ, sửa nhỏ nhất, mở PR. Giới hạn ba giờ.<br>
  **Tự kiểm** · Đính kèm lệnh, log đỏ và xanh, rủi ro và phản hồi review. Nếu tự tạo lỗi, ghi rõ chưa được đánh giá độc lập.

**Bài chính · 45 phút** · [#567 Permutation in String](https://leetcode.com/problems/permutation-in-string/) · Dự phòng nếu đã biết bài chính [#121 Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)<br>
**Biến thể · 45 phút** · Tìm chuỗi phút vi phạm SLO liên tiếp dài nhất từ log lộn xộn. Xử lý phút bị trùng.<br>
**Phỏng vấn** · How do stale features change the quality of alerts?<br>
**Tài liệu** · [GFP • Đặc trưng đồ thị thời gian thực](https://arxiv.org/abs/2402.08593) · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html) · [scikit-learn • Average precision](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html)

**Nghiệm thu** · Tái lập phép đo A/B. Nhận lỗi mới, thêm test hồi quy, sửa qua PR và phản hồi người duyệt.

### Tuần 16 · Phát hành an toàn · 19/04–22/04

**Đầu ra** · Gói chạy local có hướng dẫn khôi phục.

- [ ] **19/04 · Đóng gói dịch vụ**<br>
  Dựng Compose gồm API, PostgreSQL và worker. Chạy không phải root, cấu hình bằng biến môi trường, chỉ mở cổng local cần thiết.<br>
  **Tự kiểm** · Tạo DB trống, chạy migration, health check và smoke test. Thử thiếu cấu hình để thấy thông báo rõ.
- [ ] **20/04 · Rà soát trước phát hành**<br>
  Kiểm tra quyền, log, giới hạn tài nguyên, dependency và dữ liệu trong image. Đảm bảo bộ mẫu có quyền phân phối.<br>
  **Tự kiểm** · Lưu checklist và xử lý lỗi nghiêm trọng. Kiểm tra không có bí mật hoặc giao dịch thật trong lịch sử công khai.
- [ ] **21/04 · Khôi phục dữ liệu**<br>
  Sao lưu DB mô phỏng, phục hồi vào DB mới, kiểm tra schema, sổ cái, outbox và risk_scores trước khi mở dịch vụ.<br>
  **Tự kiểm** · Đo thời gian phục hồi, số bản ghi mất theo mốc sao lưu và kết quả đối soát. Không thử trên dữ liệu thật.
- [ ] **22/04 · Diễn tập sự cố**<br>
  Nhờ bạn chọn kín một lỗi trên máy thử, như dừng worker hoặc sai cấu hình mô hình. Trong 45 phút phát hiện, báo tác động, phục hồi và đối soát.<br>
  **Tự kiểm** · Ghi mốc thời gian, số sự kiện còn thiếu và số dư. Viết test hồi quy và nhờ người khác chạy lại hướng dẫn. Ghi rõ phần cần trợ giúp.

**Bài chính · 45 phút** · [#207 Course Schedule](https://leetcode.com/problems/course-schedule/) · Dự phòng nếu đã biết bài chính [#210 Course Schedule II](https://leetcode.com/problems/course-schedule-ii/)<br>
**Biến thể · 45 phút** · Đếm lệnh trong cửa sổ một giờ với nhiều dòng cùng thời điểm. Không tính dòng hiện tại hoặc dòng tương lai.<br>
**Phỏng vấn** · What did the recovery drill prove and what did it miss?<br>
**Tài liệu** · [Google SRE • Phân tích sự cố](https://sre.google/sre-book/postmortem-culture/) · [OWASP • Quyền truy cập từng đối tượng](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) · [Spring Boot • Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html)

### Tuần 17 · Hồ sơ kỹ sư · 26/04–29/04

**Đầu ra** · Repo, demo và CV dựa trên số đo.

- [ ] **26/04 · Viết README cho người review**<br>
  Đưa vấn đề, sơ đồ luồng, lệnh chạy, giới hạn và bảng kết quả có nguồn lên đầu. Tách tài liệu dài thành ADR.<br>
  **Tự kiểm** · Nhờ người khác hoặc tự thử từ thư mục sạch. Ghi thời gian đến giao dịch đầu và sửa chỗ bị kẹt.
- [ ] **27/04 · Quay demo kỹ thuật**<br>
  Trong 3 phút, cho thấy chuyển tiền, mất phản hồi, retry, điểm AI và rollback. Dùng dữ liệu giả, ẩn thông tin cá nhân.<br>
  **Tự kiểm** · Gắn mốc thời gian và link đến test cho từng khẳng định. Kiểm tra video có thể xem mà không cần môi trường dev.
- [ ] **28/04 · Đối chiếu hồ sơ với vị trí**<br>
  Viết ba dòng CV có số đo từ repo. Đối chiếu Java backend và AI systems với yêu cầu thực tế. Dẫn một PR, một lần đo tải và một biên bản phục hồi của PayAI.<br>
  **Tự kiểm** · Đánh dấu kỹ năng còn thiếu so với tin tuyển dụng đã chọn. Không tự nhận kinh nghiệm triển khai ngân hàng thực.
- [ ] **29/04 · Tập trình bày tiếng Anh**<br>
  Soạn ba câu chuyện ngắn về race condition, rò rỉ dữ liệu và tối ưu không hiệu quả. Nói không nhìn ghi chú.<br>
  **Tự kiểm** · Ghi âm mỗi câu tối đa 90 giây. Có quyết định cá nhân, phương án bị loại, số đo và bài học.

**Bài chính · 45 phút** · [#621 Task Scheduler](https://leetcode.com/problems/task-scheduler/) · Dự phòng nếu đã biết bài chính [#981 Time Based Key-Value Store](https://leetcode.com/problems/time-based-key-value-store/)<br>
**Biến thể · 45 phút** · Lập thứ tự khởi động dịch vụ từ danh sách phụ thuộc. Báo vòng lặp và hỗ trợ dịch vụ độc lập.<br>
**Phỏng vấn** · What did you build yourself and which test supports that claim?<br>
**Tài liệu** · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html) · [NVIDIA • Yêu cầu JR2031426](https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/job/Vietnam-Hanoi/AI-Acceleration-and-Optimization-Intern---2027_JR2031426) · [Google SRE • Giám sát dịch vụ](https://sre.google/sre-book/monitoring-distributed-systems/)

### Tuần 18 · Bảo vệ dự án · 03/05–06/05

**Đầu ra** · Bản v1.0 và biên bản tự đánh giá.

- [ ] **03/05 · Nâng cấp trên dữ liệu phiên bản cũ**<br>
  Nhận một thay đổi schema mới. Nâng cấp bản có dữ liệu mô phỏng từ phiên bản cũ, kiểm tra rollout và đường phục hồi khi nâng cấp lỗi.<br>
  **Tự kiểm** · So ID, số dư, bút toán, outbox trước và sau. Gửi lại cùng khóa cũ không được ghi nợ thêm. Lưu log, thời gian và mọi gợi ý đã dùng.
- [ ] **04/05 · Phỏng vấn thiết kế**<br>
  Trong 45 phút, vẽ lại luồng khi tải tăng 10 lần. Thảo luận pool, backpressure, ordering, ngưỡng cảnh báo và lỗi mô hình.<br>
  **Tự kiểm** · Nêu giới hạn từng lớp bằng số đo. Giải thích điều kiện cần để tách worker hay thêm broker.
- [ ] **05/05 · Chạy bộ nghiệm thu cuối**<br>
  Từ clone sạch, chạy test quyền, trùng lệnh, đối soát, leakage, parity, tải và rollback. Ghi kết quả từng nhóm cùng commit.<br>
  **Tự kiểm** · Nếu sai số dư, sai quyền hoặc dùng dữ liệu tương lai, hoãn phát hành và sửa trước. Tách các chỉ số chưa đo.
- [ ] **06/05 · Bảo vệ phiên bản v1.0**<br>
  Demo trực tiếp và trả lời ba câu phản biện. Gắn tag khi đã đạt các điều kiện, lưu danh sách giới hạn và kế hoạch 30 ngày OJT.<br>
  **Tự kiểm** · Xuất hồ sơ minh chứng. Chỉ chọn một hướng tiếp theo từ phản hồi và số đo. Không suy ra thứ hạng nghề nghiệp từ XP.

**Bài chính · 45 phút** · [#146 LRU Cache](https://leetcode.com/problems/lru-cache/) · Dự phòng nếu đã biết bài chính [#200 Number of Islands](https://leetcode.com/problems/number-of-islands/)<br>
**Biến thể · 45 phút** · Lập lịch retry có thời gian chờ và giới hạn số lần. Nêu vì sao xóa khóa khỏi cache chưa đủ bảo vệ số dư.<br>
**Phỏng vấn** · How would you handle ten times the load while preserving correctness?<br>
**Tài liệu** · [Google • Review mã nguồn](https://google.github.io/eng-practices/review/reviewer/looking-for.html) · [Google SRE • Phân tích sự cố](https://sre.google/sre-book/postmortem-culture/) · [NVIDIA • Yêu cầu JR2031426](https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/job/Vietnam-Hanoi/AI-Acceleration-and-Optimization-Intern---2027_JR2031426)

**Nghiệm thu** · Xử lý sự cố do người khác chọn trong 45 phút, báo tác động, phục hồi và đối soát. Bảo vệ số đo từ bản sạch.

## Gợi ý đọc thêm khi chuẩn bị hồ sơ OJT

Câu hỏi tuần 15 là khi dữ liệu lịch sử đến chậm, chất lượng xếp hạng ở cùng ngân sách cảnh báo thay đổi thế nào. Giữ nguyên mô hình, tập ID, múi giờ và số cảnh báo. Ghi số ngày có nhãn dương, độ trễ đầu cuối, average precision và recall@20. So sánh với mốc không chậm. Nếu chỉ phát lại dữ liệu cũ, ghi rõ hạn chế khi suy luận về hệ thống thực. Xem [GFP • Đặc trưng đồ thị thời gian thực](https://arxiv.org/abs/2402.08593).

Ưu tiên PR sửa lỗi, báo cáo đo tải có lệnh tái lập và biên bản phục hồi. Ghi dự án cá nhân mô phỏng. Không suy ra kinh nghiệm vận hành ngân hàng từ các bài lab.

**Câu lệnh tự phản biện cuối tuần**

> Hãy đóng vai người duyệt mã của nhóm thanh toán. Chỉ dựa trên phần thay đổi, lệnh chạy và kết quả mình cung cấp. Kiểm tra một bất biến nghiệp vụ và một tình huống lỗi, rồi nêu phép thử nhỏ nhất có thể bác bỏ kết luận của mình. Phân biệt điều đã chứng minh, giả định và điều chưa đo. Đặt một câu hỏi bằng tiếng Anh để mình tự trả lời. Chưa đưa đáp án trước lần thử đầu.
