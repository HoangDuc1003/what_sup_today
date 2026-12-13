# NVIDIA OA · Roadmap học 13–25/12/2026

Ngày rà soát: **13/12/2026, Asia/Saigon**. Mã nguồn đối chiếu ban đầu: [`610c1df`](https://github.com/HoangDuc1003/what_sup_today/commit/610c1dffe9aaac54061a4941380103ddc5a7dda3).

## Quyết định thiết kế

Đưa roadmap vào ứng dụng hiện có với **34 giờ chính và 4 giờ tùy chọn**. Mỗi ngày phải trả lời được: học gì, cần biết gì trước, làm trong bao lâu và giữ lại bằng chứng nào. Số phút, task được xếp và trạng thái lượt làm đọc từ [`HrSprint`](../hr-sprint.js); không tạo một kho tiến độ riêng cho roadmap.

Bản nghiên cứu trước có đưa việc debug `calibrate2`, chạy regression và phát hành ứng dụng vào giờ ôn. Các công việc đó thuộc phần triển khai phần mềm. Kế hoạch dưới đây dành toàn bộ ngân sách cho việc học, thực hành, chữa và tự kiểm của Hoàng. Ngày 24–25 ưu tiên củng cố; ngày 25 không thêm mock mới.

Các bài nhỏ về xác suất và SQL được đặt trước mock hỗn hợp S, trong chính khối 30 phút đã có: 13/12 học C++ 20′ + xác suất 10′; 14/12 học bộ nhớ 20′ + SQL 10′. Đây là giới thiệu và tự kiểm, chưa tương đương hoàn thành toàn bộ task SQL hoặc C++ dài hạn. Mock S vẫn có vai trò chẩn đoán: một số nội dung OS còn được học sâu hơn ở các ngày sau.

## Bằng chứng và giới hạn

| Điều cần biết | Kết luận tại thời điểm rà soát |
|---|---|
| Mã nguồn đang có | Checkout thật của `HoangDuc1003/what_sup_today`, bắt đầu từ `610c1df`; lịch 34 giờ và 5 mock đã tồn tại. |
| Năng lực đầu vào của người học | Chưa có một bộ bài làm mới bấm giờ được cung cấp cho lần rà soát này. Không suy ra điểm yếu của Hoàng từ điểm của chương trình chọn quy tắc. |
| `calibrate2` trong nhật ký cũ | Đã kiểm tra trace lưu riêng của vòng hiệu chỉnh. Mã từng phiên bản trung gian không có đầy đủ trong checkout. Xem [kiểm tra nội dung](oa-coverage.md) để tái chạy bộ cuối. |
| Kiểm định độc lập cũ | Nhật ký cho thấy có xem câu sai rồi sửa trên cùng tập. Tập đã dùng để điều chỉnh được xem là dữ liệu phát triển; điểm ở đó không chứng minh khả năng chuyển giao. |
| 25/12 | Ngày cuối của cửa sổ luyện; chưa có căn cứ coi là ngày thi. `NV_OA_DATE` vẫn chờ xác nhận. |
| Ngôn ngữ của bài thi thật | Bên tuyển dụng chọn ngôn ngữ được bật cho từng câu theo [HackerRank Candidate Support](https://candidatesupport.hackerrank.com/articles/2859650598-frequently-asked-questions-during-the-test). C++ là lựa chọn luyện hiện tại, không phải cam kết về cấu hình OA. |
| Cấu trúc và điểm mock | Đề nội bộ, các câu có trọng số bằng nhau. Hai mock hỗn hợp tham khảo tường thuật đợt khác; không xác nhận cấu trúc, điểm chuẩn hay xác suất đỗ NVIDIA. |

Không dựng lại một learner từ những đoạn lệnh đã bị cắt rồi gắn nhãn đó là kết quả tái hiện. Các bài học mới được kiểm tra về tính đúng và tính khả dụng; hiệu quả học của người dùng cần quan sát từ các lượt tự làm sau đó.

## Ngân sách đã đối chiếu với mã nguồn

Chạy `HrSprint.schedule(iso, 2)` cho 13 ngày và phân loại bằng `HrSprint.isExtra` cho kết quả:

| Phần | Phút | Giờ | Khối |
|---|---:|---:|---:|
| Chính | 2.040 | 34 | 47 |
| Tùy chọn | 240 | 4 | 4 |
| Tối đa nếu làm hết | 2.280 | 38 | 51 |

Hai khung sáng là **09:00–10:00**, **10:15–11:15**; nền tảng **14:00–14:30**; Python **18:00–18:30**. Khung 10:15 của ngày 16, 18, 20 và 22 là tùy chọn. Ngày 25 không có khung 10:15. Các giờ là khung sinh hoạt trong lịch người dùng; cần đặt thiết bị theo múi giờ Việt Nam khi sử dụng lịch này.

Đây là ngân sách của kế hoạch đầy đủ từ ngày 13, khi chưa có ngày nghỉ/lượt cũ. Roadmap hiển thị riêng số phút còn lại dựa trên dữ liệu thực. Bắt đầu muộn, nghỉ hoặc đã làm một phần không tạo nghĩa vụ học bù để đạt 34 giờ. Không cộng thêm Hardcore, NeetCode, lab dự án hoặc thẻ ôn ngoài ngân sách.

## Lịch học cụ thể

Các drill được chọn từ hàng đợi hiện có và ưu tiên lỗi đã ghi. Tên đề bấm giờ không hiển thị trước khi bắt đầu. Các đầu ra trong cột cuối là mục tiêu của buổi, không phải bằng chứng đã đạt.

| Ngày | Chính / thêm | 09:00–10:00 | 10:15–11:15 | 14:00–14:30 | 18:00–18:30 | Đầu ra cần giữ |
|---|---|---|---|---|---|---|
| 13/12 | 180′ / 0′ | Chẩn đoán C++ 2 câu | Drill đầu | C++ 20′ + xác suất 10′ | List | Bản nộp đầu, mốc giờ thật; phép đếm được giải thích bằng không gian mẫu |
| 14/12 | 180′ / 0′ | Drill theo lỗi | Drill tiếp theo | Pointer/mảng 20′ + SQL 10′ | Chuỗi | Ca biên bộ nhớ; dự đoán kết quả gom nhóm/NULL rồi đối chiếu |
| 15/12 | 180′ / 0′ | Mock S: 25 MCQ + 2 code | Chữa S + biến thể | Process/thread | Deque | Điểm từng phần, câu bỏ trống, một lỗi có phản ví dụ và bản sửa riêng |
| 16/12 | 120′ / 60′ | Drill theo lỗi | Tùy chọn: kiểm lại lỗi còn lặp | Đồng thời | Dict/dữ liệu | Lịch xen kẽ gây sai và cách đồng bộ; dữ liệu trùng/thiếu được xử lý |
| 17/12 | 180′ / 0′ | Mock A: 3 code | Chữa A + biến thể | Bit | Counter/sort | Mốc nộp/AC từng câu; giải thích điều kiện dùng phép bit và xử lý hòa |
| 18/12 | 120′ / 60′ | Drill theo lỗi | Tùy chọn: biến thể mới | Cache/locality | Đếm/thứ tự | Hai cách duyệt cùng dữ liệu có cùng kết quả; thứ tự đầu ra xác định |
| 19/12 | 180′ / 0′ | Mock M: 3 code | Chữa M + chi phí | Lifetime/UB | Set | Bản sửa lifetime; độ phức tạp gắn với giới hạn input |
| 20/12 | 120′ / 60′ | Drill theo lỗi | Tùy chọn: kiểm lại lỗi còn lặp | Bộ nhớ ảo | Subset | Tách page/offset và diễn giải thay trang trên bộ số mới |
| 21/12 | 180′ / 0′ | Mock B: 28 MCQ + 2 code | Chữa B + biến thể | C++ object/RAII | Ngữ nghĩa Python | Điểm mới độc lập; xác định chủ sở hữu tài nguyên và tác dụng của alias |
| 22/12 | 120′ / 60′ | Drill theo lỗi | Tùy chọn: biến thể mới | Lập lịch OS | JSON/validation | Gantt CPU và thời gian chờ; JSON thiếu/trùng/sai kiểu có ca kiểm |
| 23/12 | 180′ / 0′ | Mock L: 3 code | Chữa L + chuyển giao | Nhớ lại OS | Kiểm thử Python | Một bài mới thay điều kiện, có giải thích bất biến và bản test |
| 24/12 | 180′ / 0′ | Drill cuối | Ôn lỗi trong mock và nền tảng | Debug C/C++ | Log/collections | Hai lỗi mất điểm được thu nhỏ và kiểm lại; tách lỗi còn tồn tại |
| 25/12 | 120′ / 0′ | Ôn hai lỗi lặp | Nghỉ | Chọn cấu trúc dữ liệu | Tự viết thao tác thiết yếu | Viết lại từ trí nhớ, thử dữ kiện mới; chốt việc cần luyện tiếp |

**Timebox:** drill gồm 45′ độc lập + 15′ chữa; Python challenge gồm 20′ độc lập + 10′ chữa; sau mock có khối riêng 20′ phân tích + 35′ biến thể + 5′ lưu bằng chứng. Hết giờ thì ghi kết quả thực, kể cả chưa nộp; không kéo dài để đủ số AC. Nếu một dạng chưa hiểu, ghi rõ và dành khối chữa cho tiền đề còn thiếu.

## Tiên quyết và tiêu chí học

| Nhóm | Cần biết trước | Kiểm tra sau học |
|---|---|---|
| C++ cơ bản, bộ nhớ | Biến, vòng lặp, hàm và `vector` | Viết ví dụ với dữ kiện mới, giải thích kiểu tích lũy và thời điểm pointer/iterator hết hiệu lực |
| Xác suất | Phân số và phép đếm | Nêu rõ có/không hoàn lại, có/không xét thứ tự; giải bằng liệt kê nhỏ để tự kiểm |
| SQL nền tảng | Đọc một bảng nhỏ theo hàng/cột | Dự đoán số hàng và giá trị tổng hợp, phân biệt lọc hàng với lọc nhóm |
| OS và đồng thời | Trạng thái chương trình, tài nguyên dùng chung | Tự vẽ trace CPU/page/khóa; đổi dữ kiện rồi tính lại, không chỉ nhắc định nghĩa |
| DSA | Mảng, tra cứu, hàng đợi/ngăn xếp; đọc giới hạn | Nêu bất biến, cận thời gian/bộ nhớ và một trường hợp khiến cách đơn giản quá chậm |
| Python | Hàm, vòng lặp, cấu trúc cơ bản | Viết lại không nhìn mẫu, xử lý rỗng/trùng/hòa; kết quả kiểm được bằng ví dụ khác |
| Chữa mock | Đã chốt lượt đầu và lưu bản nộp | Ghi ca sai nhỏ nhất → nguyên nhân → sửa → test lại; bản chữa giữ riêng |

Thẻ học có câu hỏi truy hồi trước phần đối chiếu, ví dụ riêng và nguồn. Mở thẻ không tự hoàn thành task `nv-`. Tám thẻ Python theo bài bấm giờ chỉ mở khi đã kết thúc lượt làm. Trong lúc còn một lượt sprint chưa chốt, khóa đường mở bài học để hạn chế gợi ý chen vào lượt đo. Đây là hỗ trợ tính trung thực khi luyện, không phải cơ chế chống gian lận hay một hệ thống thi kín: mã và ngân hàng câu hỏi của app tĩnh vẫn có thể xem được.

## Điều chỉnh theo kết quả thật

1. Chưa có bài mới L0 phù hợp: giữ thứ tự mặc định và đo baseline, không đoán điểm yếu từ hồ sơ hay từ simulation.
2. Có lỗi được ghi: ưu tiên lỗi làm mất nhiều phút trong các lượt C++ mới tự làm gần nhất; thời gian chưa đo để trống. Khi thời gian bằng nhau, xem lỗi nào lặp lại.
3. Sai đọc đề/I/O: viết lại contract và tự chạy một ví dụ nhỏ trước khi viết mã. Sai ý tưởng: tìm phản ví dụ và nêu bất biến. Sai chi phí: tính cận theo input lớn nhất. Sai ngôn ngữ: viết thao tác gây lỗi từ trí nhớ.
4. Chỉ dùng khối tùy chọn khi còn lỗi cần kiểm lại; có thể nghỉ. Không biến bốn khối này thành backlog bắt buộc.
5. Kiểm lại lỗi sau **1, 3, 7 ngày** bằng cách đổi input hoặc điều kiện. Dùng thời gian chữa/ôn đang có; không cộng thêm phiên khi lịch đã đủ. Lượt quen hoặc có trợ giúp ghi riêng.
6. Khi nhận thư mời OA: đối chiếu ngày, thời lượng, ngôn ngữ và quy chế từng câu. Ngày trước/ngày thi dùng cơ chế ôn nhẹ hiện có; các mục chưa học không bị nhồi vào đêm trước.

Ngưỡng trên 80% là mục tiêu nội bộ đã có trong app. Với đề 27 câu cần 22 câu đúng; đề 30 câu cần 25; đề 3 code cần 3/3 để vượt ngưỡng. Tín hiệu đạt còn cần bằng chứng code độc lập và các điều kiện nhật ký hiện có. Không cộng điểm từ lần chữa vào điểm lần đầu, không xem AC cục bộ như AC trên HackerRank, không diễn giải dấu đạt thành xác suất được tuyển.

## Nguồn học gốc đã kiểm tra

Các đường dẫn dưới đây được mở kiểm tra ngày 13/12/2026. Chọn phần nhỏ phục vụ buổi hiện tại; không yêu cầu hoàn thành toàn bộ tài liệu trong sprint.

| Nguồn | Dùng cho |
|---|---|
| [HackerRank Candidate Support · During the test](https://candidatesupport.hackerrank.com/articles/2859650598-frequently-asked-questions-during-the-test) | Ngôn ngữ do bên tuyển dụng bật theo câu, phân biệt chạy thử và nộp |
| [Python Tutorial · Data Structures](https://docs.python.org/3/tutorial/datastructures.html) | List, dict, set và thao tác cơ bản |
| [Python `collections`](https://docs.python.org/3/library/collections.html) | `deque`, `Counter`, `defaultdict` |
| [PostgreSQL Tutorial · Aggregate Functions](https://www.postgresql.org/docs/current/tutorial-agg.html) | `GROUP BY`, `WHERE`, `HAVING` trên bảng nhỏ |
| [C++ Core Guidelines · Resource management](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rr-raii) | RAII, vòng đời tài nguyên và quy tắc dùng C++ |
| [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) | Process/thread, CPU scheduling, paging, locks; đọc chương liên quan |
| [MIT OCW 6.041SC · Unit I](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/) | Mô hình xác suất, phép đếm và bài tập tự kiểm; tài liệu/video công khai |

Nguồn chính thức chỉ xác nhận kiến thức và cách dùng nền tảng; không xác nhận đề NVIDIA cụ thể. Liên kết trong thẻ có thể trỏ tới mục hẹp hơn của cùng tài liệu.

## Nếu tiếp tục bộ mô phỏng cũ

Phần này là quy trình đề xuất, **chưa phải kết quả kiểm định đã thực hiện**. Nguyên tắc tách dữ liệu phát triển khỏi dữ liệu đánh giá được trình bày trong [tài liệu đánh giá của scikit-learn](https://scikit-learn.org/stable/modules/cross_validation.html); việc áp dụng ở đây là lựa chọn phương pháp cho một chương trình chọn quy tắc, không biến chương trình đó thành mô hình đo người học.

- Khôi phục đúng source và ghi commit, hash curriculum/learner/generator, seed, compiler/runtime. Chạy lại `calibrate2` với stdout, stderr và exit code trước khi sửa; phân biệt lỗi runtime/compile với tiêu chí chấm không đạt.
- Những đề đã được mở để sửa hệ thống thuộc tập phát triển. Đổi seed nhưng giữ nguyên dạng/cue có thể vẫn quá gần; tập mới cần thay cách diễn đạt, điều kiện áp dụng và ca có từ khóa giống nhưng lời giải khác.
- Cố định phiên bản trước khi mở tập kiểm định mới. Learner chỉ được thấy đề và ví dụ công khai; grader giữ expected output và hidden tests riêng. Mọi thay đổi sau khi xem lỗi mở một vòng phát triển mới.
- Đánh giá cả trường hợp hệ thống phải từ chối do ngoài phạm vi. Báo theo nhóm trường hợp và số mẫu, cùng lỗi quan sát được; không đặt phần trăm "đáng tin" tùy ý từ vài đề.
- Test snippet chứng minh ví dụ chạy đúng. Test app chứng minh luồng/lưu dữ liệu. Điểm chương trình chứng minh hành vi của chương trình trên tập đó. Năng lực của Hoàng cần đo từ bài tự làm mới có thời gian và bằng chứng; bốn loại kết quả này được báo riêng.

## Bảo toàn dữ liệu và kiểm tra phát hành

Roadmap là một lớp đọc dữ liệu hiện có. Không đổi hoặc tái sử dụng task ID, không tạo khóa tiến độ thay thế và không gắn xem bài học với `done`. Các ngày có lượt v1/v2 đã bắt đầu tiếp tục dùng lịch và mốc giờ gốc. Chuyển NAB/NVIDIA, nhập/xuất và đồng bộ vẫn dùng dữ liệu v2. Bài kiểm UI phải chạy trên hồ sơ trình duyệt tách biệt, không ghi trạng thái thử vào tài khoản của người học.

**Kết quả kiểm tra bản thay đổi:**

| Kiểm tra | Kết quả |
|---|---|
| Baseline trước sửa | 78/78 test trên Node 24.24.0 |
| Regression sau sửa | 100/100 trên Node 22.24.0 và 100/100 trên Node 24.24.0; không có test bị bỏ qua |
| Ví dụ hiển thị trong bài học | 4 chương trình C++17, 4 Python và 1 truy vấn SQL chạy đúng kết quả mẫu. SQL dùng phần chung `VALUES/COUNT/GROUP BY` kiểm bằng SQLite; không tuyên bố đã chạy PostgreSQL |
| Lịch và tiến độ | Kiểm tổng 34+4 giờ, phần giờ còn lại, ngày nghỉ/ôn nhẹ, ngày cũ v1/v2, phiên tùy chọn đang làm, lượt có trợ giúp và mốc giờ nhập sai |
| UI Chromium | Qua ở 1280×900, 1025×769 và 375×812: chọn ngày, xem bài học, tự trả lời rồi mở đối chiếu, Esc, khóa phím tắt nền, khóa bài học khi còn phiên, tải lại giữ phiên và chỉ đọc không ghi tiến độ |
| Bố cục | Không tràn ngang; task đầu vẫn trong màn hình đầu ở cả ba kích thước; kiểm ảnh desktop và mobile |
| Chuẩn bị commit | `git diff --check` sạch; không thêm dependency chạy ứng dụng |

`node --test` chạy bộ hồi quy và kiểm ví dụ (cần `g++`/`python3` để thực thi đủ ví dụ). Kiểm UI riêng bằng `node tools/check-roadmap-ui.mjs` khi môi trường có Playwright và Chromium; script tự mở server cục bộ, dùng browser context mới và không truy cập dữ liệu thật. Có thể chỉ định binary bằng `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. CI được cập nhật để tiếp tục kiểm Node 22 và 24.

Các kết quả trên xác nhận phần mềm và ví dụ học, không đánh giá năng lực OA. Mã commit và trạng thái cập nhật `main` được xác nhận riêng từ GitHub khi phát hành; trace `calibrate2` chỉ dùng để xem lịch sử hiệu chỉnh. Bộ đo hiện hành có lệnh tái chạy riêng.
