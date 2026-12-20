# PayAI · Tự kiểm 80/20 cho junior Java backend

**Đã tích hợp A–G.** Mở mục 9 trong bài học tương ứng để chạy ví dụ. Lịch vẫn có 72 bài, 270 giờ và sáu mốc. [Lịch hiện hành](../reports/payai-roadmap.md) · [Đối chiếu mã gốc](minipay-payai.md).

## Bảy phần tự kiểm

Đã chọn phần nhỏ của 10 mã thành 7 bài tập ngắn. Dành tối đa **120 phút trong các phiên tự kiểm hiện có**. Dùng chính dữ liệu và ca kiểm thử đang làm. Không thêm công nghệ, buổi học, điều kiện nhận XP hay kho mã thứ hai. Các phút sau là ước lượng. Nếu test chính còn đỏ, ưu tiên sửa test đó và lùi phần bổ sung. Nếu đã có bằng chứng tương đương, dùng lại và bỏ bước lặp.

| Tuần · bài hiện có | Phút | Nội dung tự kiểm | Dùng lại gì và kiểm tra thế nào |
|---|---:|---|---|
| 1 · [C1.2](../reports/payai-roadmap.md#pay-w01-2) | 10 | A · Giá trị và định danh Java | Tạo hai request có cùng dữ liệu. Dùng bài kiểm DTO hiện có để giải thích kết quả so bằng equals, tham chiếu và tra khóa theo giá trị. Không tự viết HashMap. |
| 1 · [C2.2](../reports/payai-roadmap.md#pay-w02-2) | 15 | B · Spring tạo và nối các bean thế nào | Lần từ constructor của service đến repository. Thử context thiếu một dependency rồi khôi phục. Chỉ ra nguyên nhân đầu tiên trong log. |
| 2 · [C4.2](../reports/payai-roadmap.md#pay-w04-2) | 25 | C · Mức cô lập và cập nhật có điều kiện | Dùng lại ví 100, hai giao dịch cùng muốn rút 80. Với hai kết nối thử nghiệm, so sánh đọc rồi ghi giá trị cố định với cập nhật có điều kiện. Chỉ một lần trừ được chấp nhận. Vẫn kiểm đủ hai bút toán. |
| 2 · [C4.4](../reports/payai-roadmap.md#pay-w04-4) | 15 | D · Collections và Stream cơ bản | Dùng ba dòng bút toán của bộ đối soát, nhóm theo ví trong Java và so với kết quả SQL đang có. Phân biệt lúc cần danh sách và lúc cần ánh xạ. |
| 3 · [C6.2](../reports/payai-roadmap.md#pay-w06-2) | 20 | E · Worker quá tải | Dùng lại lượt dừng worker. Giới hạn hàng đợi, thử quá dung lượng, chứng minh không báo hoàn tất cho sự kiện bị từ chối. Không benchmark virtual threads. |
| 8 · [C14.1](../reports/payai-roadmap.md#pay-w14-1) | 15 | F · Đọc tín hiệu bộ nhớ JVM | Dùng cùng bản ghi JFR để đối chiếu cấp phát và bộ nhớ sau GC. Giải thích tại sao chỉ một đỉnh heap chưa đủ kết luận rò rỉ. |
| 9 · [C15.2](../reports/payai-roadmap.md#pay-w15-2) | 20 | G · Phát hiện N+1 trên JDBC | Dùng chính test phân trang. Đếm truy vấn khi tăng từ 2 lên 20 cảnh báo. Giữ số truy vấn độc lập với số bản ghi và kiểm lại thứ tự ID. Không đưa Hibernate vào stack chỉ để làm bài này. |

**Cách chọn.** Ưu tiên lỗi làm sai dữ liệu, làm dừng dịch vụ hoặc thường gặp khi sửa một API nhỏ. Chỉ chọn nếu có thể quan sát bằng test hay log trên stack đang chạy. Mục cần dự án ngoài, hạ tầng mới hoặc kỹ thuật chuyên biệt để sau. 80/20 là cách ưu tiên, không phải tỷ lệ tuyển dụng đã đo.

**Căn cứ.** Dùng [khung vai trò backend của GitLab](https://handbook.gitlab.com/job-description-library/engineering/development/backend/) làm tham chiếu về phạm vi công việc. Các thí nghiệm dựa vào [cách Spring tiêm phụ thuộc](https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html), [cách PostgreSQL đánh giá lại điều kiện cập nhật](https://www.postgresql.org/docs/current/transaction-iso.html) và [hàng đợi của ThreadPoolExecutor](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html). Đây là đánh giá cho dự án cá nhân này.

## Kiểm kê từng mã

Mỗi dòng thuộc đúng một quyết định. A–G chỉ lấy phần đã mô tả ở trên. “Gộp” nghĩa là dùng bài liên quan nếu cần, không cấp thêm buổi. “Theo vị trí” chỉ dùng khi công việc ứng tuyển cần. “Sau” ưu tiên thấp hơn trong 10 tuần.

| Mã lưu trữ | Nội dung | Quyết định | Vì sao |
|---|---|---|---|
| `w01-oop` | OOP, overload, override, interface và lớp trừu tượng | Gộp B | Dùng interface repository để giải thích đa hình, không tách lab OOP. |
| `w01-equals-pass-by-value` | equals và truyền tham trị | A | Phân biệt hai object khác nhau mang cùng dữ liệu, bỏ bài swap. |
| `w01-string-pool` | String pool và phép đo nối chuỗi | Sau | Benchmark nối chuỗi không giải quyết lỗi của API hiện tại. |
| `w01-equals-hashcode` | Hợp đồng equals/hashCode trên Money | A | Khóa theo giá trị phải tra lại được sau khi tái tạo DTO. |
| `w01-integer-cache` | Autoboxing và Integer cache | Gộp A | Lỗi so sánh đã có ví dụ bằng DTO, không học thuộc dải cache. |
| `w01-readme-qa` | Bộ 10 câu trả lời Java bằng tiếng Anh | Gộp | Dùng phần giải thích bằng tiếng Anh cuối mỗi chương. |
| `w01-effective-java-ch3` | Effective Java chương 3 | Sau | Chỉ tra quy tắc về equals khi test A không đạt. |
| `w01-notes` | Note Java Core và Effective Java bằng tiếng Anh | Gộp | Lưu câu trả lời ngay trong PR. |
| `w02-collections` | Collections, độ phức tạp và locality | D | Dùng đúng cấu trúc khi đối soát nhiều ví. |
| `w02-generics` | Generics, PECS và type erasure | Gộp D | Đọc generic của Map ngay trên kiểu dữ liệu thật, hoãn type erasure. |
| `w02-hashmap-internals` | Bucket, va chạm và resize trong HashMap | Sau | Chưa cần mô phỏng bucket để sử dụng Map đúng. |
| `w02-treeify` | Treeify trong mã nguồn JDK | Sau | Chi tiết nội bộ JDK ít giúp sửa sai nghiệp vụ. |
| `w02-myhashmap` | Tự viết MyHashMap và kiểm thử | Sau | Tự cài bảng băm vượt phạm vi API. |
| `w02-map-comparison` | Lab lựa chọn Map | Gộp D | Chỉ so sánh yêu cầu về thứ tự trong cùng bộ dữ liệu. |
| `w02-optional-comparator` | Optional và chuỗi Comparator | Gộp | Dùng lại thứ tự phụ trong C15.2, không thêm lab Optional. |
| `w02-hashmap-note` | Sơ đồ HashMap | Gộp | Trùng ghi chú HashMap ở nhóm 4. |
| `w03-lambda` | Lambda và functional interface | Gộp D | Đọc lambda của phép nhóm. |
| `w03-stream-api` | Phép toán và tính lazy của Stream | Gộp D | Đã gộp vào lab Stream. |
| `w03-stream-advanced` | flatMap và gộp khóa trùng | Sau | Không cần parallel stream cho fixture nhỏ. |
| `w03-transaction-lab` | Lab Transaction dùng Stream | Gộp D | Cùng đầu ra tổng tiền theo ví. |
| `w03-jvm-memory` | Vẽ phân vùng bộ nhớ JVM | Gộp F | Chỉ đọc heap của tiến trình đang đo. |
| `w03-gc` | Chu trình GC và G1 | Gộp F | Dùng dữ liệu sau GC thay cho học thuộc thuật toán. |
| `w03-oom-container` | Thử OOM, heap dump và giới hạn container | Sau | Không cần gây cạn bộ nhớ để học đọc JFR. |
| `w03-classloader-jmm` | Class loader, JIT và JMM | Sau | JMM và classloader cần lab riêng. |
| `w03-jvm-qa` | Bộ câu hỏi phỏng vấn JVM | Gộp F | Đổi câu hỏi thuộc lòng thành giải thích đồ thị. |
| `w04-hashmap-note` | Hash spreading, resize và treeify | Sau | Ghi chú resize chưa tạo kiểm chứng mới. |
| `w04-lambda` | Capture và this trong lambda | Gộp D | Không tách bài capture khỏi lab. |
| `w04-stream-lab` | Lab Stream có kiểm thử | D | Một phép nhóm có kết quả SQL làm chuẩn. |
| `w04-stream-advanced` | Collector nâng cao và giới hạn parallel stream | Sau | Collector nâng cao chưa cần cho bộ dữ liệu này. |
| `w04-jmh-parallel` | JMH so sánh stream tuần tự và song song | Sau | Đã có đo tải và phân tích JFR ở C13–14. |
| `w04-jvm-note` | JVM, escape analysis và xác minh GC trong container | F | Tín hiệu JVM giúp phân biệt áp lực cấp phát với giữ bộ nhớ. |
| `w04-oom-lab` | Phân tích OOM và happens-before | Sau | Phân tích heap dump là bước sau khi đã thấy dấu hiệu. |
| `w05-fix-jmh` | Đối chiếu các cơ chế đồng bộ bộ đếm | Sau | So sánh bốn bộ đếm không bảo vệ được số dư giữa nhiều tiến trình. |
| `w05-chm-note` | Đọc ConcurrentHashMap.putVal | Sau | Đọc nội bộ JDK ít lợi hơn đo hàng đợi. |
| `w05-pool-virtual` | Thread pool, virtual threads và JEP 491 | E | Chỉ lấy giới hạn hàng và từ chối công việc. |
| `w05-completablefuture` | CompletableFuture với ba dịch vụ giả | Sau | Hiện không có ba dịch vụ cần gọi song song. |
| `w05-scoped-structured` | ScopedValue và structured concurrency | Sau | Không đổi JDK hoặc thêm API thử nghiệm. |
| `w05-cheatsheet` | Tờ ôn concurrency tiếng Anh | Gộp E | Giải thích hành vi khi hàng đợi đầy ngay trong báo cáo. |
| `w05-month1-check` | Quiz tháng đầu không nhìn ghi chú | Gộp | Đã có sáu mốc phản biện. |
| `w06-beans` | Vòng đời bean, DI và điều kiện cấu hình | B | Việc đọc lỗi cấu hình Spring nằm ngay trong luồng chạy ứng dụng. |
| `w06-autoconfig-mvc` | Auto-configuration và condition report | Gộp B | Chỉ xem điều kiện cấu hình khi bean bị thiếu. |
| `w06-di-from-scratch` | Tự viết DI container | Sau | Viết container riêng không cần cho việc chẩn đoán. |
| `w07-pg-mvcc-isolation` | MVCC, isolation, VACUUM và bất thường đọc | C | Hiểu dữ liệu quan sát được ở hai kết nối, hoãn phần VACUUM sâu. |
| `w07-jpa-basics` | JPA, lazy loading và persistence context | Theo vị trí | Nếu JD yêu cầu JPA, thêm lab riêng sau khi hoàn thành JDBC. |
| `w07-n-plus-1-statement` | Đếm và sửa N+1 trong Hibernate | G | Áp dụng đếm truy vấn kể cả khi chưa dùng ORM. |
| `w08-m2-rate-limit` | Bucket4j, 429 và Retry-After | Theo vị trí | Cần chính sách hạn mức và yêu cầu lưu lượng cụ thể trước khi chọn thư viện. |
| `w08-oauth2-keycloak` | Keycloak, OIDC, PKCE và client credentials | Theo vị trí | C3 đã có resource server, chưa cần triển khai máy chủ định danh. |
| `w09-m3-conditional-update` | Conditional UPDATE trừ số dư | C | Kiểm số dòng cập nhật để giải thích ghi đồng thời. |
| `w10-m4-provider-client` | Mock provider và HTTP Service Client | Theo vị trí | Chưa có nhà cung cấp thanh toán bên ngoài. |
| `w10-m4-saga` | Saga nạp, rút và bút toán bù | Theo vị trí | Chưa có giao dịch liên dịch vụ cần bù. |
| `w10-m4-webhook` | Webhook HMAC, chống phát lại và sai thứ tự | Theo vị trí | Chưa có luồng nhận callback trong hợp đồng PayAI. |
| `w09-m3-skew-chaos` | Write skew và chaos test cơ sở dữ liệu | Sau | Bắt đầu với lỗi ghi đè trước khi mở rộng sang write skew. |
| `w10-m4-risk-tdd` | TDD hạn mức KYC và biên ngày UTC+7 | Theo vị trí | Hạn mức KYC là nghiệp vụ mới. |
| `w10-pit` | PIT so với JaCoCo cho phần sổ cái | Sau | Có test đối chứng và kiểm tra bất biến trước khi đo mutation. |
| `w11-m5-sqs-local` | SQS cục bộ bằng ElasticMQ | Theo vị trí | Outbox hiện chạy PostgreSQL, chưa cần SQS. |
| `w11-modulith-events` | Spring Modulith event registry | Sau | Không thay cơ chế phát sự kiện đang dùng. |
| `w12-aws-account` | IAM, ngân sách và mạng AWS | Theo vị trí | Chỉ mở hạ tầng khi vị trí yêu cầu AWS và có ngân sách. |
| `w12-terraform-base` | Terraform, state và vòng đời tài nguyên | Theo vị trí | Terraform phụ thuộc mục tiêu triển khai đã chọn. |
| `w12-terraform-ecs-rds` | RDS và ECS Fargate | Gộp | Nếu dùng AWS thì học cùng Terraform, không tính hai lab. |
| `w12-oidc-deploy` | GitHub Actions OIDC và triển khai AWS | Theo vị trí | Cần có đích triển khai và giới hạn chi phí. |
| `w12-aws-demo-destroy` | Đo chi phí, CloudWatch và hủy tài nguyên | Gộp | Hủy tài nguyên thuộc cùng buổi triển khai nếu có. |
| `w12-lambda` | Lambda consumer và cold start | Sau | Đổi runtime của consumer không giải quyết yêu cầu hiện tại. |
| `w12-aws-student` | Student Rewards, Skill Builder và bài viết | Sau | Ưu đãi sinh viên không phải năng lực vận hành. |
| `w13-ai-usage` | Nhật ký sử dụng AI và các gợi ý đã loại | Gộp | Ghi phần tự làm vào minh chứng C17.3. |
| `w13-banking-101` | Clearing, settlement và nghiệp vụ ngân hàng | Theo vị trí | Chuyên nghiệp vụ ngân hàng, cần nếu JD thiên thanh toán. |
| `w13-ai-recon-explainer` | LLM giải thích sai lệch đối soát | Sau | Đối soát định lượng đã có ở C4.4. |
| `w13-maker-checker` | Maker-checker cho hoàn tiền và điều chỉnh | Theo vị trí | Cần luồng phê duyệt hoàn tiền mới. |
| `w13-iso20022` | Ánh xạ pacs.008 | Theo vị trí | Cần đối tác tích hợp chuẩn thông điệp này. |
| `w16-star-bank` | Năm câu chuyện STAR theo giá trị NAB | Gộp | Dùng lại câu chuyện xử lý sự cố C16.4 trong mock C17. |
| `w16-m8-jmh-vt` | JMH cho Money và virtual threads | Sau | Chưa có bằng chứng cần thay mô hình luồng. |
| `w16-m8-quality-gates` | Ngưỡng PIT và coverage nâng cao | Sau | Tránh đặt ngưỡng coverage tùy ý trước khi có baseline. |
| `w16-alumni-nab` | Kết nối alumni FPT tại NAB | Sau | Việc tìm người hướng dẫn tách khỏi giờ kỹ thuật. |
| `w16-profile` | Hồ sơ LinkedIn và GitHub đồng bộ CV | Gộp | Tái sử dụng README và CV của C17. |
| `w16-ielts-diag` | IELTS chẩn đoán bốn kỹ năng | Theo vị trí | Chỉ thi thử khi vị trí đòi chứng chỉ. |
| `b-debt` | Rà lưu trữ và giải thích các mục đã bỏ | Gộp | Dùng bảng đối chiếu hiện có. |
| `b-quiz-40` | Quiz tổng 40 câu | Gộp | Đã có câu hỏi và phản biện trong game. |
| `b-patch-weak` | Làm lại lab yếu nhất không nhìn ghi chú | Gộp | Làm lại bài sai trong phiên ôn. |
| `b-fpt-starcamp` | Xác minh lịch OJT và StarCamp | Sau | Theo dõi hạn OJT ngoài lịch kỹ thuật. |
| `b-plan-phase2` | Kế hoạch giai đoạn hai theo syllabus | Sau | Thuộc giai đoạn tiếp theo. |
| `b-java-lts` | Đối chiếu Java LTS và Spring Boot các phiên bản | Theo vị trí | Đối chiếu phiên bản theo hệ thống tuyển dụng, giữ Java 21 trong dự án. |
