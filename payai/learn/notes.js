const PayNotes = {
 "pay-w01-1": {
  "ask": "Một request đi đến đâu?",
  "why": "Spring Web nhận HTTP, tìm phương thức khớp đường dẫn và động từ rồi chuyển giá trị trả về thành JSON. Đặt controller dưới package chứa lớp chạy chính để Spring tìm thấy. Bắt đầu với Java 21, Maven, Web và Validation.",
  "pic": "web GET /api/status>java StatusController>file JSON>ok 200 OK",
  "steps": [
   "Tạo dự án Maven Java 21 với Spring Web và Validation. Mở thư mục có pom.xml. Đặt StatusController bên cạnh lớp Application.",
   "Chạy .\\mvnw.cmd test rồi .\\mvnw.cmd spring-boot:run. Tại cửa sổ khác chạy curl.exe -i http://localhost:8080/api/status.",
   "Trong test dùng MockMvc thực hiện get(\"/api/status\"), kiểm status().isOk() và jsonPath(\"$.status\").value(\"UP\")."
  ],
  "code": "@RestController\nclass StatusController {\n  @GetMapping(\"/api/status\")\n  Map<String,String> status() {\n    return Map.of(\"service\",\"PayAI\",\"status\",\"UP\");\n  }\n}",
  "rows": [
   [
    "Lệnh",
    "HTTP",
    "Quan sát"
   ],
   [
    "GET /api/status",
    "200",
    "status = UP"
   ],
   [
    "GET /api/typo",
    "404",
    "Sai đường dẫn"
   ],
   [
    "POST /api/status",
    "405",
    "Sai động từ"
   ]
  ],
  "tip": "Chạy mvnw.cmd spring-boot:run rồi mở http://localhost:8080/api/status. Nếu nhận 404, so đường dẫn và vị trí package trước khi sửa JSON. Ví dụ giả định chưa bật security.",
  "quiz": "HTTP 200 đã chứng minh PostgreSQL hoạt động chưa?",
  "answer": "Chưa. Hàm trên trả hằng số. Dùng MockMvc kiểm thêm $.service và $.status, rồi kiểm DB riêng ở chương 2."
 },
 "pay-w01-2": {
  "ask": "Một đồng cũng phải chính xác",
  "why": "Đơn vị nhỏ nhất của VND trong bài này là đồng. long biểu diễn số nguyên chính xác trong giới hạn kiểu. Chặn dữ liệu không hợp lệ ngay ở biên và kiểm tràn khi cộng tiền.",
  "pic": "file A → B>coin 30 VND>java Kiểm tra>ok Lệnh hợp lệ",
  "steps": [
   "Tạo TransferRequest.java. Dùng jakarta.validation.constraints và kiểm from khác to sau khi hai trường không rỗng.",
   "Dựng các input trong bảng, gọi Validator.validate(request). Thử thêm số vượt Long.MAX_VALUE ở lớp đọc JSON.",
   "Viết một test cho mỗi lỗi và một test hợp lệ. Dùng assertThrows với Math.addExact để thử tràn."
  ],
  "code": "record TransferRequest(\n  @NotBlank String from, @NotBlank String to,\n  @Positive long amountMinor,\n  @NotNull @Pattern(regexp=\"VND\") String currency\n) {}\n// Sau khi đã validate các trường\nif (r.from().equals(r.to())) throw new IllegalArgumentException();",
  "rows": [
   [
    "Từ → tới",
    "Tiền",
    "Kết quả"
   ],
   [
    "A → B",
    "30",
    "Nhận"
   ],
   [
    "A → A",
    "30",
    "Từ chối"
   ],
   [
    "A → B",
    "0",
    "Từ chối"
   ],
   [
    "A → B",
    "−1",
    "Từ chối"
   ]
  ],
  "tip": "Annotation chỉ phát huy tác dụng khi chạy validation, chẳng hạn @Valid trên request body. Cấu hình từ chối số thập phân khi đọc JSON để tránh cắt mất phần lẻ.",
  "quiz": "Ví đích đang có Long.MAX_VALUE, nhận thêm 1 thì sao?",
  "answer": "Math.addExact(balance, 1L) ném ArithmeticException. Chặn giao dịch và không ghi số dư bị tràn."
 },
 "pay-w01-3": {
  "ask": "Ai quyết định mã lỗi?",
  "why": "Một hợp đồng HTTP cần mô tả cả phản hồi và tác động lên dữ liệu. Hỏi người giao việc về đơn vị, quyền gửi và thao tác bấm hai lần. Ở bản giả lập, 202 diễn tả đã nhận để xử lý.",
  "pic": "web POST>file Kiểm DTO>java Nhận lệnh>clock 202",
  "steps": [
   "Chốt bốn trường from, to, amountMinor, currency. Tạo controller với @RequestBody và @Valid.",
   "Gửi JSON mẫu. Đưa lỗi nghiệp vụ về ProblemDetail qua @RestControllerAdvice và @ExceptionHandler.",
   "Viết ba test MockMvc theo bảng, kiểm status, contentType và không trả stack trace."
  ],
  "code": "@PostMapping(\"/api/transfers\")\nResponseEntity<Void> submit(\n    @Valid @RequestBody TransferRequest r) {\n  return ResponseEntity.accepted().build();\n}\n// Lỗi nghiệp vụ trong handler riêng\nProblemDetail.forStatusAndDetail(400, \"Ví phải khác nhau\");",
  "rows": [
   [
    "Điều kiện",
    "Thao tác",
    "Mong đợi"
   ],
   [
    "Hợp lệ",
    "Gửi 30",
    "202"
   ],
   [
    "Số tiền âm",
    "Gửi −1",
    "400"
   ],
   [
    "Cùng ví",
    "A → A",
    "400"
   ]
  ],
  "tip": "Đoạn controller minh họa đường hợp lệ. Thêm quy tắc hai ví khác nhau và trả ProblemDetail qua handler. Kiểm cả Content-Type lẫn trường status trong lỗi.",
  "quiz": "Nhận 202 có được hiện “Đã chuyển” không?",
  "answer": "Chỉ hiện “Đã nhận”. Hoàn tất cần trạng thái cuối do dịch vụ xác nhận. Chống gửi lặp nằm ở C5.1."
 },
 "pay-w01-4": {
  "ask": "Một lần chạy xanh chứng minh gì?",
  "why": "Maven chạy các pha theo thứ tự. test chạy unit test, verify đi xa hơn và có thể đánh giá integration test khi đã cấu hình plugin. Tạo một lần đỏ có chủ đích để chắc pipeline thật sự chạy test.",
  "pic": "file Pull request>java Maven>test Test đỏ>ok Sửa → xanh",
  "steps": [
   "Tạo .github/workflows/verify.yml. Dùng on: pull_request, jobs.verify.runs-on: ubuntu-latest và steps checkout, setup-java với Temurin 21.",
   "Thêm bước verify. Chạy cùng lệnh ở local, đổi UP thành DOWN trong test để thấy lỗi.",
   "Khôi phục kỳ vọng, chạy lại, so tên test và mã commit hai lượt. Lưu sơ đồ HTTP → controller → JSON."
  ],
  "code": "# Các bước sau checkout và setup Java 21\n- name: Verify\n  run: ./mvnw -B verify\n# Windows tại máy học\n# .\\mvnw.cmd -B verify",
  "rows": [
   [
    "Bản",
    "Kỳ vọng",
    "Kết quả"
   ],
   [
    "a1",
    "status = DOWN",
    "Đỏ"
   ],
   [
    "a2",
    "status = UP",
    "Xanh"
   ],
   [
    "a3",
    "Bỏ hết test",
    "Không đủ bằng chứng"
   ]
  ],
  "tip": "Đặt workflow chạy khi có pull_request. Trên Linux cần quyền chạy mvnw. So số test trong target/surefire-reports và sau này cả failsafe-reports.",
  "quiz": "Nếu cố tình làm sai mà CI vẫn xanh thì kiểm tra gì?",
  "answer": "Xem commit được chạy, tên test có khớp mẫu, cờ skip và báo cáo có chứa chính test đó không."
 },
 "pay-w02-1": {
  "ask": "Nâng cấp DB mà giữ được ví cũ",
  "why": "Migration là thay đổi có thứ tự và có lịch sử. V1 tạo ví, V2 tạo lệnh chuyển. Trên DB thử, ghi một ví sau V1 rồi chạy V2. So sánh với DB trống chạy cả hai phiên bản.",
  "pic": "db V1 · ví A>file Flyway V2>db Ví + lệnh>ok A còn 100",
  "steps": [
   "Thêm PostgreSQL driver, JDBC và Flyway kèm module PostgreSQL. Dùng DB thử trong bộ khởi động bên dưới.",
   "Đặt hai file V1 và V2 trong src/main/resources/db/migration. Chạy lần đầu với V1, thêm ví mẫu rồi khởi động lại với V2.",
   "Xem SELECT * FROM flyway_schema_history ORDER BY installed_rank. Kiểm A còn 100 và chèn số dư âm thất bại."
  ],
  "code": "-- V1__accounts.sql\nCREATE TABLE accounts(id text PRIMARY KEY,\n balance bigint NOT NULL CHECK(balance >= 0));\n-- V2__transfers.sql\nCREATE TABLE transfers(id text PRIMARY KEY,\n src text NOT NULL REFERENCES accounts(id),\n dst text NOT NULL REFERENCES accounts(id),\n amount bigint NOT NULL CHECK(amount > 0),\n status text NOT NULL, CHECK(src <> dst));",
  "rows": [
   [
    "Khởi điểm",
    "Thao tác",
    "Sau chạy"
   ],
   [
    "DB trống",
    "V1 rồi V2",
    "Hai bảng"
   ],
   [
    "V1 có A",
    "Thêm V2",
    "A còn 100"
   ],
   [
    "Đã có V2",
    "Chạy lại",
    "Không lặp"
   ]
  ],
  "tip": "Đặt file trong db/migration. Không sửa migration đã chạy để chữa schema. Tạo bản kế tiếp và kiểm lịch sử Flyway. Tách fixture khỏi migration.",
  "quiz": "Vì sao vừa CHECK vừa NOT NULL?",
  "answer": "CHECK có thể cho qua biểu thức có kết quả UNKNOWN. NOT NULL chặn giá trị bị thiếu."
 },
 "pay-w02-2": {
  "ask": "Làm sao phân biệt đã lưu và đã chuyển?",
  "why": "PENDING chỉ có nghĩa lệnh đã được ghi nhận. Tạo ID một lần, truyền giá trị riêng qua JDBC và chỉ trả ID sau khi ghi thành công. Truy vấn lại bằng kết nối khác để xác nhận commit.",
  "pic": "web POST 30>java JdbcTemplate>db T7 PENDING>web GET T7",
  "steps": [
   "Dùng ví A và B. Tạo repository dùng JdbcTemplate và tạo ID qua UUID.randomUUID().toString().",
   "Đặt đoạn INSERT trong service, dùng đúng thứ tự tham số. Gọi từ controller và trả ID kèm PENDING.",
   "Dừng rồi chạy lại ứng dụng, truy vấn SELECT * FROM transfers WHERE id='T7' với ID thực. Thử thêm ví X không tồn tại."
  ],
  "code": "String sql = \"\"\"\n INSERT INTO transfers(id,src,dst,amount,status)\n VALUES (?,?,?,?,'PENDING')\n \"\"\";\nint n = jdbc.update(sql, id, r.from(), r.to(), r.amountMinor());\nassertEquals(1, n);",
  "rows": [
   [
    "Lệnh",
    "Ví đích",
    "Bản ghi"
   ],
   [
    "T7",
    "B có thật",
    "PENDING"
   ],
   [
    "T8",
    "X không có",
    "FK từ chối"
   ],
   [
    "Khởi động lại",
    "Tra T7",
    "Còn T7"
   ]
  ],
  "tip": "Nối chuỗi trực tiếp dễ làm hỏng câu SQL. Dùng tham số cho giá trị. Kiểm cả hai số dư vẫn bằng số dư ban đầu khi lệnh còn chờ.",
  "quiz": "Khởi động lại ứng dụng có làm mất T7 không?",
  "answer": "Không nếu giao dịch đã commit và bạn dùng lại DB chứa dữ liệu. Khởi tạo volume trống là một thí nghiệm khác."
 },
 "pay-w02-3": {
  "ask": "Schema thay đổi, client cũ đọc gì?",
  "why": "DTO là tập trường cam kết với client. Theo dấu controller → service → repository và chỉ chiếu những cột hợp đồng cần. Thêm cột nội bộ rồi chạy lại cùng kiểm thử JSON.",
  "pic": "web GET T7>java Service>db id, status>file DTO",
  "steps": [
   "Đặt breakpoint đầu controller POST rồi bước đến repository, ghi lại trường đi qua từng lớp.",
   "Thêm GET /api/transfers/{id} với @PathVariable. Map hai cột sang TransferView.",
   "Thêm cột nullable bằng migration mới. Chạy lại test cũ và kiểm trường nội bộ không xuất hiện."
  ],
  "code": "record TransferView(String id, String status) {}\nvar rows = jdbc.query(\n  \"SELECT id, status FROM transfers WHERE id=?\",\n  (rs,i) -> new TransferView(rs.getString(1),rs.getString(2)), id);\nreturn ResponseEntity.of(rows.stream().findFirst());",
  "rows": [
   [
    "Trường",
    "Trong DB",
    "Trong JSON"
   ],
   [
    "id",
    "T7",
    "T7"
   ],
   [
    "status",
    "PENDING",
    "PENDING"
   ],
   [
    "internal_note",
    "debug",
    "Ẩn"
   ]
  ],
  "tip": "Ví dụ tập trung vào ánh xạ. Khi có xác thực ở chương sau, thêm điều kiện sở hữu. Dùng test JSON riêng để bảo đảm internal_note không bị lộ.",
  "quiz": "ID lạ có trả một đối tượng trống không?",
  "answer": "ResponseEntity.of với Optional rỗng trả 404. Viết test cho cả 200 và 404."
 },
 "pay-w02-4": {
  "ask": "Test có thật sự chạm PostgreSQL?",
  "why": "Testcontainers khởi động DB cô lập. Cho ứng dụng nhận kết nối của container, chạy Flyway, gửi POST rồi GET lại chính ID server vừa cấp. Maven Failsafe cần hai goal integration-test và verify.",
  "pic": "test TransferIT>db PostgreSQL>web POST → GET>file Báo cáo IT",
  "steps": [
   "Kiểm Docker bằng docker info. Thêm spring-boot-starter-test, spring-boot-testcontainers, junit-jupiter và module PostgreSQL của Testcontainers ở test scope.",
   "Tạo TransferIT, cấu hình Maven Failsafe và hai goal trong cùng execution. Gọi POST lấy ID rồi GET.",
   "Chạy .\\mvnw.cmd verify. Đọc target/failsafe-reports, đổi status mong đợi rồi chạy lại để chứng minh test thực thi."
  ],
  "code": "@Container @ServiceConnection\nstatic PostgreSQLContainer<?> db =\n    new PostgreSQLContainer<>(\"postgres:16-alpine\");\n// Trong lớp @Testcontainers và @SpringBootTest\n// Dùng spring-boot-testcontainers và module PostgreSQL",
  "rows": [
   [
    "Pha",
    "Kiểm tra",
    "Dấu hiệu"
   ],
   [
    "Khởi động",
    "Kết nối",
    "DB thử"
   ],
   [
    "Gửi lệnh",
    "Đọc ID",
    "Có PENDING"
   ],
   [
    "verify",
    "Đọc XML",
    "Có TransferIT"
   ]
  ],
  "tip": "Đoạn mẫu dùng API Testcontainers 1.x. Dùng đúng kiểu và package của phiên bản dự án. Đặt tên lớp khớp *IT, kiểm tra Docker sẵn sàng trên runner.",
  "quiz": "Báo cáo có 0 test, build xanh thì sao?",
  "answer": "Chưa đạt. Lật kỳ vọng PENDING thành một giá trị sai và đòi verify thất bại trước khi khôi phục."
 },
 "pay-w03-1": {
  "ask": "Một người đã đăng nhập có được đọc mọi ví?",
  "why": "Danh tính cho biết người gọi là ai. Quyền là quyết định trên một tài nguyên và thao tác cụ thể. Lập bảng hai người Alice và Bình với hai ví, dùng duy nhất dữ liệu giả.",
  "pic": "user Alice>lock Danh tính>coin Ví A>ok Cho phép",
  "steps": [
   "Tạo bảng chủ ví A, B với hai tài khoản giả. Vẽ ranh giới từ JSON qua lớp xác thực đến nơi ghi tiền.",
   "Liệt kê từng cặp người gọi và tài nguyên cho cả GET lẫn POST. Chốt 403 hay 404 với người không có quyền.",
   "Chuyển mỗi dòng thành một tên test và dự đoán số dòng được tạo. Không đưa thông tin cá nhân vào fixture."
  ],
  "code": "Chính sách mẫu\nGET /transfers/T7 thuộc ví A\nAlice sở hữu A, Bình sở hữu B\nQuyền đọc T7 = đã xác thực và là chủ A",
  "rows": [
   [
    "Người gọi",
    "Đọc T7",
    "Ghi từ A"
   ],
   [
    "Alice",
    "200",
    "Cho phép"
   ],
   [
    "Bình",
    "403 hoặc 404",
    "Từ chối"
   ],
   [
    "Khách",
    "401",
    "401"
   ]
  ],
  "tip": "Chốt một chính sách nhất quán cho tài nguyên không thuộc người gọi. Không trả tên chủ ví hoặc số dư trong lỗi. Dùng ID giả cho test.",
  "quiz": "Tại sao không nhận owner từ JSON?",
  "answer": "Đó là dữ liệu do client tự khai. Chủ thể dùng để kiểm tra quyền phải lấy từ ngữ cảnh đã xác thực."
 },
 "pay-w03-2": {
  "ask": "Token này có dành cho PayAI không?",
  "why": "Resource Server kiểm chữ ký bằng khóa tin cậy và xác nhận các claim. iss chỉ bên phát hành, aud chỉ dịch vụ nhận, exp giới hạn thời gian. Thiết lập riêng issuer thử nghiệm.",
  "pic": "file JWT>lock Chữ ký>test iss · aud · exp>user Principal",
  "steps": [
   "Thêm spring-boot-starter-oauth2-resource-server. Dùng khóa tạm trong test ở phần Lệnh chạy. Khi có issuer thử, cấu hình issuer và audience payai như ví dụ.",
   "Dùng issuer thử cấp các token đã ký cùng khóa cho đúng aud, sai aud và hết hạn. Dùng endpoint chỉ cho người đã xác thực.",
   "Gửi Bearer token ở HTTP header, xác nhận 401 cho hai trường hợp sai. Không in token vào log hay minh chứng."
  ],
  "code": "spring:\n  security:\n    oauth2:\n      resourceserver:\n        jwt:\n          issuer-uri: https://issuer.example.test\n          audiences: payai",
  "rows": [
   [
    "Chữ ký",
    "Điều kiện",
    "Kết quả"
   ],
   [
    "Hợp lệ",
    "Đúng aud",
    "Qua xác thực"
   ],
   [
    "Hợp lệ",
    "Sai aud",
    "401"
   ],
   [
    "Hợp lệ",
    "Hết hạn",
    "401"
   ]
  ],
  "tip": "Địa chỉ .test chỉ minh họa cấu hình. Trong bài thử cục bộ, test tự cung cấp decoder và khóa, không cần truy cập issuer hay lưu token. Mock principal chỉ phù hợp để kiểm quyền.",
  "quiz": "Token hợp lệ nhưng người gọi không sở hữu ví thì sao?",
  "answer": "Xác thực có thể thành công. Quyết định quyền sở hữu vẫn phải từ chối ở lớp dịch vụ."
 },
 "pay-w03-3": {
  "ask": "Ràng buộc chủ ví ở đâu?",
  "why": "Đọc tài nguyên trong phạm vi của principal. Dùng chung quy tắc đó cho cả truy vấn lẫn lệnh ghi. Nếu không thấy ví hợp lệ, kết thúc trước khi tạo lệnh.",
  "pic": "user Alice>lock Chủ ví?>db Tìm ví nguồn>coin Cho ghi",
  "steps": [
   "Thêm cột owner_id và gắn A với alice, B với binh. Lấy subject từ Jwt đã qua xác thực.",
   "Áp điều kiện chủ ví trong SELECT. Với POST kiểm chủ ví nguồn và tồn tại của đích trong cùng giao dịch trước khi INSERT.",
   "Chạy ma trận C3.1 và đối chiếu COUNT(*) trước, sau. Kiểm body lỗi không trả thông tin tài khoản."
  ],
  "code": "-- Sau migration bổ sung owner_id cho accounts\nSELECT t.id,t.status FROM transfers t\nJOIN accounts a ON a.id=t.src\nWHERE t.id=? AND a.owner_id=?;\n-- Tham số thứ hai lấy từ principal đã xác thực",
  "rows": [
   [
    "Người",
    "Nguồn",
    "Số lệnh mới"
   ],
   [
    "Alice",
    "A của mình",
    "1"
   ],
   [
    "Bình",
    "A của Alice",
    "0"
   ],
   [
    "Khách",
    "A",
    "0"
   ]
  ],
  "tip": "Đếm bản ghi trước và sau test bị từ chối. Chặn ở giao diện không bảo vệ endpoint. Kiểm ví nhận có tồn tại nhưng không tiết lộ dữ liệu chủ ví.",
  "quiz": "Chỉ kiểm quyền GET đã đủ chưa?",
  "answer": "Chưa. POST cũng phải ràng buộc ví nguồn trong cùng thao tác nghiệp vụ."
 },
 "pay-w03-4": {
  "ask": "Review một thay đổi phân quyền",
  "why": "Đọc diff từ góc nhìn của người phụ thuộc vào API. Nêu hành vi quan sát được, điều kiện tái hiện và test có thể phân biệt hai phiên bản. Che nhận xét có sẵn cho đến khi viết nhận xét của mình.",
  "pic": "file Diff>user Người đọc>test Ca bị từ chối>ok v0.0",
  "steps": [
   "Chọn một diff liên quan đến quyền trên repo thử. Đọc phần thay đổi với git diff HEAD~1 HEAD.",
   "Ghi một nghi vấn dưới dạng input và kết quả dự đoán. Chạy test trên phiên bản hiện tại.",
   "So với nhận xét thật nếu có. Lưu diff, báo cáo verify và kết quả nâng cấp DB rồi chốt v0.0 nếu đủ."
  ],
  "code": "Nhận xét mẫu\nNhánh GET đang lọc bằng id duy nhất.\nBình đăng nhập nhưng T7 thuộc Alice.\nThêm test GET trả 404 và body không chứa amount.\nMức ưu tiên: chặn phát hành.",
  "rows": [
   [
    "Bản",
    "Alice",
    "Bình"
   ],
   [
    "Trước sửa",
    "200",
    "200"
   ],
   [
    "Sau sửa",
    "200",
    "404"
   ],
   [
    "Thiếu token",
    "401",
    "401"
   ]
  ],
  "tip": "Đừng chỉ đề xuất đổi tên hàm. Cho người viết thấy rủi ro bằng một ca âm có dữ liệu cụ thể. Dùng diff cá nhân, không đăng nhận xét ra ngoài.",
  "quiz": "Điều kiện chốt bản thử là gì?",
  "answer": "CI có integration test thật, nâng cấp giữ được dữ liệu cũ và cả đọc lẫn ghi chéo ví đều bị chặn."
 },
 "pay-w04-1": {
  "ask": "Một lệnh phải để lại những dòng nào?",
  "why": "Trong mô hình chuyển nội bộ một loại tiền, một lệnh POSTED có hai dòng trái dấu. Ghi A −30 và B +30. Tổng bằng 0 vẫn chưa đủ nếu lệnh thiếu cả hai dòng.",
  "pic": "coin A −30>file T7>coin B +30>ok Tổng 0",
  "steps": [
   "Tạo bảng entries theo bộ khởi động. Tạo T7, T8, T9 ở trạng thái POSTED riêng trong fixture kiểm tra.",
   "Chèn hai bút toán cân cho T7, một cặp lệch cho T8, để trống T9. Chạy SQL bên dưới.",
   "Phải thấy T8 và T9. Thử thêm cặp cân nhưng sai ví và viết kiểm tra ví theo src, dst."
  ],
  "code": "SELECT t.id, count(e.account_id), sum(e.delta)\nFROM transfers t LEFT JOIN entries e ON e.transfer_id=t.id\nWHERE t.status='POSTED'\nGROUP BY t.id\nHAVING count(e.account_id)<>2 OR sum(e.delta)<>0;",
  "rows": [
   [
    "Lệnh",
    "Hai dòng",
    "Báo lỗi"
   ],
   [
    "T7",
    "−30 và +30",
    "Không"
   ],
   [
    "T8",
    "−30 và +29",
    "Có"
   ],
   [
    "T9",
    "Không có",
    "Có"
   ]
  ],
  "tip": "Tạo entries với transfer_id, account_id và delta đều NOT NULL, khóa chính ghép hai ID. Dùng LEFT JOIN từ lệnh để thấy cả T9. Kiểm thêm hai ví và số tiền khớp lệnh.",
  "quiz": "Nếu cộng nhầm +30 vào ví C thì tổng vẫn 0. Bắt thế nào?",
  "answer": "So từng account_id và delta với src, dst và amount của lệnh. Đây là kiểm tra khác với bảo toàn tổng."
 },
 "pay-w04-2": {
  "ask": "Chuyển 30, tại sao phải khóa cả hai ví?",
  "why": "Một transaction giữ các thay đổi cùng thành công hoặc cùng hủy. Luôn đọc và khóa ví theo cùng thứ tự ID kể cả khi chuyển ngược chiều. Chỉ ghi sau khi kiểm thấy đủ hai ví và đủ tiền.",
  "pic": "coin A 100 · B 20>lock Khóa A rồi B>db −30 và +30>ok A 70 · B 50",
  "steps": [
   "Dùng DB sạch, hai ví và T7 PENDING trong mẫu. Mở một transaction, khóa lệnh và hai ví rồi kiểm trạng thái và số dư.",
   "Thực hiện đường thành công trong ví dụ. Thay ID bằng tham số khi đưa vào service.",
   "So số dư, hai bút toán và trạng thái sau commit. Với số dư không đủ phải dừng trước thao tác ghi."
  ],
  "code": "BEGIN;\nSELECT * FROM transfers WHERE id='T7' FOR UPDATE;\nSELECT id,balance FROM accounts WHERE id IN ('A','B')\nORDER BY id FOR UPDATE;\n-- Kiểm đủ tiền và lệnh T7 còn PENDING trước khi ghi\nUPDATE accounts SET balance=balance-30 WHERE id='A';\nUPDATE accounts SET balance=balance+30 WHERE id='B';\nINSERT INTO entries VALUES ('T7','A',-30),('T7','B',30);\nUPDATE transfers SET status='POSTED' WHERE id='T7';\nCOMMIT;",
  "rows": [
   [
    "Bước",
    "Ví A",
    "Ví B"
   ],
   [
    "Đầu",
    "100",
    "20"
   ],
   [
    "Sau ghi",
    "70",
    "50"
   ],
   [
    "Thiếu tiền",
    "Giữ cũ",
    "Giữ cũ"
   ]
  ],
  "tip": "Ví dụ là đường thành công trên DB thử cho T7. Khóa cả lệnh bằng SELECT FOR UPDATE, kiểm PENDING, nguồn, đích và số tiền. ROLLBACK nếu bất kỳ bước nào sai. Không chạy từng UPDATE ở chế độ tự commit. Khi tạo lệnh ngay trong transaction này, khóa hai ví trước rồi mới INSERT transfers. Khóa ngoại bắt INSERT giữ khóa chia sẻ trên ví, nên hai lệnh cùng giữ rồi cùng đòi FOR UPDATE sẽ deadlock.",
  "quiz": "A chuyển B và B chuyển A đồng thời thì khóa ví nào trước?",
  "answer": "Cả hai khóa A rồi B. Như vậy tránh được vòng chờ do đảo thứ tự hai khóa này."
 },
 "pay-w04-3": {
  "ask": "Nếu lỗi ngay sau khi trừ tiền?",
  "why": "Với cấu hình Spring mặc định, IOException là checked exception và không tự yêu cầu rollback. Để ngoại lệ đi ra ngoài phương thức qua proxy. So phiên bản chỉ có @Transactional với phiên bản sau.",
  "pic": "coin Trừ 30>bug IOException>db Rollback>ok A vẫn 100",
  "steps": [
   "Dùng service ở bài trước với cờ lỗi chỉ trong test. Gọi service qua bean Spring từ một test không bọc transaction.",
   "So hai lượt không và có rollbackFor. Mỗi lượt đặt lại dữ liệu trên DB thử riêng.",
   "Đọc A, B, entries từ kết nối mới và ghi kết quả. Tắt cờ rồi kiểm ca thành công."
  ],
  "code": "@Transactional(rollbackFor = IOException.class)\npublic void transfer() throws IOException {\n  jdbc.update(\"UPDATE accounts SET balance=balance-30 WHERE id='A'\");\n  if (simulateFailure) throw new IOException(\"after debit\");\n  creditAndPost();\n}",
  "rows": [
   [
    "Quy tắc",
    "A sau lỗi",
    "B sau lỗi"
   ],
   [
    "Mặc định",
    "70",
    "20"
   ],
   [
    "rollbackFor",
    "100",
    "20"
   ],
   [
    "Không lỗi",
    "70",
    "50"
   ]
  ],
  "tip": "Mỗi lượt khởi tạo lại A=100, B=20. Gọi bean từ test bên ngoài transaction, bật lỗi, bắt qua assertThrows rồi đọc lại DB bằng kết nối độc lập. Không thử trên dữ liệu thật.",
  "quiz": "Vì sao bắt IOException rồi trả về bình thường có thể làm hỏng test?",
  "answer": "Proxy thấy phương thức đã hoàn tất. Nếu không đánh dấu rollback thì phần đã ghi có thể được commit."
 },
 "pay-w04-4": {
  "ask": "Đối soát từ số dư mở đầu",
  "why": "Lưu opening_balance riêng trước khi chuyển. Số dư tính lại bằng số dư mở đầu cộng tất cả bút toán của ví. Độ lệch bằng số dư hiện tại trừ số tính lại.",
  "pic": "db Mở đầu 100>file Tổng −30>coin Dự kiến 70>test Thực tế 71",
  "steps": [
   "Lưu opening_balance cùng lúc seed ví. Dùng dữ liệu T7 đã ghi sổ thành công.",
   "Chạy SQL đối soát và ghi từng ví. Chỉ trên bản sao thử thay A từ 70 thành 71.",
   "So hai bảng sai lệch. Dùng transfer_id lần ngược các bút toán của A, không tự sửa số dư."
  ],
  "code": "SELECT a.id, a.balance - a.opening_balance\n       - COALESCE(SUM(e.delta),0) AS drift\nFROM accounts a LEFT JOIN entries e ON e.account_id=a.id\nGROUP BY a.id,a.balance,a.opening_balance;",
  "rows": [
   [
    "Ví",
    "Tính lại",
    "Độ lệch"
   ],
   [
    "A sạch",
    "100 − 30",
    "0"
   ],
   [
    "A bị sửa",
    "100 − 30",
    "+1"
   ],
   [
    "B",
    "20 + 30",
    "0"
   ]
  ],
  "tip": "Chạy truy vấn chỉ đọc trước. Trên bản sao thử nghiệm sửa A thành 71 rồi chạy lại. Lưu mã ví, độ lệch và các transfer_id liên quan. Không tự sửa sổ.",
  "quiz": "Ví chưa có bút toán thì SUM cho gì?",
  "answer": "SUM không có giá trị trả NULL. COALESCE biến tổng rỗng thành 0 để vẫn kiểm được ví."
 },
 "pay-w05-1": {
  "ask": "Hai lần bấm có phải hai lần chuyển?",
  "why": "Client giữ một khóa cho một ý định. Máy chủ phân vùng theo người gửi và loại thao tác, lưu nội dung chuẩn hóa cùng ID kết quả. Ràng buộc duy nhất xử lý hai lần đến đồng thời.",
  "pic": "web K7 · 30>db Ghi T7>web K7 · 30>ok Trả lại T7",
  "steps": [
   "Thêm bảng requests và ràng buộc duy nhất. Lấy key từ header Idempotency-Key, actor từ principal.",
   "Trong một transaction, chiếm khóa chống lặp, khóa hai ví theo thứ tự ID, kiểm tiền rồi mới tạo lệnh và ghi sổ. Tạo lệnh trước khi khóa ví có thể gây deadlock.",
   "Gửi hai lần cùng khóa, lần ba cùng khóa khác amount. Kiểm ID, số dòng và việc cách ly giữa người dùng. Thử thêm một lệnh thiếu tiền rồi gửi lại sau khi nạp."
  ],
  "code": "CREATE TABLE requests(\n actor text, op text, key text,\n body jsonb NOT NULL, transfer_id text NOT NULL,\n PRIMARY KEY(actor,op,key));\n-- Bên trong transaction ghi sổ\nINSERT INTO requests VALUES (?,?,?,?,?)\nON CONFLICT DO NOTHING RETURNING transfer_id;\n-- Nhận lại 1 dòng thì làm tiếp theo thứ tự\n-- 1. SELECT ... ORDER BY id FOR UPDATE hai ví\n-- 2. Thiếu tiền thì ROLLBACK, khóa chưa được lưu\n-- 3. INSERT transfers, sửa hai số dư, INSERT entries\n-- 4. COMMIT",
  "rows": [
   [
    "Người và khóa",
    "Tiền",
    "Kết quả"
   ],
   [
    "An K7",
    "30",
    "T7"
   ],
   [
    "An K7",
    "30",
    "Vẫn T7"
   ],
   [
    "An K7",
    "31",
    "Xung đột"
   ],
   [
    "Bình K7",
    "30",
    "Phạm vi riêng"
   ],
   [
    "An K8",
    "999",
    "Từ chối, chưa lưu K8"
   ]
  ],
  "tip": "Truyền body chuẩn dưới dạng jsonb, dùng CAST(? AS jsonb) khi truyền chuỗi qua JDBC. Nếu không chèn được, đọc dòng đã có bằng một câu lệnh mới và so cả ví, tiền, loại tiền. Chỉ bên chèn thành công thực hiện giao dịch. Theo mẫu này lệnh thiếu tiền không giữ khóa, nên gửi lại cùng khóa sau khi nạp tiền sẽ được xử lý. Muốn lần sau vẫn trả lời từ chối thì lưu cả kết quả từ chối. Chọn một cách và ghi vào hợp đồng API.",
  "quiz": "Có thể dùng mỗi số tiền làm khóa không?",
  "answer": "Không. Hai lệnh có cùng tiền vẫn có thể là hai ý định độc lập."
 },
 "pay-w05-2": {
  "ask": "Mất phản hồi sau khi đã ghi sổ",
  "why": "Client thấy timeout có thể vì server đã commit nhưng chưa gửi được phản hồi. Mô phỏng lỗi ở biên HTTP sau khi hàm nghiệp vụ đã trả về. Thử lại cùng khóa với số lần và thời gian chờ hữu hạn.",
  "pic": "db COMMIT T7>bug Mất phản hồi>web Gửi lại K7>ok Một T7",
  "steps": [
   "Tạo một cờ thử nghiệm khiến controller ngắt phản hồi sau khi service đã trả về thành công.",
   "Gửi cùng payload với K7, quan sát lỗi rồi đối chiếu trạng thái trong DB trước khi thử lại.",
   "Gửi lại K7. So số lệnh và bút toán với lần trước, lưu timeline và số lần retry."
  ],
  "code": "Mã giả phía client\nkey = K7\nthử tối đa 3 lần với cùng body và key\n  nếu thành công thì trả kết quả\n  nếu lỗi tạm thời thì đợi theo backoff có jitter\n  nếu hết lượt thì tra trạng thái theo key",
  "rows": [
   [
    "Lượt",
    "Phản hồi",
    "Tổng bút toán"
   ],
   [
    "1",
    "Timeout",
    "2"
   ],
   [
    "2",
    "T7",
    "2"
   ],
   [
    "3",
    "Không cần",
    "2"
   ]
  ],
  "tip": "Dùng một cờ lỗi chỉ kích hoạt lần đầu. Không ném lỗi trước commit cho bài này. Lưu log có mã lần thử, request ID giả và ID lệnh.",
  "quiz": "Tại sao không phát khóa mới sau timeout?",
  "answer": "Khóa mới tạo ý định mới. Khi lần trước đã commit, tác động có thể xảy ra lần hai."
 },
 "pay-w05-3": {
  "ask": "Hai yêu cầu đồng thời có đại diện cho cùng một giao dịch?",
  "why": "Thử hai lệnh chuyển 80.000 VND khi ví chỉ có 100.000 VND. Nếu hai khóa khác nhau, một lệnh phải bị từ chối vì thiếu tiền. Nếu cùng khóa và nội dung, cả hai phản hồi cuối phải trỏ về một giao dịch. Kiểm số dư và số bút toán từ kết nối mới sau commit.",
  "pic": "#Yêu cầu=32>Thành công=10>Từ chối=22",
  "steps": [
   "Chạy test trên bản sai trước: đọc số dư, tự trừ rồi ghi đè, chưa khóa hàng. Test phải đỏ vì số lệnh được nhận vượt số tiền có. Lưu log đỏ.",
   "Đổi sang bản đã khóa ví. Đặt barrier trước khi mượn kết nối. Thử 2 luồng với 2 khóa, sau đó 2 luồng với 1 khóa trên DB mới. Tắt mô phỏng mất phản hồi.",
   "Tăng lên 32 luồng như ví dụ. Đặt lại số dư về 100.000 và rút 10.000 mỗi lệnh. Chạy cả hai chiều chuyển trên bộ dữ liệu riêng.",
   "Chờ các Future, ghi timeout, đếm ID đã commit, đối chiếu từng cặp bút toán và tổng tiền. Kiểm thêm trường hợp chạy qua hai tiến trình."
  ],
  "code": "var gate = new CyclicBarrier(32);\n// Dùng executor có đủ 32 luồng, chưa giữ kết nối DB\nvar jobs = IntStream.range(0,32).mapToObj(i ->\n  pool.submit(() -> {\n    gate.await(10, TimeUnit.SECONDS);\n    return send(\"K\"+i, 10_000);\n  })).toList();",
  "rows": [
   [
    "Kịch bản",
    "ID đã ghi",
    "Số dư nguồn"
   ],
   [
    "32 lệnh, bản sai",
    "Tới 32",
    "Vẫn dương"
   ],
   [
    "2 lệnh khác khóa",
    "1",
    "20.000"
   ],
   [
    "2 lệnh cùng khóa",
    "1",
    "20.000"
   ],
   [
    "32 lệnh khác khóa",
    "10",
    "0"
   ],
   [
    "32 lệnh cùng khóa",
    "1",
    "90.000"
   ]
  ],
  "tip": "Chờ mọi Future với timeout, phân loại lỗi kỹ thuật riêng. Nếu lấy kết nối trước barrier và pool có ít hơn 32 kết nối, test có thể kẹt vì chính cách dựng thử nghiệm. Khi thử trên PostgreSQL 16, bản sai nhận cả 32 lệnh mà ví vẫn còn 70.000 đến 90.000, nên nhìn số dư không thấy lỗi.",
  "quiz": "32 phản hồi thành công cùng ID có nghĩa 32 giao dịch không?",
  "answer": "Không. Đếm ID duy nhất và bút toán trong DB. Một khóa lặp chỉ được tạo một cặp bút toán."
 },
 "pay-w05-4": {
  "ask": "Cách khóa nào giữ đúng sổ và có p99 thấp hơn?",
  "why": "Khóa bi quan chờ quyền sửa hàng. Khóa lạc quan kiểm tra phiên bản đã đọc khi cập nhật. Nếu có xung đột, toàn bộ giao dịch phải quay lui rồi mới thử lại. Tính cả thời gian chờ và thử lại khi đo độ trễ người gọi.",
  "pic": "lock Khóa hàng>clock So với version>chart TPS và p99>test Đối soát",
  "steps": [
   "Chạy lại C5.3 trên cả hai bản, ít nhất 10 vòng, ghi seed, ID đơn nhất, lỗi và sai lệch. Sửa sai sổ trước khi đo tốc độ. Với bản version, vài lệnh có thể hết lượt thử. Đạt khi thành công, thiếu tiền và hết lượt cộng lại đủ 32 và sổ khớp.",
   "Đo ở DB riêng đủ tiền. Giữ nguyên số lệnh, số luồng, tỷ lệ ví nóng, pool và phần cứng. Làm nóng, đặt lại dữ liệu rồi chạy ít nhất sáu cặp, đảo thứ tự A/B và B/A.",
   "Lưu số liệu từng lượt theo mẫu ở phần Lệnh chạy. So p99, TPS, số lần thử lại và lỗi. Ghi quyết định cùng giới hạn của thí nghiệm trong ADR."
  ],
  "code": "Ví dụ chính sách thử nghiệm\nTổng 3 lượt trong 2 giây, chỉ một tầng retry\nChờ ngẫu nhiên 0–100 ms rồi 0–200 ms\nTheo dõi attempts, timeout, drift và ID duy nhất",
  "rows": [
   [
    "Lỗi",
    "Hành động",
    "Lý do"
   ],
   [
    "Thiếu tiền",
    "Dừng",
    "Nghiệp vụ"
   ],
   [
    "Deadlock đã hủy",
    "Thử cả giao dịch",
    "Tạm thời"
   ],
   [
    "Hết lượt thử",
    "Báo bận, đếm riêng",
    "Tạm thời"
   ],
   [
    "Mất phản hồi",
    "Tra hoặc dùng lại khóa",
    "Chưa rõ"
   ]
  ],
  "tip": "Đừng lấy 32 yêu cầu làm mẫu đo p99. Thu nhiều mẫu cho mỗi cấu hình. Đếm riêng timeout và giới hạn retry. Giao dịch thiếu tiền là lỗi nghiệp vụ. Mất phản hồi sau commit thì tra lại theo khóa cũ. Ba cặp cùng nghiêng một phía vẫn có 25% khả năng do may rủi, sáu cặp còn khoảng 3%.",
  "quiz": "Nếu client và service đều thử 3 lần thì tệ nhất bao nhiêu lần gọi xuống dưới?",
  "answer": "Có thể tới 9 lần. Đặt ngân sách ở một tầng và ghi rõ phạm vi."
 },
 "pay-w06-1": {
  "ask": "Ghi sổ và tạo sự kiện cùng lúc",
  "why": "Ghi TransferPosted vào outbox trong cùng transaction với bút toán. Khi commit, worker có thể đọc lại sự kiện ngay cả khi API dừng. Một event_id ổn định theo sự kiện xuyên suốt các lần phát.",
  "pic": "file T7>db Sổ + outbox>ok COMMIT>file E7",
  "steps": [
   "Tạo migration outbox. Đưa INSERT sự kiện vào đúng service đã kiểm rollback.",
   "Dùng lại hai ca chuyển thành công và IOException. Đếm event_id theo transfer_id.",
   "Thử gửi lại cùng key, so event_id không đổi. Đọc qua kết nối ngoài giao dịch."
  ],
  "code": "CREATE TABLE outbox(\n event_id text PRIMARY KEY, transfer_id text UNIQUE NOT NULL,\n schema_version int NOT NULL, payload jsonb NOT NULL);\n-- Đặt trước COMMIT của lệnh T7\nINSERT INTO outbox VALUES ('E7','T7',1,'{\"amount\":30}');",
  "rows": [
   [
    "Trạng thái",
    "Bút toán",
    "Outbox"
   ],
   [
    "Rollback",
    "0",
    "0"
   ],
   [
    "Commit",
    "2",
    "1"
   ],
   [
    "Gửi lại K7",
    "2",
    "1"
   ]
  ],
  "tip": "UNIQUE trên transfer_id phù hợp bài chỉ có một loại sự kiện mỗi lệnh. Nếu nhiều loại cần khóa theo loại. Chỉ lưu dữ liệu giả cần cho bước chấm điểm.",
  "quiz": "Worker có thể nhìn thấy E7 trước commit không?",
  "answer": "Kết nối khác ở READ COMMITTED chưa thấy dòng chưa commit. Kiểm tra bằng hai phiên độc lập."
 },
 "pay-w06-2": {
  "ask": "Vì sao worker có thể nhận sự kiện hai lần?",
  "why": "Nhận một lô nhỏ đến hạn: tăng attempt_count, hẹn next_at rồi commit ngay. Sau đó mới xử lý và chỉ ghi done_at khi thành công. Nếu dừng giữa chừng, tới next_at worker sẽ nhận lại cùng ID. Bài này dùng một worker.",
  "pic": "db E7 chờ>java Xử lý>bug Dừng trước ACK>db Đọc lại E7",
  "steps": [
   "Thêm các cột phục vụ retry. Tạo ba event với next_at trước, bằng và sau mốc đang xét.",
   "Chạy một worker theo lô, ghi lại ID. Dừng sau khi xử lý và trước khi ghi done_at.",
   "Khởi động lại, chờ qua next_at, kiểm cùng ID được nhận lại và attempt_count là 2.",
   "Đưa vào một sự kiện luôn làm worker dừng. Sau lần thứ năm nó phải nằm lại, các sự kiện khác vẫn chạy."
  ],
  "code": "-- Thêm attempt_count default 0, next_at default now(),\n-- done_at nullable vào bảng outbox trước khi chạy\nUPDATE outbox SET attempt_count=attempt_count+1,\n next_at=now()+interval '30 seconds'\nWHERE event_id IN (SELECT event_id FROM outbox\n WHERE done_at IS NULL AND next_at <= now()\n  AND attempt_count < 5\n ORDER BY next_at,event_id LIMIT 20)\nRETURNING event_id,payload,attempt_count;\n-- COMMIT ở đây rồi mới xử lý. Xong thì ghi done_at.",
  "rows": [
   [
    "Thời điểm",
    "done_at",
    "Hành động"
   ],
   [
    "10:00",
    "NULL",
    "Nhận E7, lần 1"
   ],
   [
    "10:01",
    "NULL",
    "Dừng đột ngột"
   ],
   [
    "10:02",
    "Có giờ",
    "Nhận lại, lần 2, rồi ACK"
   ]
  ],
  "tip": "Đừng đợi bắt được lỗi mới tăng attempt_count. Sự kiện làm sập tiến trình sẽ không bao giờ được đếm và lặp mãi. Dòng đủ năm lần là đã cách ly, sửa xong thì đặt lại attempt_count. Ghi log ID. Đếm số lần nhận tách khỏi số kết quả.",
  "quiz": "Đánh dấu xong trước khi xử lý để tránh trùng được không?",
  "answer": "Có thể mất việc nếu dừng sau khi đánh dấu. Chấp nhận phát lại và bảo vệ kết quả ở C6.3."
 },
 "pay-w06-3": {
  "ask": "Hai trăm lượt phát, bao nhiêu kết quả?",
  "why": "Đặt khóa duy nhất trên event_id. Chỉ ghi kết quả nếu chiếm được ID. Ghi dấu và kết quả chung một transaction để nếu xử lý lỗi thì cả hai cùng bị hủy.",
  "pic": "#Lượt phát=200>ID duy nhất=100>Kết quả=100",
  "steps": [
   "Tạo bảng processed và một bảng kết quả. Dùng transaction riêng cho mỗi sự kiện hợp lệ.",
   "Phát E1–E100 hai lượt. Chèn riêng một sự kiện không đúng phiên bản rồi phát một sự kiện hợp lệ mới.",
   "Đối chiếu COUNT(*) với COUNT(DISTINCT event_id). Ca sai phải có lý do và không chặn ca tiếp theo."
  ],
  "code": "CREATE TABLE processed(event_id text PRIMARY KEY);\nBEGIN;\nINSERT INTO processed VALUES ('E7')\nON CONFLICT DO NOTHING RETURNING event_id;\n-- Chỉ ghi kết quả nếu nhận lại một dòng\nCOMMIT;",
  "rows": [
   [
    "Sự kiện",
    "Lần nhận",
    "Xử lý"
   ],
   [
    "E7",
    "1",
    "Ghi"
   ],
   [
    "E7",
    "2",
    "Bỏ qua"
   ],
   [
    "E8 sai schema",
    "1",
    "Cách ly"
   ]
  ],
  "tip": "Tạo E1 đến E100 và phát hai lần, rồi thêm một sự kiện sai phiên bản riêng. Chuyển sự kiện sai sang bảng cách ly có lý do để lô sau không kẹt.",
  "quiz": "Nếu ghi dấu trong transaction riêng rồi xử lý lỗi thì sao?",
  "answer": "Lần sau sẽ bỏ qua việc chưa làm. Kiểm bằng cách gây lỗi ngay sau INSERT và xác nhận không còn dấu."
 },
 "pay-w06-4": {
  "ask": "Bàn giao hai ca lỗi dễ nhầm",
  "why": "Chuẩn bị hai DB riêng cùng A=100, B=20, chuyển 30. Một ca lỗi trước commit phải giữ nguyên trạng thái. Ca mất phản hồi đã commit một lần. Gửi lại và đối chiếu cả hai.",
  "pic": "db Hai DB sạch>bug Hai điểm lỗi>web Cùng khóa>test Đối soát",
  "steps": [
   "Khởi tạo hai DB thử độc lập. Chạy lỗi trước commit ở một DB và mất phản hồi sau commit ở DB còn lại.",
   "Xuất hai trạng thái beforeRetry, afterRetry theo mẫu JSON dưới đây và chạy trình đối soát.",
   "Nhờ một người lặp lại từ README. Lưu đầu ra kèm log thật và mô tả câu lệnh họ bị vướng."
  ],
  "code": "# Từ thư mục dự án học tập\nnode tools/check-payai-ledger.cjs week6.json\n# Số liệu cuối mỗi ca\nA = 70, B = 50, tổng = 120\n1 lệnh, 2 bút toán, 1 sự kiện",
  "rows": [
   [
    "Mốc",
    "Rollback",
    "Mất phản hồi"
   ],
   [
    "Trước",
    "100 / 20",
    "100 / 20"
   ],
   [
    "Sau lỗi",
    "100 / 20",
    "70 / 50"
   ],
   [
    "Sau gửi lại",
    "70 / 50",
    "70 / 50"
   ]
  ],
  "tip": "Kiểm bằng kết nối mới. Lưu log hai ca retry và bảng đo C5.4. Nếu còn sai lệch, lỗi tranh chấp chưa giải thích hoặc chưa đo được p99, quay lại C5 trước khi xác nhận xong C6.4.",
  "quiz": "Cùng số dư cuối có đủ chứng minh hai thí nghiệm khác nhau?",
  "answer": "Chưa. Cần trạng thái trung gian và số bút toán, outbox theo từng lần. Lưu kết quả kiểm tra cùng commit."
 },
 "pay-w07-1": {
  "ask": "Đọc CSV mà không cộng nhầm kiểu",
  "why": "DictReader trả chuỗi cho mỗi cột. Chuyển amount sang int trước khi cộng, kiểm tra dòng thiếu và gom theo tài khoản. Dùng dữ liệu nhỏ có thể tính tay làm chuẩn.",
  "pic": "file 20 dòng CSV>py DictReader>coin Cộng theo ví>db So với SQL",
  "steps": [
   "Tạo thư mục lab, lưu tx.csv từ mẫu đi kèm và tạo totals.py. Dùng Python 3 trong môi trường ảo.",
   "Chạy đoạn mã bên dưới với 20 dòng. Thêm test pytest cho ví A và dòng thiếu amount.",
   "Nhập cùng file vào bảng tx trong DB thử và chạy GROUP BY. So tổng từng ví, không chỉ tổng chung."
  ],
  "code": "import csv\nfrom collections import defaultdict\ntotals = defaultdict(int)\nwith open(\"tx.csv\", encoding=\"utf-8\", newline=\"\") as f:\n    for r in csv.DictReader(f):\n        if not r.get(\"wallet\") or not r.get(\"amount\"):\n            raise ValueError(\"missing field\")\n        totals[r[\"wallet\"]] += int(r[\"amount\"])",
  "rows": [
   [
    "Ví",
    "Dữ liệu",
    "Tổng"
   ],
   [
    "A",
    "10 và 30",
    "40"
   ],
   [
    "B",
    "20",
    "20"
   ],
   [
    "A",
    "Trống",
    "ValueError"
   ]
  ],
  "tip": "Dùng CSV mẫu ở phần thực hành. Chạy python totals.py rồi thêm print(dict(totals)). So SELECT wallet,SUM(amount) FROM tx GROUP BY wallet với kết quả cho cùng 20 dòng.",
  "quiz": "Nếu bỏ int thì 10 và 30 có thể thành gì?",
  "answer": "Hai chuỗi nối nhau thành 1030 hoặc lỗi kiểu khi cộng vào số. Dùng pytest kiểm cả tổng và ca thiếu cột."
 },
 "pay-w07-2": {
  "ask": "Một nhãn dương có ý nghĩa gì?",
  "why": "Dữ liệu AML mô phỏng có nhãn phục vụ thí nghiệm. Một dòng dương là nhãn do bộ sinh gán. Đếm tỷ lệ dương và kiểm ID lặp trước khi chia tập, lưu phiên bản và điều kiện sử dụng.",
  "pic": "file Nguồn>py Đọc nhãn>chart Theo ngày>file Data card",
  "steps": [
   "Chạy phép đếm trên tx.csv để hiểu schema. Khi dùng tệp IBM, đọc điều kiện nguồn trước khi chuyển đổi cột.",
   "Tạo cột định danh ổn định cho mỗi dòng nguồn, chuẩn hóa thời điểm và đơn vị. Kiểm ID lặp và nhãn ngoài 0/1.",
   "Viết data card gồm nguồn, phiên bản, khoảng ngày, số dòng và tỷ lệ dương. Tách kết quả minh họa và kết quả IBM."
  ],
  "code": "import pandas as pd\ndf = pd.read_csv(\"tx.csv\", parse_dates=[\"ts\"])\nassert df[\"label\"].isin([0,1]).all()\nprint(df.id.duplicated().sum())\nprint(df.groupby(df.ts.dt.date).label.agg([\"size\",\"sum\",\"mean\"]))",
  "rows": [
   [
    "Ngày mẫu",
    "Dòng",
    "Nhãn dương"
   ],
   [
    "01",
    "10",
    "1"
   ],
   [
    "02",
    "10",
    "0"
   ],
   [
    "Cả hai",
    "20",
    "5%"
   ]
  ],
  "tip": "CSV thực hành chỉ để tập thao tác. Khi dùng IBM AML-Data, ghi tên tệp, giấy phép và ánh xạ Timestamp, Account, Amount Paid, Is Laundering sang schema chung. Không suy diễn hiệu quả trên giao dịch thật.",
  "quiz": "Dòng giống nhau có luôn là giao dịch trùng không?",
  "answer": "Hai giao dịch hợp lệ có thể cùng tiền và giờ. Đối chiếu ID nguồn hoặc dòng gốc, ghi rõ quy tắc trước khi loại."
 },
 "pay-w07-3": {
  "ask": "Học quá khứ, đánh giá tương lai",
  "why": "Train dùng để học tham số, validation để chọn phương án, test để đánh giá cuối. Chốt mốc theo thời gian trước khi fit. Hai khoảng liền nhau dùng cận phải mở.",
  "pic": "clock Ngày 1–3>py Train>test Ngày 4 · val>lock Ngày 5 · test",
  "steps": [
   "Sắp xếp theo ts và id, chốt múi giờ và hai mốc đầu ngày. Dùng dữ liệu nhiều ngày dưới đây.",
   "Tách ba DataFrame, kiểm ID không giao nhau, thời gian cuối tập trước nhỏ hơn đầu tập sau.",
   "Xuất từng tập thành CSV, lưu checksum và khóa test trước khi chọn mô hình."
  ],
  "code": "from hashlib import sha256\nx = df.sort_values([\"ts\",\"id\"])\na,b = x.ts.quantile([.60,.80])\ntrain = x[x.ts < a]\nval = x[(x.ts >= a) & (x.ts < b)]\ntest = x[x.ts >= b]\nprint(sha256(x.to_csv(index=False).encode()).hexdigest())",
  "rows": [
   [
    "Mốc",
    "Tập",
    "Được fit?"
   ],
   [
    "Trước a",
    "Train",
    "Có"
   ],
   [
    "a đến trước b",
    "Validation",
    "Không"
   ],
   [
    "Từ b",
    "Test",
    "Không"
   ]
  ],
  "tip": "Ví dụ quantile tạo mốc thử. Với xếp hạng theo ngày, cố định a và b ở đầu ngày theo múi giờ đã chọn. Kiểm ID duy nhất, mỗi tập có dữ liệu và tổng số dòng được bảo toàn.",
  "quiz": "Nếu hai giao dịch trùng thời điểm a thì sao?",
  "answer": "Cả hai vào validation khi a nhỏ hơn b. Đổi thứ tự hai ID không làm đổi tập."
 },
 "pay-w07-4": {
  "ask": "Một giờ trước giao dịch gồm những gì?",
  "why": "Tại t chỉ tính cùng ví và đồng tiền trong khoảng từ t trừ một giờ đến trước t. Dữ liệu hiện tại có thể cung cấp số tiền, còn nhãn và giao dịch tương lai phải nằm ngoài vector.",
  "pic": "clock 09:00 · 10>coin 09:40 · 30>lock 10:00 · t>file 2 lần · 40",
  "steps": [
   "Chọn r tại đúng mốc 10 giờ, lập ba giao dịch quanh biên dưới và biên trên.",
   "Tính vector tay trước rồi chạy phép lọc. Dùng cùng mã để tạo đặc trưng từng dòng.",
   "Thêm dòng tương lai và đổi nhãn. Dùng np.testing.assert_allclose so vector trước và sau."
  ],
  "code": "import numpy as np\nh = df[(df.wallet == r.wallet) & (df.ccy == r.ccy)\n       & (df.ts >= r.ts - pd.Timedelta(hours=1))\n       & (df.ts < r.ts)]\nrow_features = [len(h), h.amount.sum(), np.log1p(r.amount)]",
  "rows": [
   [
    "Thời điểm",
    "Số tiền",
    "Đưa vào tổng"
   ],
   [
    "08:59",
    "15",
    "Không"
   ],
   [
    "09:00",
    "10",
    "Có"
   ],
   [
    "09:40",
    "30",
    "Có"
   ],
   [
    "10:00",
    "50",
    "Không"
   ]
  ],
  "tip": "Lấy r bằng df.iloc[i]. Chạy lại sau khi đổi label và thêm một dòng lúc 10:01. Vector của r phải giống hệt. Giả sử dữ liệu đến đúng giờ ở bài này.",
  "quiz": "Ví mới chưa có giao dịch trước đó thì sao?",
  "answer": "Hai đặc trưng đầu bằng 0. Đặc trưng log1p vẫn dùng số tiền không âm của r."
 },
 "pay-w08-1": {
  "ask": "Chỉ được xem K cảnh báo mỗi ngày",
  "why": "Precision đo trong số cảnh báo đã xem có bao nhiêu dương. Recall đo trong các ca dương thật đã tìm thấy bao nhiêu. Tính theo từng ngày và ghi riêng ngày không có ca dương.",
  "pic": "#Giao dịch=10>Đã chọn=3>Dương thật=2>Trúng=1",
  "steps": [
   "Tạo mười điểm giảm dần. Đặt nhãn dương ở hạng 2 và 8. Gọi metrics với k=3.",
   "Tính bằng tay trước khi chạy. Thêm ca không có nhãn dương, ngày trống và hòa điểm.",
   "Dùng K=20 cho tập thực hành lớn. Ghi số ngày, số ngày có dương và recall trung bình trên các ngày đó."
  ],
  "code": "def metrics(day,k=20):\n    top = day.sort_values([\"score\",\"id\"],\n        ascending=[False,True]).head(k)\n    hits, pos = top.label.sum(), day.label.sum()\n    return (hits/len(top) if len(top) else None,\n            hits/pos if pos else None)",
  "rows": [
   [
    "Đại lượng",
    "Phép tính",
    "Kết quả"
   ],
   [
    "Precision",
    "1 / 3",
    "33,3%"
   ],
   [
    "Recall",
    "1 / 2",
    "50%"
   ],
   [
    "Bỏ sót",
    "2 − 1",
    "1"
   ]
  ],
  "tip": "Mẫu dùng K=3 để nhìn rõ phép tính. Khi chạy dữ liệu chính dùng K=20, kiểm số cảnh báo thực tế nếu ngày có ít hơn 20 dòng. Tránh chia cho 0.",
  "quiz": "Không có nhãn dương thì recall có bằng 100% không?",
  "answer": "Không xác định. Báo riêng số ngày đó, công bố quy ước tính trung bình trên các ngày còn lại."
 },
 "pay-w08-2": {
  "ask": "Mô hình phải vượt được quy tắc nào?",
  "why": "Baseline là phương án đơn giản áp dụng trên cùng ID và ngân sách. Dùng tần suất quá khứ hoặc số tiền trong cùng loại tiền. AP tóm tắt cách các ca dương được xếp trên toàn danh sách.",
  "pic": "file Cùng ID>chart Xếp theo tiền>test Top 20>file Ghi AP",
  "steps": [
   "Dùng validation và nhãn của C7.3. Đặt score bằng amount trên dữ liệu một đồng tiền.",
   "Tính AP và recall mỗi ngày. Lặp với đặc trưng số giao dịch giờ trước thay cho số tiền.",
   "Lưu ID đã chọn và các điểm để so với logistic. Không đổi tập hay số cảnh báo khi so."
  ],
  "code": "from sklearn.metrics import average_precision_score\nv = val.copy()\nv[\"score\"] = v[\"amount\"]  # chỉ trên mẫu VND\nif v.label.sum():\n    print(average_precision_score(v.label, v.score))\nfor day,g in v.groupby(v.ts.dt.date):\n    print(day, metrics(g))",
  "rows": [
   [
    "ID",
    "VND",
    "Nhãn"
   ],
   [
    "T1",
    "90",
    "0"
   ],
   [
    "T2",
    "80",
    "1"
   ],
   [
    "T3",
    "50",
    "1"
   ]
  ],
  "tip": "Ví dụ ba dòng cho AP = (1/2 + 2/3)/2 ≈ 0,583 khi không hòa. Giữ cùng cách xử lý hòa và cùng ngày. Không cộng thẳng số tiền của nhiều loại tiền.",
  "quiz": "Tại sao AP tốt hơn mà recall@20 có thể không đổi?",
  "answer": "Thứ hạng sau vị trí 20 cũng ảnh hưởng AP. Nếu số ca dương trong 20 dòng đầu không đổi, recall@20 giữ nguyên."
 },
 "pay-w08-3": {
  "ask": "Đổi trọng số lớp thay đổi điều gì?",
  "why": "Hồi quy logistic cộng các đặc trưng theo trọng số rồi dùng sigmoid. Chuẩn hóa bằng thống kê train để các thang đo dễ so sánh. Thử class_weight trên cùng validation và giữ danh sách đặc trưng.",
  "pic": "file X train>py StandardScaler>chart Logistic>test So trên val",
  "steps": [
   "Tách nhãn khỏi đặc trưng. Dùng các mốc thời gian đã chốt ở C7, chỉ fit trên train.",
   "Thử class_weight=None và balanced. Giữ xác suất lớp 1 chưa làm tròn. Dùng thêm XGBoost ở phần Lệnh chạy làm đối chứng.",
   "Trên validation, lưu AP, PR-AUC hình thang, precision, recall và recall@20. Ghi cả ma trận nhầm lẫn ở ngưỡng đã chọn."
  ],
  "code": "from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nm = make_pipeline(StandardScaler(),\n    LogisticRegression(class_weight=\"balanced\",random_state=7))\nm.fit(X_train,y_train)\np = m.predict_proba(X_val)[:,1]",
  "rows": [
   [
    "Logit",
    "Điểm xấp xỉ",
    "Ngưỡng 0,5"
   ],
   [
    "−2",
    "0,119",
    "Âm"
   ],
   [
    "0",
    "0,500",
    "Dương"
   ],
   [
    "2",
    "0,881",
    "Dương"
   ]
  ],
  "tip": "Chạy thêm class_weight=None. Ghi AP, recall@20, confusion matrix với ngưỡng cố định, phiên bản và seed. Train phải có đủ hai lớp. Không chọn phương án bằng tập test.",
  "quiz": "Vì sao fit scaler trên toàn bộ dữ liệu làm sai phép đo?",
  "answer": "Trung bình và độ lệch chuẩn đã chứa thông tin của tương lai. Dùng pipeline fit đúng một lần trên train cho từng phương án."
 },
 "pay-w08-4": {
  "ask": "Học được gì từ một cảnh báo sai?",
  "why": "False positive là ca âm bị chọn, false negative là ca dương bị bỏ qua. Gắn quyết định top K theo ngày rồi tìm nhóm lỗi lặp lại trước khi thay mô hình.",
  "pic": "file Nhãn thật>chart Top K>bug FP · FN>test Ca hồi quy",
  "steps": [
   "Giữ thứ tự dòng của val khớp với p. Tạo cờ pick từ xếp hạng từng ngày.",
   "Lấy tối đa mười dòng mỗi loại. Tìm lỗi thời điểm, dữ liệu thiếu hoặc hòa điểm có thể lặp lại.",
   "Viết hai test cụ thể từ các dòng đó. Chạy lại pipeline trên validation và ghi vì sao kết quả thay đổi."
  ],
  "code": "v = val.assign(score=p).sort_values(\n    [\"score\",\"id\"],ascending=[False,True])\nv[\"pick\"] = v.groupby(v.ts.dt.date).cumcount() < 20\nfp = v[v.pick & v.label.eq(0)].head(10)\nfn = v[~v.pick & v.label.eq(1)].head(10)",
  "rows": [
   [
    "ID",
    "Chọn / nhãn",
    "Phân loại"
   ],
   [
    "A",
    "Có / 0",
    "FP"
   ],
   [
    "B",
    "Không / 1",
    "FN"
   ],
   [
    "C",
    "Có / 1",
    "TP"
   ]
  ],
  "tip": "Xem giờ, tần suất, tiền và kiểu ví. Ghi số lỗi thật nếu ít hơn 10. Chuyển một ca hòa điểm và một ví mới thành test độc lập trên validation.",
  "quiz": "Nếu ngày chỉ có 12 giao dịch và K bằng 20 thì có FN không?",
  "answer": "Nếu mọi dòng đều có điểm và được chọn thì không. Cần ngày nhiều hơn 20 dòng để thử khả năng phân biệt."
 },
 "pay-w09-1": {
  "ask": "Tensor vào và ra có kích thước nào?",
  "why": "Mỗi hàng là một giao dịch. Linear nhận số đặc trưng ở chiều cuối, nhân với trọng số rồi cộng bias. Một đầu ra chưa qua sigmoid gọi là logit.",
  "pic": "file 2 × 2>py Linear 2 → 1>chart 2 × 1>test Gradient",
  "steps": [
   "Khởi tạo tensor CPU float32 trong ví dụ. Kiểm x.shape và f.weight.shape.",
   "Nhân từng hàng với [1,−1], cộng 0,5 rồi đối chiếu z. Gọi backward một lần.",
   "Dùng torch.utils.data.TensorDataset và DataLoader để thay x bằng batch thật. Kiểm shape và gradient hữu hạn."
  ],
  "code": "import torch\nfrom torch import nn\nx = torch.tensor([[2.,3.],[1.,1.]])\nf = nn.Linear(2,1)\nwith torch.no_grad():\n    f.weight.copy_(torch.tensor([[1.,-1.]]))\n    f.bias.fill_(0.5)\nz = f(x)\nz.sum().backward()",
  "rows": [
   [
    "Hàng",
    "Tính tay",
    "Logit"
   ],
   [
    "0",
    "2 − 3 + 0,5",
    "−0,5"
   ],
   [
    "1",
    "1 − 1 + 0,5",
    "0,5"
   ],
   [
    "Gradient W",
    "Tổng từng cột",
    "3 và 4"
   ]
  ],
  "tip": "Kiểm torch.isfinite(f.weight.grad).all(). Dùng TensorDataset với X float32 và y dạng [N,1], DataLoader batch_size=2. Không đưa backward vào no_grad.",
  "quiz": "Vì sao một batch hai dòng lại ra hai logit?",
  "answer": "Linear áp cùng trọng số độc lập cho từng hàng. Kích thước batch được giữ nguyên."
 },
 "pay-w09-2": {
  "ask": "Một bước học diễn ra thế nào?",
  "why": "MLP nối hai lớp Linear qua ReLU. BCEWithLogitsLoss nhận logit thô. Mỗi batch xóa gradient cũ, tính mất mát, truyền ngược rồi cập nhật tham số.",
  "pic": "py Forward>chart Loss>java Backward>ok Step",
  "steps": [
   "Chạy ví dụ trên hai hàng của C9.1 rồi dùng dữ liệu đã chuẩn hóa của train.",
   "Tạo model với đúng F cột. Dùng net.train(), gọi từng bước trong vòng lặp và lưu loss mỗi epoch.",
   "So trọng số đã clone trước và sau. Vẽ đường loss, ghi một lý do nếu không giảm."
  ],
  "code": "net = nn.Sequential(nn.Linear(2,8),nn.ReLU(),nn.Linear(8,1))\nopt = torch.optim.Adam(net.parameters(),lr=0.01)\nloss_fn = nn.BCEWithLogitsLoss()\ny = torch.tensor([[0.],[1.]])\nfor epoch in range(30):\n    opt.zero_grad()\n    loss = loss_fn(net(x),y)\n    loss.backward()\n    opt.step()\n    print(epoch, loss.item())",
  "rows": [
   [
    "Thao tác",
    "Đọc",
    "Thay đổi"
   ],
   [
    "Forward",
    "X, W",
    "Logit"
   ],
   [
    "Backward",
    "Loss",
    "Gradient"
   ],
   [
    "Step",
    "Gradient",
    "Trọng số"
   ]
  ],
  "tip": "Dùng x của bài trước cho thử nghiệm nhỏ, thay 2 bằng số cột thật khi chuyển sang dataset. Lưu clone của trọng số trước và sau. Vẽ loss từng epoch. Không thêm sigmoid trước loss này.",
  "quiz": "Vì sao loss thay đổi mà trọng số có thể đứng yên?",
  "answer": "Dữ liệu hoặc chế độ model có thể đổi. Kiểm optimizer có nhận đúng tham số, gradient hữu hạn và đã gọi step."
 },
 "pay-w09-3": {
  "ask": "Chọn checkpoint mà không nhìn test",
  "why": "Checkpoint lưu trạng thái tại một thời điểm học. Chọn bằng AP trên validation. Khởi tạo lại model và optimizer cho mỗi seed, giữ nguyên tập chia, chờ vài epoch không cải thiện rồi dừng.",
  "pic": "py Seed 7 · 8 · 9>chart AP validation>file Best weights>test Nạp CPU",
  "steps": [
   "Đặt torch.manual_seed trước mỗi lần tạo model. Tách vòng train và phần đánh giá validation.",
   "Sau mỗi epoch đo AP trong eval, lưu bản tốt nhất và dừng sau mười lần không cải thiện.",
   "Nạp lại state trên CPU, chạy cùng batch và so torch.testing.assert_close. Báo kết quả ba seed."
  ],
  "code": "from copy import deepcopy\nbest,stale = -1,0\n# Sau mỗi epoch, với ap đo trên validation\nif ap > best:\n    best,stale = ap,0\n    state = deepcopy(net.state_dict())\nelse:\n    stale += 1\n# Dừng khi stale >= 10\nnet.load_state_dict(state)\nnet.eval()",
  "rows": [
   [
    "Seed",
    "AP mẫu",
    "Epoch tốt"
   ],
   [
    "7",
    "0,31",
    "6"
   ],
   [
    "8",
    "0,29",
    "9"
   ],
   [
    "9",
    "0,33",
    "5"
   ]
  ],
  "tip": "Đo trong torch.inference_mode(), lưu state_dict và cấu hình. Nạp bằng map_location=\"cpu\" từ tệp do bạn tạo rồi so cùng batch. Bản sao nông có thể trôi theo lần cập nhật sau. Trọng số ngẫu nhiên có khi đạt AP cao ngay epoch đầu, nên dừng quá sớm sẽ lưu một mô hình chưa học gì.",
  "quiz": "Ba AP mẫu báo cáo thế nào?",
  "answer": "Trung bình 0,31 và khoảng 0,29–0,33. Không chỉ lấy seed tốt nhất để đại diện."
 },
 "pay-w09-4": {
  "ask": "Chốt quyết định trước khi mở tập test",
  "why": "So quy tắc, logistic, XGBoost và MLP trên cùng validation. Chốt quy tắc chọn và khóa phiên bản mã, dữ liệu, múi giờ và ngân sách. Chấm một lượt trên test. Bảng dưới minh họa cách phá hòa với ba phương án.",
  "pic": "#Quy tắc=40>Logistic=65>MLP=65",
  "steps": [
   "Chốt lựa chọn bằng bảng validation. Lưu tên model, scaler, ID, checksum, commit và quy tắc hòa.",
   "Mở tập test một lần, dùng cùng metrics cho mô hình đã chọn và baseline đã chốt.",
   "Lưu số mẫu, AP, recall, FP và FN. Không chỉnh model sau khi xem kết quả này."
  ],
  "code": "Quyết định mẫu\nĐơn vị: recall@20 trung bình ngày có ca dương\nHòa điểm giao dịch: ID tăng dần\nHòa mô hình: chọn phương án đơn giản hơn\nChọn xong mới đọc nhãn test",
  "rows": [
   [
    "Phương án",
    "Recall mẫu",
    "Chọn"
   ],
   [
    "Quy tắc",
    "40%",
    "Không"
   ],
   [
    "Logistic",
    "65%",
    "Có"
   ],
   [
    "MLP",
    "65%",
    "Không"
   ]
  ],
  "tip": "Báo thêm AP, FP, FN và số ngày không có ca dương. Không đổi ngưỡng dựa trên kết quả test. MLP vẫn dùng để học tích hợp ONNX ở chương kế.",
  "quiz": "Nếu sau khi xem test bạn đổi đặc trưng thì sao?",
  "answer": "Tập đó đã trở thành dữ liệu phát triển. Cần tập giữ kín mới để ước lượng độc lập."
 },
 "pay-w10-1": {
  "ask": "Hai cột đúng kiểu nhưng sai vị trí",
  "why": "Ghi tên, thứ tự, đơn vị, mean, scale và cách xử lý thiếu trong cùng phiên bản với model. Vector được tạo theo danh sách cột đã chốt. Kiểm schema trước khi chuyển sang mảng số.",
  "pic": "file count · sum>test Kiểm thứ tự>py Chuẩn hóa>chart [1, 2]",
  "steps": [
   "Tạo manifest JSON chứa danh sách cột, mean, scale, dtype, đơn vị và phiên bản. Lưu từ train.",
   "Tạo 100 hàng hợp lệ và thêm fixture âm riêng có hai cột đảo vị trí. Tính tay một dòng.",
   "So float32 từng cột. Kiểm sai tên, thiếu trường hoặc giá trị vô hạn bị chặn trước khi gọi model."
  ],
  "code": "import numpy as np, pandas as pd\n# Ví dụ nhỏ, tách khỏi mô hình 3 cột\nsample = pd.DataFrame({\"count\":[4],\"sum\":[40]})\ndef normalize(frame):\n    if list(frame.columns) != [\"count\",\"sum\"]:\n        raise ValueError(\"schema mismatch\")\n    x = frame.to_numpy(dtype=np.float32)\n    if not np.isfinite(x).all():\n        raise ValueError(\"missing or non-finite\")\n    return ((x - [2,20]) / [2,10]).astype(\"float32\")\nassert normalize(sample).tolist() == [[1.,2.]]",
  "rows": [
   [
    "Cột",
    "Giá trị thô",
    "Sau chuẩn hóa"
   ],
   [
    "count",
    "4",
    "(4−2)/2 = 1"
   ],
   [
    "sum",
    "40",
    "(40−20)/10 = 2"
   ],
   [
    "Thiếu",
    "NULL",
    "Từ chối"
   ]
  ],
  "tip": "Tạo 100 dòng gồm ví mới, giá trị thường, sát biên và các dòng kiểm riêng bị đảo cột. Với dữ liệu thật dùng thống kê train, chặn scale bằng 0 và giá trị không hữu hạn.",
  "quiz": "Đảo cột mà shape giữ nguyên có bị Linear phát hiện không?",
  "answer": "Không. Phải kiểm tên và thứ tự trước khi bỏ thông tin cột. Dùng một hàng có hai giá trị khác nhau để thử."
 },
 "pay-w10-2": {
  "ask": "Đóng gói model để chạy ngoài Python",
  "why": "Chọn hợp đồng ONNX nhận float32 đã chuẩn hóa, trả logit. Cả hai bên thực hiện sigmoid sau suy luận. Chuyển eval để hành vi lúc xuất khớp lúc kiểm thử.",
  "pic": "py PyTorch>file model.onnx>java ORT Python>test So 100 mẫu",
  "steps": [
   "Nạp MLP đã chọn cho bài tích hợp và tensor z có cùng số cột. Chạy net.eval().",
   "Xuất model.onnx, mở bằng ONNX Runtime CPU. Kiểm tên và shape qua s.get_inputs().",
   "Chạy 100 dòng, lưu logit, điểm và max delta. Thử lại N=1 và kiểm cả mẫu gần 0,5."
  ],
  "code": "import onnxruntime as ort\nnet.eval()\nbatch = torch.from_numpy(z[:100])\ntorch.onnx.export(net,(batch,),\"model.onnx\",dynamo=True,\n    opset_version=18,external_data=False,\n    input_names=[\"x\"],output_names=[\"logits\"],\n    dynamic_shapes=({0:\"N\"},))\ns = ort.InferenceSession(\"model.onnx\")\na = s.run(None, {\"x\":z[:100]})[0]\nwith torch.no_grad():\n    ref = net(batch).numpy()\nassert a.shape == ref.shape == (100,1)\ndelta = np.abs(ref-a)\nprint(delta.max(), np.where((ref>=0)!=(a>=0))[0])\nassert np.isfinite(delta).all() and delta.max() <= 1e-5",
  "rows": [
   [
    "Biên",
    "Dạng",
    "Quy ước"
   ],
   [
    "Đầu vào",
    "N × F",
    "float32"
   ],
   [
    "Đầu ra",
    "N × 1",
    "Logit"
   ],
   [
    "Sau model",
    "N × 1",
    "Sigmoid một lần"
   ]
  ],
  "tip": "Bộ xuất mới cần thêm gói onnxscript. external_data=False giữ trọng số ngay trong model.onnx. Bỏ tham số này thì PyTorch ghi thêm model.onnx.data, và Java phải có đủ hai tệp. Chốt phiên bản torch cùng opset 18. Chạy thêm batch một dòng.",
  "quiz": "Nếu áp sigmoid hai lần cho logit 0 thì sao?",
  "answer": "Lần đầu được 0,5. Lần hai khoảng 0,622. Sai cả khi bản ONNX hoàn toàn đúng."
 },
 "pay-w10-3": {
  "ask": "Vòng đời tensor trên JVM",
  "why": "OrtEnvironment và OrtSession dùng lại qua nhiều request. Tensor và Result thuộc một lần chạy nên cần đóng. Đọc đầu ra vào biến Java trước khi thoát khối try.",
  "pic": "file model.onnx>java OrtSession>chart float[][]>ok Đóng Result",
  "steps": [
   "Thêm com.microsoft.onnxruntime:onnxruntime vào Maven. Chép model của C10.2 vào nơi service đọc được.",
   "Mở session một lần. Truyền float[][] đã chuẩn hóa, đọc một logit và tính sigmoid một lần.",
   "Gọi 1.000 lần cùng đầu vào. Đo thời gian sau khởi động, kiểm giá trị hữu hạn và ca sai số cột."
  ],
  "code": "// env và session đã mở khi khởi động\nfloat infer(float[][] x) throws OrtException {\n  try (var t = OnnxTensor.createTensor(env,x);\n       var out = session.run(Map.of(\"x\",t))) {\n    float[][] logits = (float[][]) out.get(0).getValue();\n    return logits[0][0];\n  }\n}",
  "rows": [
   [
    "Dữ liệu",
    "Kỳ vọng",
    "Kiểm tra"
   ],
   [
    "1 × F",
    "1 logit",
    "Hữu hạn"
   ],
   [
    "1 × (F+1)",
    "Từ chối",
    "Báo shape"
   ],
   [
    "1.000 lượt",
    "Cùng mẫu",
    "Ổn định"
   ]
  ],
  "tip": "Dùng ai.onnxruntime, OrtEnvironment.getEnvironment() và env.createSession với đường dẫn model. Đóng session và options khi tắt ứng dụng. Ví dụ chỉ đọc hàng đầu, nên truyền một hàng mỗi lượt.",
  "quiz": "Vì sao không nạp model trong hàm infer?",
  "answer": "Khởi tạo session cho mỗi request lặp chi phí đọc và tối ưu graph. Tách thời gian khởi động khỏi thời gian suy luận."
 },
 "pay-w10-4": {
  "ask": "Sai số rất nhỏ có thể đổi quyết định",
  "why": "Đối chiếu theo ID và phiên bản. Tính chênh lệch tuyệt đối cho từng cặp điểm, rồi kiểm riêng hai phía của ngưỡng. Giữ lại mẫu tệ nhất để định vị sai khác.",
  "pic": "py Python>file Fixture>java JVM>test Max Δ",
  "steps": [
   "Xuất 100 ID, vector, logit và điểm Python với đủ chữ số. Đọc đúng phiên bản model đó từ Java.",
   "Tính score Java và đối chiếu từng ID. Ghi chênh lớn nhất và danh sách đổi phía ở ngưỡng.",
   "Đưa kiểm tra vào verify. Thử đảo một cột để chắc pipeline phát hiện dữ liệu sai."
  ],
  "code": "double delta = Math.abs(py - jvm);\nassertTrue(Double.isFinite(delta));\nassertTrue(delta <= 1e-5);\nboolean flipped = (py >= 0.5) != (jvm >= 0.5);\n// Ghi ID mọi ca flipped trước khi quyết định phát hành",
  "rows": [
   [
    "Python",
    "Java",
    "Kết luận"
   ],
   [
    "0,7",
    "0,700001",
    "Cùng phía"
   ],
   [
    "0,499999",
    "0,500001",
    "Đổi phía"
   ],
   [
    "0,1",
    "0,11",
    "Vượt ngưỡng"
   ]
  ],
  "tip": "Chạy đủ 100 ID trong CI. Nếu lệch, đối chiếu lần lượt vector thô, vector chuẩn, logit rồi sigmoid để tìm điểm đầu tiên khác nhau. Không chỉ lấy trung bình.",
  "quiz": "Cặp ở dòng hai có qua ngưỡng sai số không?",
  "answer": "Có, chênh 0,000002 nhỏ hơn 0,00001 nhưng quyết định đảo. Ghi riêng và kiểm tra chính sách biên."
 },
 "pay-w11-1": {
  "ask": "Sự kiện đến muộn làm đổi cửa sổ nào?",
  "why": "Dùng thời điểm giao dịch để chọn cửa sổ và thời điểm nhận để biết dữ liệu nào đã sẵn sàng. Khử trùng theo event_id. Tách tiền tệ khi chưa có tỷ giá.",
  "pic": "clock 09:30 · E1>clock 10:00 · E2>bug E1 đến trễ>file Ghi phiên bản",
  "steps": [
   "Dùng luồng mẫu E1–E3 trong bảng. Lưu thời điểm giao dịch và thời điểm nhận riêng.",
   "Tính vector ở thời điểm quyết định bằng hai bản Python và Java. Phát lại trùng ID và đảo thứ tự.",
   "So từng vector và ghi chính sách với sự kiện đến trễ, giao dịch đầu tiên và tiền tệ khác."
  ],
  "code": "Mã giả cho E2 tại t\nlọc các event có thời điểm nhận ≤ lúc dự đoán\nbỏ event_id trùng, giữ cùng ví và tiền tệ\nlấy t − 60 phút ≤ event_time < t\ntrả count, sum và phiên bản dữ liệu",
  "rows": [
   [
    "Sự kiện",
    "Đến lúc",
    "Tính lúc 10:00"
   ],
   [
    "E1 09:30",
    "10:05",
    "Chưa"
   ],
   [
    "E3 09:40",
    "09:45",
    "Có"
   ],
   [
    "E2 10:00",
    "10:00",
    "Loại"
   ]
  ],
  "tip": "Chọn chính sách giữ điểm ban đầu, khi nhận muộn thì tính bản hiệu chỉnh có nhãn riêng. Phát lại cùng thứ tự đến trên Python và Java. Đảo thứ tự mảng không được đổi kết quả khi hai mốc thời gian giữ nguyên.",
  "quiz": "Tại sao chỉ sắp xếp event_time chưa tái hiện được online?",
  "answer": "Nó đưa cả dòng đến sau quyết định vào quá khứ. Cần lưu thời điểm hệ thống thực sự có dữ liệu."
 },
 "pay-w11-2": {
  "ask": "Tách điểm rủi ro khỏi giao dịch tiền",
  "why": "Worker đọc TransferPosted đã commit, tạo vector rồi gọi ONNX ngoài transaction ghi sổ. Lưu điểm theo cặp sự kiện và phiên bản để một mô hình chạy lại không tạo dòng trùng.",
  "pic": "db E7>java Worker>chart M1 · 0,82>db risk_scores",
  "steps": [
   "Dùng worker C6.2 và model C10.3. Tạo bảng điểm và gắn event_id từ outbox vào log thử.",
   "Gọi infer bên ngoài transaction chuyển tiền, ghi score rồi xác nhận sự kiện.",
   "Phát lại E7 hai lần với M1 rồi với M2. Kiểm số điểm theo cặp khóa và số bút toán không đổi."
  ],
  "code": "CREATE TABLE risk_scores(\n event_id text, model_version text,\n score real NOT NULL CHECK(score BETWEEN 0 AND 1),\n PRIMARY KEY(event_id,model_version));\nINSERT INTO risk_scores VALUES ('E7','M1',0.82)\nON CONFLICT DO NOTHING;",
  "rows": [
   [
    "Lượt",
    "Phiên bản",
    "Tổng dòng"
   ],
   [
    "E7",
    "M1",
    "1"
   ],
   [
    "E7 lại",
    "M1",
    "1"
   ],
   [
    "E7",
    "M2",
    "2"
   ]
  ],
  "tip": "Theo một mã truy vết giả từ T7 đến E7 và M1. Chỉ xác nhận sau khi ghi điểm thành công. Lưu payload hoặc phiên bản vector nếu cần phân biệt một lần tính hiệu chỉnh.",
  "quiz": "Worker lỗi giữa lúc tính điểm có được đảo giao dịch không?",
  "answer": "Không. Giao dịch đã commit. Giữ sự kiện chưa hoàn tất và xử lý lại với đúng phiên bản."
 },
 "pay-w11-3": {
  "ask": "Xếp hàng cho người rà soát",
  "why": "Chỉ tạo danh sách cho ngày đã khóa. Chọn một điểm trên mỗi sự kiện cho phiên bản đã chốt. Dùng ID tăng dần khi điểm bằng nhau để lần chạy lại không đảo thứ tự.",
  "pic": "chart Điểm M1>clock Chốt ngày>file Top K>lock Người duyệt",
  "steps": [
   "Cố định ngày và múi giờ, chốt run_id cùng model_version. Tạo daily_scores từ các sự kiện thuộc ngày đó.",
   "Sắp thứ tự và giới hạn K. Thử K=2 trên ba ID trong bảng và sau đó trở về 20.",
   "Gọi tài khoản có quyền và thiếu quyền. So cùng một lượt nhiều lần và ghi rõ số điểm chưa có."
  ],
  "code": "-- daily_scores là tập đã lọc ngày và model\nSELECT event_id,score FROM daily_scores\nWHERE run_id = ? AND score IS NOT NULL\nORDER BY score DESC, event_id ASC\nLIMIT 20;",
  "rows": [
   [
    "ID",
    "Điểm",
    "Hạng"
   ],
   [
    "E1",
    "0,92",
    "1"
   ],
   [
    "E3",
    "0,84",
    "2"
   ],
   [
    "E7",
    "0,84",
    "3"
   ]
  ],
  "tip": "Khóa run_id sau khi tổng hợp. Kiểm scope người duyệt trước khi đọc. Tách điểm ngay khi giao dịch đến khỏi thứ hạng cuối ngày. Không cấp quyền đọc chi tiết ví chỉ vì có quyền xem danh sách.",
  "quiz": "K=2, E3 hòa E7 thì chọn ai?",
  "answer": "Chọn E1 và E3 theo thứ tự ID đã công bố. Lưu phiên bản lượt xếp hạng để tái lập."
 },
 "pay-w11-4": {
  "ask": "Khi model hỏng, chuyện gì vẫn phải chạy?",
  "why": "Phân biệt đã chuyển tiền với đã chấm điểm. Lưu trạng thái chờ và lý do riêng. Thử lại hữu hạn khi model tạm ngừng, cách ly dữ liệu sai schema cho đến khi sửa.",
  "pic": "coin Đã chuyển>bug Thiếu model>clock Chờ điểm>ok Phát lại",
  "steps": [
   "Dùng bản sao thử, dừng khả năng nạp model bằng cấu hình đường dẫn sai. Ghi một lệnh mới.",
   "Đọc trạng thái chuyển tiền và chờ điểm. Ghi lý do lỗi và số lần worker đã thử.",
   "Khôi phục đường dẫn, phát lại các ID thiếu. So sổ và kết quả trước sau, thử thêm sai schema."
  ],
  "code": "Mã giả\nnếu model chưa sẵn sàng: ghi RETRY và next_at\nnếu schema không khớp: ghi BLOCKED và lý do\nnếu đã có điểm cùng phiên bản: kết thúc\nnếu tính thành công: lưu điểm rồi xác nhận",
  "rows": [
   [
    "Tình huống",
    "Sổ cái",
    "Chấm điểm"
   ],
   [
    "Mất file",
    "Đã ghi",
    "RETRY"
   ],
   [
    "Sai cột",
    "Đã ghi",
    "BLOCKED"
   ],
   [
    "Khôi phục",
    "Không đổi",
    "SCORED"
   ]
  ],
  "tip": "Trên máy thử, cấu hình đường dẫn model trống, chuyển tiền rồi khôi phục file đúng. Đếm theo ID chưa có điểm, kể cả các ca lỗi chưa thử lại. Không dùng 0 thay trạng thái thiếu.",
  "quiz": "Vì sao điểm 0 không thể thay cho thiếu điểm?",
  "answer": "0 là kết quả mô hình hợp lệ. Thay như vậy sẽ che lỗi vận hành và làm lệch phân phối."
 },
 "pay-w12-1": {
  "ask": "Đo cả những giao dịch chưa có điểm",
  "why": "Chốt hạn D kể từ lúc ghi sổ. Mẫu số gồm mọi giao dịch đã đến hạn, tử số là số có điểm đúng hạn. Bắt đầu từ giao dịch để giữ cả dòng chưa chấm.",
  "pic": "#Đã đến hạn=10>Đúng hạn=8>Trễ=1>Chưa có=1",
  "steps": [
   "Tạo mười giao dịch đến hạn và hai giao dịch chưa đến hạn. Gắn tám điểm sớm, một trễ và để một trống.",
   "Lập bảng due theo công thức ở dưới. Đếm đủ ba nhóm trước khi tính phần trăm.",
   "Dừng worker và đo lại tại mốc mới. Kiểm số lệnh thiếu vẫn nằm trong mẫu số."
  ],
  "code": "-- due có đúng một dòng mỗi giao dịch đến hạn\nSELECT COUNT(*) AS total,\n COUNT(*) FILTER (WHERE scored_at <= deadline) AS on_time,\n COUNT(*) FILTER (WHERE scored_at IS NULL) AS missing\nFROM due;",
  "rows": [
   [
    "Nhóm",
    "Số ca",
    "Tính vào mẫu"
   ],
   [
    "Đúng hạn",
    "8",
    "Có"
   ],
   [
    "Trễ",
    "1",
    "Có"
   ],
   [
    "Chưa chấm",
    "1",
    "Có"
   ],
   [
    "Chưa tới hạn",
    "2",
    "Không"
   ]
  ],
  "tip": "Tạo due bằng LEFT JOIN lệnh đã ghi sổ với điểm của một phiên bản. Lọc deadline không quá thời điểm quan sát. Dừng worker rồi chạy lại, báo tỷ lệ và số lượng.",
  "quiz": "Chỉ chia cho chín giao dịch có điểm thì sai bao nhiêu?",
  "answer": "8/9 ≈ 88,9% thay vì 8/10 = 80%. Nếu mẫu số bằng 0, báo chưa có dữ liệu."
 },
 "pay-w12-2": {
  "ask": "Phân phối đổi có đồng nghĩa model tệ đi?",
  "why": "So cùng phiên bản, khoảng giờ và nhóm khách hàng. Theo dõi tỷ lệ đầu vào thiếu và tỷ lệ điểm cao. Muốn kết luận về recall cần có nhãn đủ trễ và cùng quy tắc chấm.",
  "pic": "#Trước (%)=10>Sau (%)=35",
  "steps": [
   "Chọn cùng giờ, cùng tập ID và model. Tạo hai bản dữ liệu, bản thứ hai chỉ thay phân phối số tiền.",
   "Tính lại đặc trưng và điểm. So tỷ lệ thiếu, số chấm thành công và tỷ lệ điểm cao.",
   "Nếu đã có nhãn, tính recall riêng. Nếu chưa, chỉ báo biến động đầu vào và điểm."
  ],
  "code": "def summary(x):\n    valid = x.score.dropna()\n    return {\"missing\": x.amount.isna().mean(),\n            \"above\": (valid >= .8).mean(),\n            \"scored\": len(valid)}\n# So với bản sao đầu vào có amount nhân 2 rồi chấm lại",
  "rows": [
   [
    "Kỳ",
    "Điểm ≥ 0,8",
    "Nhãn"
   ],
   [
    "A",
    "10 / 100",
    "Chưa có"
   ],
   [
    "B",
    "35 / 100",
    "Chưa có"
   ],
   [
    "Chênh",
    "25 điểm %",
    "Chưa kết luận"
   ]
  ],
  "tip": "Không thay trực tiếp cột score khi mô phỏng. Đổi amount trên bản sao rồi tính lại vector và điểm. Ghi cả tỷ lệ hàng không có điểm để tránh sai mẫu.",
  "quiz": "Cảnh báo nào hợp lý ở đây?",
  "answer": "Cảnh báo dịch chuyển phân phối và yêu cầu kiểm nguồn dữ liệu. Chưa đủ bằng chứng kết luận chất lượng dự đoán giảm."
 },
 "pay-w12-3": {
  "ask": "Thử model B mà không ảnh hưởng A",
  "why": "Shadow chạy B trên bản sao sự kiện. Chỉ A quyết định danh sách chính. Xác thực checksum và schema trước khi nạp, so theo cùng tập ID và đo riêng chi phí xử lý.",
  "pic": "file E7>java A chính>py B chạy thử>chart So theo ID",
  "steps": [
   "Dùng tập sao chép và hai phiên bản A, B. Xác nhận schema và checksum trước khi nạp.",
   "Gửi cùng ID tới hai phiên bản trong lab. Lưu điểm và thời gian chạy, A vẫn phục vụ danh sách chính.",
   "So chênh lệch từng cặp, đếm ID thiếu. Thử B không hợp lệ, kiểm A vẫn chạy."
  ],
  "code": "SELECT a.event_id, b.score-a.score AS diff\nFROM risk_scores a LEFT JOIN risk_scores b\n ON a.event_id=b.event_id AND b.model_version='B'\nWHERE a.model_version='A';",
  "rows": [
   [
    "ID",
    "A",
    "B"
   ],
   [
    "E7",
    "0,80",
    "0,85"
   ],
   [
    "E8",
    "0,60",
    "0,40"
   ],
   [
    "E9",
    "0,30",
    "Thiếu"
   ]
  ],
  "tip": "Khởi động hai consumer độc lập nhận cùng ID, dùng khóa event_id và model_version. So thêm p95 độ trễ. Thử file B sai kích thước và kiểm A tiếp tục có kết quả.",
  "quiz": "INNER JOIN sẽ che điều gì?",
  "answer": "E9 biến mất và độ phủ B trông tốt hơn thực tế. Đối chiếu hai bên với cả tập sự kiện nguồn."
 },
 "pay-w12-4": {
  "ask": "Quay về A thế nào khi B lỗi?",
  "why": "Runbook cần dấu hiệu kích hoạt, thao tác có thể đảo, người xác nhận và điều kiện kết thúc. Giữ model A cùng đúng scaler và schema. Việc đổi model không được gọi lại bước chuyển tiền.",
  "pic": "bug B lỗi>lock Dừng B>java Chọn A>ok Bù điểm",
  "steps": [
   "Khóa sẵn artifact A cùng manifest. Đặt rõ điều kiện chuyển về A và ghi mốc ban đầu.",
   "Dừng phân phối cho B, kiểm một mẫu chuẩn với A rồi xử lý ID tồn theo khóa cũ.",
   "Chốt thời gian hồi phục, số ID chưa chấm và sai lệch sổ. Lưu nhật ký và lệnh diễn tập."
  ],
  "code": "Ví dụ diễn tập cục bộ\n10:00 phát hiện B sai schema, chặn lượt B mới\n10:02 chọn A cùng manifest A, chạy fixture chuẩn\n10:03 phát lại các ID thiếu điểm A\n10:06 xác minh backlog và sổ cái",
  "rows": [
   [
    "Mốc",
    "Thiếu điểm A",
    "Lệch tiền"
   ],
   [
    "10:00",
    "12",
    "0"
   ],
   [
    "10:03",
    "5",
    "0"
   ],
   [
    "10:06",
    "0",
    "0"
   ]
  ],
  "tip": "Chốt trước điều kiện quay lui như lỗi schema hoặc thiếu điểm kéo dài. Lưu lúc phát hiện và lúc kiểm chứng cuối, cả số thiếu và trùng. Không ghi đè điểm B cũ.",
  "quiz": "Thời gian phục hồi trong mẫu là 2 hay 6 phút?",
  "answer": "6 phút từ lúc phát hiện đến lúc xác minh. Hai phút chỉ là thời gian chuyển cấu hình."
 },
 "pay-w13-1": {
  "ask": "Ngưỡng đo đến từ đâu?",
  "why": "Một baseline cần mô tả máy, mã, tải và tập dữ liệu đủ để tái tạo. Chạy thử ít request, xác nhận không lệch sổ rồi mới chọn ngưỡng thí nghiệm. Số ở đây là ví dụ.",
  "pic": "java JDK 21>db DB thử>clock 1 phút>file Baseline",
  "steps": [
   "Chụp cấu hình máy và phiên bản, cố định seed cùng tập ví riêng. Gắn tên cho mỗi lượt.",
   "Chạy thử tải nhỏ một phút. Đếm ID thành công và đối soát trước khi đo chính thức.",
   "Từ baseline đặt ngưỡng p99, lỗi và thời hạn D của lab. Ghi điều kiện khiến một lượt không hợp lệ."
  ],
  "code": "# PowerShell tại repo thực hành\njava -version\ngit rev-parse --short HEAD\ndocker compose ps\ndocker stats --no-stream\n# Ghi thêm CPU, RAM, connection pool, seed và phiên bản DB",
  "rows": [
   [
    "Thông số",
    "Mẫu",
    "Đơn vị"
   ],
   [
    "Seed",
    "42",
    "Cố định"
   ],
   [
    "Ví nóng",
    "20",
    "Phần trăm"
   ],
   [
    "p99 mục tiêu",
    "300",
    "ms"
   ],
   [
    "Lỗi tối đa",
    "1",
    "Phần trăm"
   ]
  ],
  "tip": "Tạo tài khoản đo tách khỏi dữ liệu ML. Một ví nóng nhận phần lớn yêu cầu theo phân bố đã công bố. Lưu file cấu hình, log thô và số dư trước sau.",
  "quiz": "p99 dưới 300 ms trên laptop có phải cam kết dịch vụ không?",
  "answer": "Không. Đây chỉ là ngưỡng của lab tại tải đã mô tả. Thay máy, dữ liệu hoặc phân bố đều có thể làm kết quả đổi."
 },
 "pay-w13-2": {
  "ask": "Máy phát tải có theo kịp không?",
  "why": "constant-arrival-rate cố bắt đầu số vòng cố định theo thời gian. Mỗi vòng cần một VU rảnh. Khi không có VU, k6 ghi dropped_iterations. Đo số lượt thực chạy trước khi tin p99.",
  "pic": "#Dự kiến=600>Đã chạy=300>Bỏ lỡ=300",
  "steps": [
   "Thêm route GET /api/slow chờ 300 ms bằng Thread.sleep, chỉ bật ở profile lab. Lưu đoạn k6 bên dưới vào load.js, làm nóng riêng rồi đo một phút.",
   "Chạy với 2 VU rồi 20 VU trong cùng điều kiện. Chuyển sang endpoint giao dịch trên máy thử với khóa riêng từng ý định.",
   "So iterations, dropped_iterations, lỗi HTTP và số commit. Giải thích vì sao hai số cuối có thể khác số vòng chạy."
  ],
  "code": "import http from \"k6/http\";\nexport const options = {\n  summaryTrendStats:[\"med\",\"p(95)\",\"p(99)\"],\n  scenarios:{load:{executor:\"constant-arrival-rate\",\n    rate:10,timeUnit:\"1s\",duration:\"60s\",\n    preAllocatedVUs:2,maxVUs:2}}};\nexport default function(){\n  http.get(\"http://127.0.0.1:8080/api/slow\");\n}",
  "rows": [
   [
    "Đầu vào",
    "Phép tính",
    "Kết quả"
   ],
   [
    "10 lần/s",
    "10 × 60",
    "600"
   ],
   [
    "2 VU, mỗi vòng hơn 300 ms",
    "2 trong mỗi 4 nhịp",
    "Khoảng 300"
   ],
   [
    "Bỏ lỡ",
    "600 − 300",
    "Khoảng 300, tức 50%"
   ],
   [
    "20 VU",
    "Luôn có VU rảnh",
    "600, không bỏ lỡ"
   ]
  ],
  "tip": "Chạy k6 run load.js. Khi thử bằng k6 1.8, hai lượt 2 VU và 20 VU đều báo p99 khoảng 302 ms, nên chỉ nhìn p99 thì không biết một nửa số vòng đã bị bỏ. Mặc định k6 không in p99, phải khai summaryTrendStats. Sau đó dùng POST thật với khóa riêng từng vòng, giữ khóa khi retry.",
  "quiz": "Nếu p99 giảm khi dropped_iterations tăng thì có nhanh hơn không?",
  "answer": "Chưa thể kết luận. Dịch vụ có thể chỉ nhận ít tải hơn. Xác nhận tốc độ thực và lượng commit trước khi so."
 },
 "pay-w13-3": {
  "ask": "Độ trễ của ai đang được đo?",
  "why": "Client chỉ thấy từ lúc gửi đến phản hồi. Thời gian chờ điểm còn bao gồm outbox, chờ worker và suy luận. Nối bằng transfer_id để so hai đường xử lý trên cùng dòng dữ liệu.",
  "pic": "clock Gửi 0 ms>db Ghi 40 ms>web Trả 55 ms>chart Điểm 240 ms",
  "steps": [
   "Ghi bốn mốc gửi, commit, phản hồi và có điểm cho mỗi ID. Dùng đồng hồ nhất quán.",
   "Đo A chỉ API và B có cả worker. Khởi tạo lại fixture giống nhau, dùng cùng lệnh k6.",
   "Ghép kết quả theo ID, tách timeout, báo phân vị và tài nguyên cho từng đường."
  ],
  "code": "client_ms = response_at - sent_at\nscore_ms = scored_at - committed_at\nthroughput = số ID thành công duy nhất / số giây\n# Không trộn đồng hồ của hai máy chưa đồng bộ",
  "rows": [
   [
    "Chỉ số",
    "Phép tính",
    "Kết quả"
   ],
   [
    "Client",
    "55 − 0",
    "55 ms"
   ],
   [
    "Chờ điểm",
    "240 − 40",
    "200 ms"
   ],
   [
    "Đầu cuối",
    "240 − 0",
    "240 ms"
   ]
  ],
  "tip": "Chạy cấu hình API riêng rồi API với worker. Tách DB hoặc khôi phục fixture giữa hai lượt. Báo p50, p95, p99, timeout, lỗi, CPU, RAM và số commit.",
  "quiz": "Các dòng chưa có điểm nên tính thành 0 ms không?",
  "answer": "Không. Đếm riêng dòng thiếu và quá hạn để tránh tạo cảm giác worker xử lý nhanh."
 },
 "pay-w13-4": {
  "ask": "Một lượt nhanh có thể là may mắn",
  "why": "Trong mỗi lượt, p99 là độ trễ tại phân vị 99. Lấy trung vị của ba p99 cho mỗi cấu hình và báo cả khoảng dao động. Đây không phải p99 tính chung mọi request.",
  "pic": "#Lượt 1=140>Lượt 2=115>Lượt 3=120",
  "steps": [
   "Tạo thư mục log riêng theo cấu hình và lượt. Chạy mỗi cấu hình ba lần trở lên.",
   "Lấy p99 từng lượt, tính trung vị và khoảng dao động. Kiểm số mẫu và số lượt bị bỏ.",
   "Thêm thresholds vào options của k6. Lưu mã thoát và kết quả đối soát để người khác lặp lại."
  ],
  "code": "from statistics import median\nruns = [140,115,120]\nprint(median(runs), min(runs), max(runs))\n# Thêm vào options của k6 khi ngưỡng đã được chốt\n# thresholds: {http_req_duration:[\"p(99)<300\"]}",
  "rows": [
   [
    "Lượt",
    "Số mẫu",
    "p99 ms"
   ],
   [
    "1",
    "600",
    "140"
   ],
   [
    "2",
    "600",
    "115"
   ],
   [
    "3",
    "600",
    "120"
   ]
  ],
  "tip": "Mỗi lượt ghi seed, thời lượng, định danh bản build, dropped và drift. Xác nhận k6 thất bại khi đặt thử ngưỡng quá chặt. Trả ngưỡng về mức lab sau khi kiểm.",
  "quiz": "Một bản mới đạt 119 ms có đủ bằng chứng cải thiện?",
  "answer": "Chưa. Chênh 1 ms so với trung vị 120 nhỏ hơn dao động mẫu. Cần thử A/B có đối chứng."
 },
 "pay-w14-1": {
  "ask": "Tìm nơi cần tối ưu trước khi sửa",
  "why": "Thu JFR cùng khoảng thời gian chạy tải, rồi đọc truy vấn tương ứng bằng EXPLAIN ANALYZE. Tách thời gian lấy dữ liệu, chuẩn hóa và suy luận. Một khâu chiếm nhiều thời gian là ứng viên để thử.",
  "pic": "#Đọc DB=65>Chuẩn hóa=10>ONNX=20>Khác=5",
  "steps": [
   "Mở JVM bằng JDK có jcmd và jfr. Bật ghi trong khoảng đang tạo tải.",
   "Xem sự kiện bằng jfr print --events jdk.ExecutionSample pay.jfr. Đo từng bước và chạy EXPLAIN trên dữ liệu thử.",
   "Lưu giả thuyết và số liệu có thể bác bỏ. Chỉ thử thay đổi tại điểm đã quan sát."
  ],
  "code": "# Đọc PID của JVM thử bằng jcmd -l\njcmd 1234 JFR.start name=pay settings=profile duration=60s filename=pay.jfr\njfr summary pay.jfr\n-- Trong psql trên dữ liệu thử\nEXPLAIN (ANALYZE,BUFFERS)\nSELECT id FROM transfers WHERE src='A';",
  "rows": [
   [
    "Dấu vết",
    "Giả thuyết",
    "Kiểm tiếp"
   ],
   [
    "Nhiều block",
    "Đọc rộng",
    "Plan"
   ],
   [
    "CPU cao",
    "Tính toán",
    "Stack mẫu"
   ],
   [
    "Chờ lâu",
    "Khóa",
    "Thời gian đợi"
   ]
  ],
  "tip": "Thay 1234 bằng PID lab. ANALYZE thực thi truy vấn. Đo SELECT trên DB thử. Kiểm số hàng thực, buffers và thời gian, tránh suy ra chi phí chỉ từ chữ Seq Scan.",
  "quiz": "Điều gì bác bỏ giả thuyết truy vấn là nguyên nhân chính?",
  "answer": "Nếu truy vấn giảm mạnh nhưng thời gian toàn đường không đổi, cần xem lại thời gian chờ và các phần khác."
 },
 "pay-w14-2": {
  "ask": "Thay đúng một biến",
  "why": "Giữ y nguyên commit ứng dụng, fixture, tỷ lệ ví nóng và tải. Trên hai DB thử cùng dữ liệu, chỉ B có index cần đánh giá. Đảo thứ tự chạy để giảm tác động của cache.",
  "pic": "#A1=160>B1=130>A2=155>B2=132",
  "steps": [
   "Sao chép fixture, cố định mốc giờ. Tạo index ở B trên cột đúng với truy vấn đang đo.",
   "Đo xen kẽ ít nhất sáu cặp A/B với cùng seed. Kiểm plan có thực sự thay đổi hay không.",
   "Lưu thời gian, CPU, RAM, lỗi và số dư. Ghi cả chi phí ghi phát sinh."
  ],
  "code": "-- Ví dụ khi bảng đã có cột thời gian created_at\nCREATE INDEX ix_src_time ON transfers(src,created_at);\nANALYZE transfers;\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT amount FROM transfers WHERE src='A'\n AND created_at >= now() - interval '1 hour';",
  "rows": [
   [
    "Cặp",
    "A ms",
    "B ms"
   ],
   [
    "1",
    "160",
    "130"
   ],
   [
    "2",
    "155",
    "132"
   ],
   [
    "3",
    "162",
    "134"
   ],
   [
    "4",
    "158",
    "131"
   ],
   [
    "5",
    "161",
    "129"
   ],
   [
    "6",
    "157",
    "133"
   ]
  ],
  "tip": "Thay now() bằng cùng mốc cố định nếu chạy lại. Đảo thứ tự từng cặp A/B rồi B/A. Sáu cặp cùng nghiêng một phía thì khả năng do may rủi khoảng 3%, ba cặp thì tới 25%. Kiểm CPU, RAM, p99, lỗi, chi phí ghi và đối soát. Biểu đồ minh họa hai cặp đầu.",
  "quiz": "Vì sao thêm index vẫn có thể gây hại?",
  "answer": "Mỗi lần ghi cần duy trì cấu trúc mới. Lợi ích đọc phải đủ lớn so với chi phí ghi và dung lượng."
 },
 "pay-w14-3": {
  "ask": "Thử làm giả thuyết của mình sai",
  "why": "Nếu index giúp khi dữ liệu phân tán, liệu nó còn giúp khi 80% lệnh cùng vào một ví? Viết dự đoán trước. Dùng hai cấu hình trong mỗi mức nóng, cố định tổng tốc độ.",
  "pic": "#A nhẹ=160>B nhẹ=130>A nóng=340>B nóng=338",
  "steps": [
   "Dự đoán trước điểm nghẽn khi tăng tỷ lệ ví nóng. Giữ nguyên các yếu tố còn lại.",
   "Chạy A và B riêng tại 20% và 80%. Đo thời gian chờ và dropped_iterations.",
   "Bỏ lượt không hợp lệ theo tiêu chí đã chốt, giải thích kết quả trái dự đoán nếu có."
  ],
  "code": "Dự đoán mẫu\nỞ 20% ví nóng, B giảm thời gian truy vấn.\nỞ 80%, chờ khóa có thể lấn át phần đọc.\nMỗi mức chạy A và B cùng seed, đo lại theo cặp.",
  "rows": [
   [
    "Ví nóng",
    "Chênh p99",
    "Nhận định"
   ],
   [
    "20%",
    "−30 ms",
    "Có tín hiệu"
   ],
   [
    "80%",
    "−2 ms",
    "Cần lặp"
   ],
   [
    "Mất tải",
    "Bất kỳ",
    "Loại lượt"
   ]
  ],
  "tip": "Ghi rõ tiêu chí loại lượt từ trước. Đối chiếu số dư, điểm và timeout cho cả A lẫn B. Không bỏ lượt chậm chỉ vì bất lợi.",
  "quiz": "Nếu chỉ B có dropped_iterations thì sao?",
  "answer": "Không so hai p99 trực tiếp. Tìm giới hạn máy phát, điều chỉnh cho cả hai và đo lại cùng mức tải thực."
 },
 "pay-w14-4": {
  "ask": "Bản tối ưu có đáng giữ không?",
  "why": "Quyết định dựa trên hiệu ứng, độ dao động và các điều kiện không được vi phạm. Một phép đo nhanh hơn không bù được sai số dư hoặc quyền truy cập.",
  "pic": "chart Hiệu năng>test Số dư>test Điểm AI>file ADR",
  "steps": [
   "Gom log thô theo cặp. So hiệu ứng điển hình với khoảng dao động và các lỗi.",
   "Chạy lại bộ kiểm sổ và parity. Ghi quyết định giữ hoặc bỏ cùng điều kiện quay lui.",
   "Đưa ADR một trang cho người khác tái lập bằng lệnh đầy đủ trên cùng fixture."
  ],
  "code": "ADR mẫu · index cửa sổ\nA = [160,155,162] ms\nB = [130,132,134] ms\nTrung vị giảm (160−132)/160 = 17,5%\nGiữ thử ở lab nếu không tăng lỗi và drift = 0\nQuay lui bằng migration riêng đã thử",
  "rows": [
   [
    "Điều kiện",
    "Kết quả",
    "Xử lý"
   ],
   [
    "Lệch tiền",
    "1",
    "Loại"
   ],
   [
    "Điểm lệch",
    "Quá ngưỡng",
    "Điều tra"
   ],
   [
    "A/B ổn",
    "Đúng",
    "Có thể giữ"
   ]
  ],
  "tip": "Đính kèm lệnh, cấu hình và log. Nêu rõ khi ví nóng hiệu ứng có thể mất. Chỉ xem xét GPU nếu đo cho thấy suy luận chiếm phần lớn và có đủ tải.",
  "quiz": "Nếu giảm 17,5% mà lỗi tăng gấp đôi thì giữ không?",
  "answer": "Không theo điều kiện đã chốt. Quay lại cấu hình an toàn, tìm nguyên nhân lỗi trước khi thử lại."
 },
 "pay-w15-1": {
  "ask": "Vì sao trang hai bị lặp?",
  "why": "Dựng 5 cảnh báo A–E với điểm 9,8,8,7,6. Khi hai dòng bằng điểm, ORDER BY score không cố định vị trí. Nếu chèn thêm một dòng đầu bảng, OFFSET còn dịch toàn bộ trang.",
  "pic": "file Trang 1 · A B>bug Chèn X>file Trang 2 · B C>test Lặp B",
  "steps": [
   "Ghi ticket bằng ví dụ năm ID. Lần từ đường GET trang 2 đến ORDER BY.",
   "Tái hiện một lần khi hòa điểm và một lần khi đổi dữ liệu giữa hai trang.",
   "Chốt tiêu chí ở cùng run_id, không thiếu hoặc lặp ID. Dùng test đỏ làm bằng chứng."
  ],
  "code": "-- Tái hiện trên bảng mẫu trước khi khóa lượt\nSELECT event_id,score FROM daily_scores\nORDER BY score DESC,event_id ASC\nLIMIT 2 OFFSET 2;",
  "rows": [
   [
    "Mốc",
    "Thứ tự",
    "Trang 2"
   ],
   [
    "Ban đầu",
    "A B C D E",
    "C D"
   ],
   [
    "Chèn X",
    "X A B C D E",
    "B C"
   ],
   [
    "Ảnh cố định",
    "A B C D E",
    "C D"
   ]
  ],
  "tip": "Viết test đọc trang 1, chèn X điểm 10 vào lượt mới rồi đọc tiếp. Chốt với người giao việc rằng lượt cũ phải giữ cùng tập ID. Kiểm dữ liệu tại API và câu SQL.",
  "quiz": "Thêm ID làm khóa phụ đã đủ chưa?",
  "answer": "Chỉ xử lý hòa điểm. Khi tập kết quả còn đổi, vẫn phải đóng băng lượt và dùng con trỏ đúng phiên bản."
 },
 "pay-w15-2": {
  "ask": "Con trỏ ghi nhớ dòng nào?",
  "why": "Trang tiếp bắt đầu sau phần tử cuối của trang trước. Điểm giảm nên lấy điểm thấp hơn. Khi bằng điểm lấy ID lớn hơn. Gắn con trỏ với run_id và kiểm tra quyền lại ở từng lần gọi.",
  "pic": "file A9 · B8>lock R1 B8>file C8 · D7>file E6",
  "steps": [
   "Lưu run_id, score cuối và event_id cuối trong cursor. Xác nhận quyền và phiên bản trước khi đọc.",
   "Đọc đến hết bằng LIMIT 2 trên bộ năm ID, thử lại với R2 được tạo trong lúc đọc.",
   "So danh sách và tập ID, thử cursor sai, trang rỗng và endpoint cũ. Ghi cách tắt route mới."
  ],
  "code": "SELECT event_id,score FROM daily_scores\nWHERE run_id = :run AND (score < CAST(:s AS real)\n OR (score = CAST(:s AS real) AND event_id > :id))\nORDER BY score DESC, event_id ASC LIMIT 2;\n-- Tham số ví dụ R1, 8, B. Ép :s về kiểu của cột score",
  "rows": [
   [
    "Sau",
    "Trang",
    "Con trỏ mới"
   ],
   [
    "Đầu",
    "A B",
    "8 B"
   ],
   [
    "8 B",
    "C D",
    "7 D"
   ],
   [
    "7 D",
    "E",
    "Hết"
   ]
  ],
  "tip": "Dùng NamedParameterJdbcTemplate cho tham số có tên. Bỏ điều kiện con trỏ ở trang đầu. Không làm tròn điểm. Cột score là real, còn Java double gửi vào thành double precision. Ở hai kiểu này 0,8 không bằng 0,8, nên thiếu CAST thì trang sau mất hoặc lặp dòng. Giữ route cũ và thử sai run_id, rỗng, hết trang, thiếu quyền và hòa điểm.",
  "quiz": "Nếu chỉ dùng score < 8 thì mất ID nào?",
  "answer": "Mất C vì C cũng có 8 điểm. Kiểm hợp các trang có đúng năm ID duy nhất."
 },
 "pay-w15-3": {
  "ask": "Trả lời phản biện bằng một phép thử",
  "why": "Viết PR ngắn nêu lỗi, cách tái hiện, phạm vi thay đổi, đo tải và cách quay lui. Chọn một phản biện làm thay đổi cụ thể mà reviewer kiểm được.",
  "pic": "file PR>user Review>test Test mới>ok Commit sửa",
  "steps": [
   "Viết PR theo ví dụ. Đính kèm test ranh giới và lệnh k6 cũ để người đọc chạy lại.",
   "Nhờ một người phản biện hoặc tự ghi chú rõ là tự review. Phản hồi bằng dữ liệu cùng tải.",
   "Lưu thay đổi theo commit, plan và p99 trước sau. Đánh dấu câu hỏi còn bỏ ngỏ."
  ],
  "code": "PR mẫu\nLỗi: B lặp khi lô xếp hạng thay đổi.\nSửa: gắn cursor với run_id và thứ tự (score,id).\nTest: đọc R1 trong lúc tạo R2, đủ năm ID.\nRủi ro: cursor cũ. Giữ endpoint cũ để quay lui.",
  "rows": [
   [
    "Phản hồi",
    "Hành động",
    "Minh chứng"
   ],
   [
    "Sai phiên bản",
    "Chặn",
    "Test 400"
   ],
   [
    "Tải tăng",
    "Đo A/B",
    "Hai log"
   ],
   [
    "Thiếu quyền",
    "Kiểm lại",
    "Test 403"
   ]
  ],
  "tip": "Chạy k6 cũ cùng fixture trước và sau. So query plan, p99 và lỗi. Lưu đường dẫn commit, câu phản biện và lý do xử lý. Đánh dấu tự review nếu làm một mình.",
  "quiz": "Reviewer đề nghị bỏ khóa ID để SQL gọn hơn. Trả lời gì?",
  "answer": "Đưa ca B và C hòa điểm. Bỏ ID làm mất thứ tự xác định, nên giữ và bổ sung test giải thích."
 },
 "pay-w15-4": {
  "ask": "Từ ticket mơ hồ đến lỗi tái hiện được",
  "why": "Nhờ bạn giữ kín nguyên nhân. Tách triệu chứng khỏi phỏng đoán. Tạo dữ liệu tối thiểu, thấy test đỏ trước rồi sửa ít nhất có thể và chạy toàn bộ test liên quan.",
  "pic": "bug Triệu chứng>test Test đỏ>java Sửa nhỏ>ok Test xanh",
  "steps": [
   "Nhận ticket chỉ có triệu chứng và điều kiện đạt. Thu nhỏ thành input có thể chạy lại.",
   "Chạy test mục tiêu trước khi sửa. Giữ log, sửa tối thiểu và chạy lại cùng test.",
   "Chạy verify toàn bộ, so diff và ghi rủi ro hồi quy. Đánh dấu ai chọn lỗi và mức gợi ý."
  ],
  "code": "# Ví dụ với một test hồi quy bạn vừa viết\ngit switch -c fix/page-boundary\n.\\mvnw.cmd \"-Dtest=PageBoundaryTest\" test\ngit diff --stat\n.\\mvnw.cmd verify",
  "rows": [
   [
    "Mốc",
    "Mong đợi",
    "Quan sát mẫu"
   ],
   [
    "Trước",
    "5 ID",
    "4 ID"
   ],
   [
    "Sau",
    "5 ID",
    "5 ID"
   ],
   [
    "Trang rỗng",
    "0 ID",
    "0 ID"
   ]
  ],
  "tip": "Ví dụ trang là bài tập cách điều tra. Khi nghiệm thu dùng lỗi mới do người khác chọn. Nếu tự tạo, ghi rõ đã biết nguyên nhân. Giữ log và ghi rủi ro còn lại.",
  "quiz": "Test đã xanh trước khi sửa có chứng minh bản vá đúng không?",
  "answer": "Không. Kiểm test đang chạy đúng nhánh, dữ liệu và môi trường rồi thu hẹp đến khi tái hiện được."
 },
 "pay-w16-1": {
  "ask": "Khởi động dịch vụ từ một thư mục sạch",
  "why": "Compose cung cấp DNS theo tên service. API trong container kết nối db:5432, worker đọc cùng schema sau migration. Chờ DB sẵn sàng trước khi kiểm endpoint. Dùng tài khoản tiến trình không phải root.",
  "pic": "file Compose>db PostgreSQL>java API>clock Worker",
  "steps": [
   "Đóng gói JAR, kiểm tên thực trong target. Tạo Dockerfile cùng Compose cho db, api và worker.",
   "Cấu hình riêng vai trò api và worker. Dùng DB lab trắng, đợi migration, kiểm kết nối và endpoint.",
   "Tạo một T7, theo dõi E7 tới điểm. Thử khởi động lại từng service và kiểm dữ liệu."
  ],
  "code": "# Dockerfile của bản JAR đã đóng gói\nFROM eclipse-temurin:21-jre\nWORKDIR /app\nCOPY target/payai.jar app.jar\nUSER 10001:10001\nENTRYPOINT [\"java\",\"-jar\",\"app.jar\"]",
  "rows": [
   [
    "Service",
    "Điều kiện",
    "Kiểm tra"
   ],
   [
    "db",
    "Chấp nhận kết nối",
    "pg_isready"
   ],
   [
    "api",
    "Migration xong",
    "Status 200"
   ],
   [
    "worker",
    "Đọc outbox",
    "Có điểm"
   ]
  ],
  "tip": "Đặt đúng tên JAR hoặc đổi COPY. Dùng biến môi trường cho cấu hình cục bộ. Chạy docker compose config --quiet, docker compose up -d --build rồi docker compose ps. Dùng DB thử trắng mới cho lượt đầu.",
  "quiz": "Vì sao localhost trong API không tìm thấy DB container khác?",
  "answer": "localhost trỏ về container hiện tại. Trong mạng Compose dùng tên service db và cổng nội bộ 5432."
 },
 "pay-w16-2": {
  "ask": "Một bản chạy được còn thiếu gì?",
  "why": "Rà từng rủi ro bằng bằng chứng có thể lặp. Kiểm quyền tiến trình, cấu hình runtime, log, phụ thuộc và dữ liệu đóng kèm. Dùng dữ liệu và chuỗi đánh dấu giả, không in bí mật.",
  "pic": "file Image>lock Quyền>test Kiểm log>ok Quyết định",
  "steps": [
   "Lập danh sách kiểm tra trước phát hành, đặt giới hạn tài nguyên cho container thử.",
   "Kiểm UID, phụ thuộc, dữ liệu image và log với chuỗi giả. Chạy lại ca bị từ chối quyền.",
   "Ghi rủi ro kèm cách sửa. Chặn bản có lỗi nghiêm trọng, lặp lại các phép kiểm sau sửa."
  ],
  "code": "docker compose exec api id -u\ndocker compose ps\n.\\mvnw.cmd dependency:tree\n# Tìm riêng chuỗi giả trong log thử\ndocker compose logs api | Select-String \"TEST_ONLY_MARKER\"",
  "rows": [
   [
    "Phép kiểm",
    "Đạt",
    "Chặn"
   ],
   [
    "UID",
    "10001",
    "0"
   ],
   [
    "Chuỗi nhạy cảm giả",
    "Không hiện",
    "Có trong log"
   ],
   [
    "API chéo ví",
    "Từ chối",
    "Đọc được"
   ]
  ],
  "tip": "Đặt giới hạn bộ nhớ, chạy smoke test và xem docker stats --no-stream. Xem quy tắc COPY và danh sách file trong JAR. dependency:tree chỉ liệt kê, dùng báo cáo quét phụ thuộc của CI để đánh giá lỗi nghiêm trọng.",
  "quiz": "Đã chạy non-root có chứng minh không lọt khóa trong image không?",
  "answer": "Chưa. Kiểm riêng nguồn build, lớp image và dữ liệu đóng gói. Không đưa file .env hay dữ liệu cá nhân vào ngữ cảnh build."
 },
 "pay-w16-3": {
  "ask": "Khôi phục vào DB mới",
  "why": "Bản sao lưu chỉ được chứng minh khi phục hồi thành công. Tạo bản dump của DB mô phỏng, khôi phục vào tên mới và so cùng một mốc dữ liệu. Không thay thế DB đang dùng.",
  "pic": "db payai_lab>file lab.dump>db restore_lab>test So ID",
  "steps": [
   "Ghi snapshot số dư và ID rồi sao lưu DB mô phỏng. Đảm bảo tên DB đích chưa tồn tại.",
   "Khôi phục sang DB mới. Kết nối riêng DB đó và kiểm schema, bản ghi cùng ràng buộc.",
   "Đo thời gian và số ID bị mất theo mốc sao lưu. Giữ nguyên DB nguồn."
  ],
  "code": "# PowerShell · PostgreSQL client và DB lab\n$env:PGHOST='127.0.0.1'\n$env:PGPORT='55432'\n$env:PGUSER='lab'\npg_dump -Fc -d payai_lab -f lab.dump\ncreatedb restore_lab\npg_restore --exit-on-error --no-owner -d restore_lab lab.dump\npsql -d restore_lab -c \"SELECT count(*) FROM entries\"",
  "rows": [
   [
    "Bảng",
    "Lúc sao lưu",
    "Sau khôi phục"
   ],
   [
    "transfers",
    "10",
    "10"
   ],
   [
    "entries",
    "20",
    "20"
   ],
   [
    "outbox",
    "10",
    "10"
   ],
   [
    "risk_scores",
    "9",
    "9"
   ]
  ],
  "tip": "Ghi thời điểm bắt đầu, khi DB truy cập được và khi đối soát xong. So ID, số dư, phiên bản schema, cặp event và model. Đo riêng lệnh sau mốc sao lưu.",
  "quiz": "Hai bảng cùng 20 dòng đã chắc giống nhau chưa?",
  "answer": "Chưa. So theo ID và nội dung từng dòng, tính lại tổng cho từng ví và tìm ID thiếu ở từng phía."
 },
 "pay-w16-4": {
  "ask": "45 phút xử lý một sự cố",
  "why": "Người hỗ trợ chọn một lỗi kín ở môi trường thử. Bắt đầu bằng tác động, giữ bằng chứng, giới hạn thay đổi và xác minh sau phục hồi. Chỉ dùng kịch bản dưới đây để diễn tập trước.",
  "pic": "clock 0–5 phút>chart 5–15 phút>java 15–30 phút>test 30–45 phút",
  "steps": [
   "Nhờ người khác tạo một lỗi kín trong lab. Bấm 45 phút và ghi triệu chứng đầu tiên.",
   "Báo tác động, thu hẹp bằng log, chỉ thực hiện thao tác hồi phục khi có bằng chứng.",
   "Đối soát sổ và điểm, ghi timeline, một test hồi quy và phần đã nhờ trợ giúp."
  ],
  "code": "docker compose ps\ndocker compose logs --since=10m worker\n# Sau khi xác định đúng worker dừng và cấu hình tốt\ndocker compose start worker\ndocker compose ps",
  "rows": [
   [
    "Mốc",
    "Việc",
    "Đầu ra"
   ],
   [
    "5 phút",
    "Báo tác động",
    "Số ID thiếu"
   ],
   [
    "15 phút",
    "Khoanh vùng",
    "Dấu vết"
   ],
   [
    "30 phút",
    "Khôi phục",
    "Worker chạy"
   ],
   [
    "45 phút",
    "Đối soát",
    "Drift và backlog"
   ]
  ],
  "tip": "Mẫu thông báo “13 giao dịch đã ghi sổ đang chờ điểm. Đang kiểm tra worker. Cập nhật tiếp lúc 10:15.” Sau khi khôi phục, viết test hồi quy và ghi người hỗ trợ.",
  "quiz": "Worker chạy lại là đủ đóng sự cố chưa?",
  "answer": "Cần chứng minh các ID tồn đã được xử lý, không trùng, số dư đúng và người liên quan nhận được cập nhật cuối."
 },
 "pay-w17-1": {
  "ask": "README giúp người khác kiểm chứng điều gì?",
  "why": "Một người chưa biết repo cần hiểu vấn đề, chạy được đường chính và tìm thấy phép thử cho từng khẳng định. Bắt đầu từ clone sạch và đo đến lần thành công đầu.",
  "pic": "file README>java Khởi động>web GET status>test Verify",
  "steps": [
   "Sắp README theo câu hỏi của người mới. Viết đầy đủ cách dựng môi trường và dữ liệu.",
   "Chạy từ một bản sao sạch, đo thời gian đến phản hồi đúng đầu tiên. Ghi mọi lỗi gặp phải.",
   "Đính kèm bảng kết quả và đường dẫn test theo từng khẳng định. Gỡ đường dẫn riêng của máy."
  ],
  "code": "# Thứ tự đọc mẫu\n1. Mục tiêu và dữ liệu giả\n2. API → PostgreSQL → outbox → worker\n3. JDK 21, Docker, biến cần đặt\n4. docker compose up -d --build\n5. GET /api/status và .\\mvnw.cmd verify\n6. Giới hạn, số đo và lệnh tái hiện",
  "rows": [
   [
    "Khẳng định",
    "Bằng chứng",
    "Giới hạn"
   ],
   [
    "Chống lặp",
    "RetryIT",
    "Một DB"
   ],
   [
    "Parity",
    "100 mẫu",
    "CPU"
   ],
   [
    "Tải",
    "Báo cáo k6",
    "Máy lab"
   ]
  ],
  "tip": "Nhờ người khác ghi câu lệnh đầu tiên bị kẹt mà bạn không giải thích miệng. Bổ sung đầu ra mẫu, sơ đồ, đường dẫn test và chỗ tải fixture hợp lệ. Không công bố số liệu giả.",
  "quiz": "Nếu chỉ chạy được trên máy đã có sẵn volume thì thiếu gì?",
  "answer": "Thiếu bước dựng dữ liệu từ DB trắng. Kiểm lại migration, fixture và biến môi trường từ đầu."
 },
 "pay-w17-2": {
  "ask": "Ba phút kể một luồng thật",
  "why": "Giữ cùng một ID giả xuyên suốt. Mỗi cảnh chỉ trả lời một câu hỏi. Mở sẵn terminal và kết quả test để thời lượng dành cho cơ chế và bằng chứng.",
  "pic": "clock 0–30 giây>coin 30–90 giây>chart 90–140 giây>ok 140–180 giây",
  "steps": [
   "Chọn cùng một ID từ đầu đến cuối và chuẩn bị log đã che dữ liệu. Tập trước theo đồng hồ.",
   "Ghi hình ba phút theo mốc trong bảng. Dừng ở kết quả quan trọng thay vì quay cảnh chờ.",
   "Kiểm phát lại, phụ đề hoặc lời giải thích và đường dẫn minh chứng từng đoạn."
  ],
  "code": "Lời thoại mẫu\n“Đây là lệnh T7. Phản hồi bị mất sau commit.\nGửi lại K7 cho cùng ID, sổ chỉ có hai dòng.\nWorker ghi điểm E7. Khi quay về A,\nsố dư không thay đổi.”",
  "rows": [
   [
    "Đoạn",
    "Cho xem",
    "Minh chứng"
   ],
   [
    "0–30",
    "Bài toán",
    "Sơ đồ"
   ],
   [
    "30–90",
    "Retry",
    "Hai bút toán"
   ],
   [
    "90–140",
    "Điểm",
    "E7"
   ],
   [
    "140–180",
    "Rollback",
    "Drift 0"
   ]
  ],
  "tip": "Dùng số liệu thật của lab. Ẩn email, token, tên máy và dữ liệu cá nhân. Xem lại ở cửa sổ không có môi trường dev. Ghi mốc thời gian dẫn tới test tương ứng.",
  "quiz": "Cắt gì nếu vượt ba phút?",
  "answer": "Bỏ thời gian chờ build và phần gõ lại lệnh. Giữ điều kiện đầu, lỗi chủ đích và phép kiểm kết quả."
 },
 "pay-w17-3": {
  "ask": "Mỗi dòng CV có thể bảo vệ không?",
  "why": "Tách yêu cầu bắt buộc và điểm cộng. Từ mỗi yêu cầu lần về mã, lệnh chạy, số đo và phần chính bạn làm. Đánh dấu thiếu khi chỉ mới đọc tài liệu.",
  "pic": "file Yêu cầu>java Mã nguồn>chart Phép đo>file CV",
  "steps": [
   "Tách yêu cầu của một tin Java và một tin AI phù hợp. Gắn mỗi kỹ năng với một artifact.",
   "Viết ba dòng CV có điều kiện đo và phần bạn làm. Bỏ kết quả chưa tái lập.",
   "Đánh dấu khoảng trống, điều kiện năm học và thời gian có thể làm việc trước khi ứng tuyển."
  ],
  "code": "Ví dụ cách viết khi đã đo được\n• Xây API chuyển tiền Java, kiểm retry bằng hai ca lỗi.\n• So điểm JVM/Python trên 100 mẫu CPU, lưu max delta.\n• Diễn tập phục hồi worker và đối soát ID bị trễ.\nThay số mẫu và kết quả bằng nhật ký của bạn.",
  "rows": [
   [
    "Yêu cầu",
    "Bằng chứng",
    "Trạng thái mẫu"
   ],
   [
    "Java",
    "TransferIT",
    "Có"
   ],
   [
    "AI runtime",
    "Parity report",
    "Có"
   ],
   [
    "Trực hệ thống thật",
    "Chưa có",
    "Thiếu"
   ]
  ],
  "tip": "Tạo hai cột Java backend và AI systems từ tin tuyển dụng cụ thể. Mỗi dòng CV phải có nơi truy ngược. Ghi rõ đây là mô phỏng và phần nào có trợ giúp.",
  "quiz": "Có được ghi số 10.000 request/s từ mục tiêu thiết kế không?",
  "answer": "Không. Chỉ dùng thông lượng đã đo, kèm điều kiện máy, khoảng thời gian và tiêu chí thành công."
 },
 "pay-w17-4": {
  "ask": "Vì sao một giao dịch xuất hiện ở hai trang cảnh báo?",
  "why": "Khi nhiều cảnh báo có cùng điểm, thứ tự chỉ theo điểm có thể thay đổi giữa các lần đọc. Cần xác định một lượt xếp hạng và quy tắc phá hòa trước khi đọc trang sau.",
  "pic": "clock 5 phút hỏi>file 10 phút nghĩ>java 20 phút viết>test 10 phút thử",
  "steps": [
   "Nhờ bạn chọn một lỗi PayAI mới, chỉ đưa triệu chứng. Nếu tự học, dùng ví dụ phân trang.",
   "Chốt đầu vào và kết quả mong đợi, viết test tái hiện rồi sửa thay đổi nhỏ nhất.",
   "Sau 45 phút ghi lỗi đầu tiên và mức gợi ý. Giải thích quyết định trong 90 giây."
  ],
  "code": "SELECT id, score FROM alerts WHERE run_id = :run AND (score < :score OR (score = :score AND id > :id)) ORDER BY score DESC, id ASC LIMIT 2",
  "rows": [["Trang","ID","Điểm"],["1","A, B","9, 8"],["2","C, D","8, 7"]],
  "tip": "Giữ run_id cố định. Kiểm cả trường hợp hai bản ghi đồng điểm ở hai phía con trỏ.",
  "quiz": "Vì sao chỉ lấy điểm nhỏ hơn điểm cuối sẽ mất C?",
  "answer": "B và C cùng 8 điểm. Cần xét thêm ID theo cùng thứ tự với truy vấn."
 },
 "pay-w18-1": {
  "ask": "Nâng schema khi dữ liệu cũ còn sống",
  "why": "Dùng cách mở rộng tương thích trước. Thêm cột tùy chọn, cho client cũ tiếp tục hoạt động, backfill ở bản sao rồi mới siết ràng buộc khi tất cả writer đã thích nghi.",
  "pic": "db Dữ liệu V1>file Thêm cột>java Client cũ>test Gửi lại K7",
  "steps": [
   "Dùng bản sao từ phiên bản cũ với T7 đã hoàn tất. Lưu số dư, ID, bút toán, outbox và khóa.",
   "Thực hiện migration có thể tương thích ngược, khởi động bản mới rồi thử lại bằng client cũ.",
   "Gửi lại K7, so dữ liệu và chứng minh có thể chuyển về ứng dụng cũ. Ghi thời gian."
  ],
  "code": "-- Ví dụ migration mở rộng trên DB thử\nALTER TABLE transfers ADD COLUMN channel text;\nUPDATE transfers SET channel='legacy' WHERE channel IS NULL;\nSELECT count(*) FROM transfers WHERE channel IS NULL;",
  "rows": [
   [
    "Kiểm",
    "Trước",
    "Sau"
   ],
   [
    "T7",
    "POSTED",
    "POSTED"
   ],
   [
    "Số dư A",
    "70",
    "70"
   ],
   [
    "Gửi lại K7",
    "T7",
    "T7"
   ],
   [
    "Bút toán",
    "2",
    "2"
   ]
  ],
  "tip": "Sao lưu trước. Dùng phiên bản ứng dụng cũ đọc và gửi lại sau nâng cấp. So cả outbox và khóa chống lặp. Kiểm khả năng quay lại binary cũ khi cột mới vẫn tồn tại.",
  "quiz": "Vì sao chưa đặt NOT NULL ngay sau backfill?",
  "answer": "Writer cũ có thể tiếp tục ghi mà không truyền cột. Chỉ siết khi có mặc định đúng hoặc đã chuyển hết writer."
 },
 "pay-w18-2": {
  "ask": "Tải tăng mười lần, khâu nào đầy trước?",
  "why": "Phân biệt tốc độ đến và tốc độ xử lý. Khi đầu vào vượt năng lực bền vững, hàng chờ tăng. Dùng phép tính trước khi đề xuất thêm broker hoặc tách dịch vụ.",
  "pic": "#Đến mỗi giây=100>Xử lý mỗi giây=80>Tồn thêm=20",
  "steps": [
   "Trong 10 phút đầu quy đổi tải tăng thành lệnh và sự kiện mỗi giây. Xác nhận yêu cầu thứ tự.",
   "Vẽ từng thành phần và sức chứa. Tính hàng tồn sau một phút và thời gian xả với giả định rõ ràng.",
   "Đổi một điều kiện khi phản biện, dùng số đo để quyết định khi nào cần tách worker."
  ],
  "code": "Giả định đo mẫu trong một phút\nAPI tăng 10 → 100 lệnh/s, mỗi lệnh một sự kiện\nWorker xử lý bền vững 80 sự kiện/s\nTồn tăng = (100 − 80) × 60 = 1.200 sự kiện\nNếu ngừng nhận mới, cần tối thiểu 15 giây để xả",
  "rows": [
   [
    "Phút",
    "Nội dung",
    "Cần chốt"
   ],
   [
    "0–10",
    "Yêu cầu",
    "SLO"
   ],
   [
    "10–25",
    "Kiến trúc",
    "Nút nghẽn"
   ],
   [
    "25–35",
    "Sự cố",
    "Backpressure"
   ],
   [
    "35–45",
    "Phản biện",
    "Số đo"
   ]
  ],
  "tip": "Vẽ API, pool DB, outbox và worker. Nêu cách giữ thứ tự theo ví, giới hạn đầu vào và cảnh báo độ tuổi hàng đợi. Dùng số đo thực để thay ví dụ.",
  "quiz": "Tăng gấp đôi worker có luôn giải quyết được không?",
  "answer": "Không nếu DB hoặc một khóa nóng đã bão hòa. Đo lại thông lượng, chờ khóa và lỗi sau mỗi thay đổi."
 },
 "pay-w18-3": {
  "ask": "Một lần nghiệm thu từ clone sạch",
  "why": "Chốt commit cần bảo vệ. Thực hiện theo trình tự để tách lỗi môi trường khỏi lỗi nghiệp vụ. Không dùng kết quả cũ nếu schema, mã model hoặc fixture đã đổi.",
  "pic": "file Clone sạch>test Verify>chart Parity · tải>lock Quyết định",
  "steps": [
   "Chốt commit và fixture. Dùng bản sạch cùng DB mới để chạy lần lượt các lệnh kiểm tra.",
   "Gom bằng chứng theo sáu chặng. Đối chiếu ID, số dư, quyền, thời gian, parity và rollback.",
   "Ghi đạt, chưa đo hoặc bị chặn cho từng tiêu chí. Không ký nghiệm thu khi còn sai tiền, quyền hoặc leakage."
  ],
  "code": "git rev-parse HEAD\ndocker compose up -d --build\n.\\mvnw.cmd clean verify\npython -m pytest -q\nk6 run load.js\n# Lưu log từng lệnh và kiểm drift sau đo",
  "rows": [
   [
    "Nhóm",
    "Bằng chứng",
    "Chặn nếu"
   ],
   [
    "Quyền",
    "Ma trận",
    "Đọc chéo ví"
   ],
   [
    "Sổ",
    "Retry và drift",
    "Lệch tiền"
   ],
   [
    "AI",
    "Leakage và parity",
    "Đọc tương lai"
   ],
   [
    "Vận hành",
    "Rollback",
    "Không phục hồi"
   ]
  ],
  "tip": "Đối chiếu log sáu chặng. Ghi cả test bị bỏ qua, lệnh thất bại và ảnh hưởng. Kiểm phiên bản fixture và chạy lại mô phỏng mất phản hồi. Hoãn phát hành khi có lỗi chặn.",
  "quiz": "Vì sao chỉ chạy unit test chưa đủ?",
  "answer": "Unit test không chứng minh kết nối PostgreSQL, migration, quyền tại HTTP và tương thích ONNX trên JVM."
 },
 "pay-w18-4": {
  "ask": "Bảo vệ một hệ thống có giới hạn",
  "why": "Đề nghị người khác chọn sự cố mới trên bản sạch. Giữ 45 phút để tự phát hiện và phục hồi. Sau đó trình bày một bất biến, một số đo tái lập được và một điều chưa chứng minh.",
  "pic": "bug Lỗi kín>test Đối soát>file Sáu mốc>ok Bảo vệ",
  "steps": [
   "Đề nghị một người chọn lỗi khác C16.4 trên bản sạch. Bắt đầu 45 phút tự xử lý.",
   "Giải thích tác động, chạy phép thử xác minh và khôi phục. Lưu log, ID và các gợi ý đã nhận.",
   "Xuất sáu mốc, trình bày điều chưa tái lập. Nếu chưa đạt, chốt lịch sửa và thử lại thay cho gắn tag."
  ],
  "code": "Khung bảo vệ\n1. Triệu chứng, thời điểm và ID ảnh hưởng\n2. Giả thuyết, phép thử và hành động phục hồi\n3. Sổ trước sau, backlog, điểm và quyền\n4. Lệnh tái lập, điều chưa biết, gợi ý đã dùng\n5. Quyết định phát hành và lý do",
  "rows": [
   [
    "Bằng chứng",
    "Đạt mẫu",
    "Còn thiếu"
   ],
   [
    "Sổ",
    "Drift 0",
    "ID nguồn"
   ],
   [
    "Worker",
    "Backlog 0",
    "Log phục hồi"
   ],
   [
    "Hồ sơ",
    "6 mốc",
    "Người duyệt"
   ]
  ],
  "tip": "Gom sáu mốc từ phần Ghi chép ở trang Dữ liệu. Đối chiếu với repo, test và nhận xét thật. Chỉ gắn tag khi tất cả điều kiện bắt buộc đạt. Nếu chưa đạt, ghi ca lỗi và lịch thử lại.",
  "quiz": "Xong đủ 72 bài có nghĩa là sẵn sàng làm production không?",
  "answer": "Chưa. Số bài chỉ ghi lại việc đã học. Bằng chứng kỹ thuật là khả năng tái hiện, giải thích và phục hồi khi điều kiện thay đổi."
 }
};
