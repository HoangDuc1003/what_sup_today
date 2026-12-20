# PayAI · Đối chiếu các phiên bản

[Trở về lịch 10 tuần](../reports/payai-roadmap.md) · [Nội dung PayAI cũ](../index.html) · [Dữ liệu PayAI](../payai/course.js)

Commit [091181c](https://github.com/HoangDuc1003/what_sup_today/commit/091181cba00a9a2cd54f23bcced31435909bbb86) hợp nhất bản đồ kỹ năng, lịch và lịch sử học của phiên bản cũ. Sau đó [5ebac73](https://github.com/HoangDuc1003/what_sup_today/commit/5ebac73) đưa PayAI lên trang chính với 72 bài riêng. PayAI kế thừa bài toán chuyển tiền, bổ sung Python, ML, ONNX và vận hành. Bản web dùng chung kho tiến độ nhưng không chuyển dấu hoàn thành giữa các mã khác nhau. Tab mới lưu riêng. Giữ nguyên bản sao lưu cũ.

## Cách dùng kết quả

- 15 nhóm trong `FLEX_WEEKS` gồm 1–13, 16 và B. Trong 142 mã backend, 99 thuộc hàng đợi trước khi xét tiến độ và lựa chọn cá nhân, 27 đã gộp và 16 lưu trữ. Theo đích gộp đến cuối, chỉ ôn một lần. Không đưa các dòng này vào lịch bắt buộc.
- 24 mã được liên kết ôn trong web. Đó là liên kết tham khảo. Ngoài ra có một mã chuẩn bị tuần 0 và năm mã NVIDIA ngoài 15 nhóm.
- Bảng dưới giữ nguyên đối chiếu **trước khi bổ sung tự kiểm**. [Bản cập nhật 80/20](payai-80-20.md) sử dụng một phần 10 trong 80 mã cũ, gộp vào 7 buổi có sẵn và giữ nguyên lịch sử học.
- Đối chiếu theo thao tác và yêu cầu kiểm chứng. **62 mã có phần chung, 80 mã chưa có bài tương ứng**. Riêng 99 mã trong hàng đợi có 53 mục giao nhau và 46 mục chưa thấy bài tương ứng. Chỉ dẫn tới bài cụ thể khi có thao tác chung. Không coi trùng chủ đề là đã đạt toàn bộ chuẩn cũ. Dấu — là thiếu một bài tương ứng rõ ràng. Tra mã ở `index.html` để xem chi tiết và tiêu chí gốc.
- 44 bài tiếng Anh và 9 mock có nội dung riêng. Dùng phần chung làm ví dụ khi ôn, không cộng thêm buổi vào 54 phiên tiếng Anh PayAI. Các bài LeetCode và Codility được đối chiếu riêng ở cuối trang.

## Phần còn thiếu theo mục tiêu

| Nếu cần ôn thêm | Chọn phần chưa có |
|---|---|
| Java lõi | OOP, Collections, Stream, JVM và các lab đồng thời |
| Spring và dữ liệu | DI, JPA, MVCC, N+1, trigger, phân quyền DB và test 10.000 lệnh |
| Thanh toán và bảo mật | Saga, webhook, hạn mức, audit, rate limit và maker-checker |
| Hạ tầng | ElasticMQ/SQS, DLQ, AWS, Terraform, OIDC và quan sát qua Grafana |
| Hồ sơ NAB | STAR, phỏng vấn F3, Codility, IELTS và điều kiện OJT |

Các phiên bản công cụ cũ là bối cảnh lịch sử. Giữ stack của PayAI trong bài chính. Không cần tạo sản phẩm thứ hai.

## Nhóm 1 · Java Core I: OOP, equals/hashCode, String

**Mục tiêu gốc** · Giải thích được hashCode contract bằng lời

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w01-oop` | Trong hàng đợi | — | OOP, overload, override, interface và lớp trừu tượng |
| `w01-equals-pass-by-value` | Trong hàng đợi | — | equals và truyền tham trị |
| `w01-string-pool` | Trong hàng đợi | — | String pool và phép đo nối chuỗi |
| `w01-equals-hashcode` | Trong hàng đợi | — | Hợp đồng equals/hashCode trên Money |
| `w01-immutable-record` | Trong hàng đợi · ôn web | [C1.2 · 29/12](../reports/payai-roadmap.md#pay-w01-2) | Record DTO có trong PayAI. So sánh class Money bất biến với record |
| `w01-integer-cache` | Trong hàng đợi | — | Autoboxing và Integer cache |
| `w01-readme-qa` | Trong hàng đợi | — | Bộ 10 câu trả lời Java bằng tiếng Anh |
| `w01-multimodule-junit` | Trong hàng đợi | [C1.1 · 28/12](../reports/payai-roadmap.md#pay-w01-1) | Maven có sẵn. Bổ sung lab JUnit nhiều module |
| `w01-effective-java-ch3` | Trong hàng đợi | — | Effective Java chương 3 |
| `w01-notes` | Trong hàng đợi | — | Note Java Core và Effective Java bằng tiếng Anh |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 1 · Anh 1 | Speaking: giải thích equals/hashCode bằng tiếng Anh, ghi âm 3 phút | — |
| 1 · Anh 2 | Mock với AI: 8 câu OOP, String, equals | — |
| 1 · Anh 3 | Trình bày kiến trúc NitroCine 3 phút | — |
| 1 · Mock | Mock interview tiếng Anh 45 phút: Java Core tuần 1 (cho ChatGPT đóng vai interviewer NAB) | — |

## Nhóm 2 · Java Core II: Collections, Generics, Exception, Optional

**Mục tiêu gốc** · Vẽ được sơ đồ HashMap khi có collision

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w02-collections` | Trong hàng đợi | — | Collections, độ phức tạp và locality |
| `w02-generics` | Trong hàng đợi | — | Generics, PECS và type erasure |
| `w02-hashmap-internals` | Trong hàng đợi | — | Bucket, va chạm và resize trong HashMap |
| `w02-treeify` | Gộp → w04-hashmap-note | — | Treeify trong mã nguồn JDK |
| `w02-myhashmap` | Trong hàng đợi | — | Tự viết MyHashMap và kiểm thử |
| `w02-map-comparison` | Trong hàng đợi | — | Lab lựa chọn Map |
| `w02-exceptions` | Gộp → w04-errors-money | [C4.3 · 08/01](../reports/payai-roadmap.md#pay-w04-3), [C10.3 · 29/01](../reports/payai-roadmap.md#pay-w10-3) | Có rollback và đóng tài nguyên. Bổ sung custom exception |
| `w02-optional-comparator` | Gộp → w04-errors-money | — | Optional và chuỗi Comparator |
| `w02-hashmap-note` | Gộp → w04-hashmap-note | — | Sơ đồ HashMap |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 2 · Anh 1 | Speaking: giải thích HashMap internals | — |
| 2 · Anh 2 | Mock với AI: Collections và Generics | — |
| 2 · Anh 3 | Trình bày: khi nào dùng ArrayList, khi nào LinkedList | — |
| 2 · Mock | Mock OA 90 phút: 2 Medium + 1 Easy chưa làm trên LeetCode, bấm giờ như Codility | — |

## Nhóm 3 · Java Core III: Stream API, JVM

**Mục tiêu gốc** · Trả lời được câu “GC hoạt động thế nào”

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w03-lambda` | Gộp → w04-lambda | — | Lambda và functional interface |
| `w03-stream-api` | Gộp → w04-stream-lab | — | Phép toán và tính lazy của Stream |
| `w03-stream-advanced` | Gộp → w04-stream-advanced | — | flatMap và gộp khóa trùng |
| `w03-transaction-lab` | Gộp → w04-stream-lab | — | Lab Transaction dùng Stream |
| `w03-jvm-memory` | Gộp → w04-jvm-note | — | Vẽ phân vùng bộ nhớ JVM |
| `w03-gc` | Gộp → w04-jvm-note | — | Chu trình GC và G1 |
| `w03-oom-container` | Gộp → w04-oom-lab | — | Thử OOM, heap dump và giới hạn container |
| `w03-classloader-jmm` | Gộp → w04-oom-lab | — | Class loader, JIT và JMM |
| `w03-jvm-qa` | Gộp → w05-month1-check | — | Bộ câu hỏi phỏng vấn JVM |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 3 · Anh 1 | Speaking: giải thích lazy evaluation của Stream | — |
| 3 · Anh 2 | Mock với AI: JVM memory và GC | — |
| 3 · Anh 3 | Trình bày: heap vs stack | — |
| 3 · Mock | Mock interview tiếng Anh 45 phút: Collections + JVM | — |

## Nhóm 4 · Java Core III → 3 sản phẩm (bù nợ Tuần 2–3)

**Mục tiêu gốc** · Có repo java-core-labs/streams có test, note HashMap và note JVM kèm 3 lệnh docker chứng minh GC nào được chọn

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w04-hashmap-note` | Trong hàng đợi | — | Hash spreading, resize và treeify |
| `w04-lambda` | Gộp → w04-stream-lab | — | Capture và this trong lambda |
| `w04-stream-lab` | Trong hàng đợi | — | Lab Stream có kiểm thử |
| `w04-stream-advanced` | Trong hàng đợi | — | Collector nâng cao và giới hạn parallel stream |
| `w04-errors-money` | Trong hàng đợi · ôn web | [C1.2 · 29/12](../reports/payai-roadmap.md#pay-w01-2), [C4.3 · 08/01](../reports/payai-roadmap.md#pay-w04-3) | Kiểm tiền, tràn và rollback đã có. Bổ sung Optional và suppressed exception |
| `w04-jmh-parallel` | Lưu trữ | — | JMH so sánh stream tuần tự và song song |
| `w04-jvm-note` | Trong hàng đợi | — | JVM, escape analysis và xác minh GC trong container |
| `w04-oom-lab` | Trong hàng đợi | — | Phân tích OOM và happens-before |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 4 · Anh 1 | Shadowing 15 phút + giải thích bằng tiếng Anh vì sao capacity HashMap là luỹ thừa của 2 (ghi âm 2 phút) | — |
| 4 · Anh 2 | Mock F3 30 phút: Java core (HashMap, equals/hashCode, Stream lazy) | — |
| 4 · Anh 3 | Vòng tiếng Anh NAB: tự giới thiệu 2 phút + “Where do you see yourself in 2 years?” + “What do you do at weekends?” (ghi âm, sửa 5 lỗi) | — |

## Nhóm 5 · Concurrency: 3 lab (race · deadlock + virtual threads · CompletableFuture)

**Mục tiêu gốc** · Tái hiện và sửa race + deadlock chuyển tiền có số liệu; giải thích virtual threads sau JEP 491

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w05-race-lab` | Trong hàng đợi | [C5.3 · 12/01](../reports/payai-roadmap.md#pay-w05-3) | Có tranh chấp trên ví. Bổ sung race trên counter và javap |
| `w05-fix-jmh` | Gộp → w05-race-lab | — | Đối chiếu các cơ chế đồng bộ bộ đếm |
| `w05-chm-note` | Trong hàng đợi | — | Đọc ConcurrentHashMap.putVal |
| `w05-deadlock-lab` | Trong hàng đợi · ôn web | [C4.2 · 08/01](../reports/payai-roadmap.md#pay-w04-2), [C5.3 · 12/01](../reports/payai-roadmap.md#pay-w05-3) | Có khóa theo thứ tự và luồng ngược. Bổ sung tái hiện deadlock và thread dump |
| `w05-pool-virtual` | Trong hàng đợi | — | Thread pool, virtual threads và JEP 491 |
| `w05-completablefuture` | Gộp → w05-pool-virtual | — | CompletableFuture với ba dịch vụ giả |
| `w05-scoped-structured` | Lưu trữ | — | ScopedValue và structured concurrency |
| `w05-cheatsheet` | Lưu trữ | — | Tờ ôn concurrency tiếng Anh |
| `w05-month1-check` | Lưu trữ | — | Quiz tháng đầu không nhìn ghi chú |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 5 · Anh 1 | Speaking: race condition & deadlock bằng ví dụ chuyển tiền (ghi âm 2 phút) | [C5.3 · 12/01](../reports/payai-roadmap.md#pay-w05-3) |
| 5 · Anh 2 | Mock F3 30 phút: concurrency + virtual threads | — |
| 5 · Anh 3 | Pitch “Tell me about yourself” bản 60 giây + 1 câu STAR (giá trị Proactive learner) | — |
| 5 · Mock | Mock interview F3 45 phút: Java core + JVM + concurrency; chấm 1–5 theo 4 tiêu chí, viết lại 3 câu yếu nhất | [C5.3 · 12/01](../reports/payai-roadmap.md#pay-w05-3) |

## Nhóm 6 · Spring Boot 4 nền tảng + MiniPay M0

**Mục tiêu gốc** · M0: CI xanh, ADR-001 (modular monolith), README chạy được bằng docker compose up

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w06-m0-init` | Trong hàng đợi · ôn web | [C1.1 · 28/12](../reports/payai-roadmap.md#pay-w01-1) | Khởi tạo dùng Java 21 và Maven. Cũ dùng Java 25, Gradle, Boot 4 và cấu trúc module |
| `w06-beans` | Trong hàng đợi | — | Vòng đời bean, DI và điều kiện cấu hình |
| `w06-autoconfig-mvc` | Gộp → w06-beans | — | Auto-configuration và condition report |
| `w06-m0-db` | Trong hàng đợi · ôn web | [C2.1 · 31/12](../reports/payai-roadmap.md#pay-w02-1), [C16.1 · 25/02](../reports/payai-roadmap.md#pay-w16-1) | Compose và Flyway có sẵn. Bổ sung PostgreSQL 18, validate và chạy lại migration |
| `w06-m0-accounts-api` | Trong hàng đợi | [C1.2 · 29/12](../reports/payai-roadmap.md#pay-w01-2), [C1.3 · 29/12](../reports/payai-roadmap.md#pay-w01-3) | Có DTO, validation và ProblemDetail cho transfers. Thiếu API accounts |
| `w06-m0-tests` | Trong hàng đợi · ôn web | [C1.3 · 29/12](../reports/payai-roadmap.md#pay-w01-3), [C2.4 · 03/01](../reports/payai-roadmap.md#pay-w02-4) | Có MockMvc và PostgreSQL thật. Thiếu cấu hình riêng Boot 4 và JUnit 6 |
| `w06-m0-ci` | Trong hàng đợi | [C1.4 · 30/12](../reports/payai-roadmap.md#pay-w01-4), [C2.4 · 03/01](../reports/payai-roadmap.md#pay-w02-4) | CI và test tích hợp đã có. Bổ sung kiểm ranh giới module và cổng CVE |
| `w06-aop-m0-readme` | Trong hàng đợi | [C2.3 · 02/01](../reports/payai-roadmap.md#pay-w02-3), [C4.3 · 08/01](../reports/payai-roadmap.md#pay-w04-3), [C17.1 · 01/03](../reports/payai-roadmap.md#pay-w17-1) | Có trace và proxy. Bổ sung breakpoint DispatcherServlet và ADR-001 |
| `w06-di-from-scratch` | Lưu trữ | — | Tự viết DI container |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 6 · Anh 1 | Speaking: IoC/DI là gì, vì sao cần container (ghi âm 2 phút) | — |
| 6 · Anh 2 | Mock F3 30 phút: Spring core (bean, scope, proxy, auto-config) | [C4.3 · 08/01](../reports/payai-roadmap.md#pay-w04-3) |
| 6 · Anh 3 | Trình bày 3 phút: life of a request trong Spring Boot (vẽ lên giấy) | [C2.3 · 02/01](../reports/payai-roadmap.md#pay-w02-3) |

## Nhóm 7 · PostgreSQL + JPA + ledger kép → MiniPay M1

**Mục tiêu gốc** · M1: test bất biến ledger xanh; test lost update có/không lock; đọc EXPLAIN chỉ ra index thiếu

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w07-pg-index` | Trong hàng đợi | [C14.1 · 18/02](../reports/payai-roadmap.md#pay-w14-1), [C14.2 · 19/02](../reports/payai-roadmap.md#pay-w14-2) | Có EXPLAIN và thử index. Thiếu lab B-tree nhiều triệu dòng |
| `w07-pg-mvcc-isolation` | Trong hàng đợi | — | MVCC, isolation, VACUUM và bất thường đọc |
| `w07-pg-locking` | Trong hàng đợi | [C4.2 · 08/01](../reports/payai-roadmap.md#pay-w04-2), [C5.3 · 12/01](../reports/payai-roadmap.md#pay-w05-3) | Có thứ tự khóa. Thiếu các chế độ khóa DB và pg_locks |
| `w07-m1-money` | Trong hàng đợi | [C1.2 · 29/12](../reports/payai-roadmap.md#pay-w01-2) | Có minor unit cho VND. Bổ sung Money đa tiền tệ và ISO 4217 |
| `w07-m1-ledger` | Trong hàng đợi · ôn web | [C4.1 · 07/01](../reports/payai-roadmap.md#pay-w04-1), [C4.4 · 09/01](../reports/payai-roadmap.md#pay-w04-4) | Có sổ kép và đối soát. Thiếu deferred trigger, phân quyền ghi và reversal |
| `w07-jpa-basics` | Trong hàng đợi | — | JPA, lazy loading và persistence context |
| `w07-m1-transfer` | Trong hàng đợi · ôn web | [C4.2 · 08/01](../reports/payai-roadmap.md#pay-w04-2), [C4.3 · 08/01](../reports/payai-roadmap.md#pay-w04-3) | Có khóa theo ID và rollback checked exception. Bổ sung self-invocation và version |
| `w07-m1-tests` | Trong hàng đợi | [C4.4 · 09/01](../reports/payai-roadmap.md#pay-w04-4), [C5.3 · 12/01](../reports/payai-roadmap.md#pay-w05-3) | Có kiểm bất biến. Thiếu cặp thí nghiệm lost update có và không khóa |
| `w07-n-plus-1-statement` | Trong hàng đợi | — | Đếm và sửa N+1 trong Hibernate |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 7 · Anh 1 | Speaking: B-tree index và vì sao thứ tự cột quan trọng (ghi âm 2 phút) | [C14.2 · 19/02](../reports/payai-roadmap.md#pay-w14-2) |
| 7 · Anh 2 | Mock F3 30 phút: ACID, isolation, MVCC, locking | [C4.2 · 08/01](../reports/payai-roadmap.md#pay-w04-2) |
| 7 · Anh 3 | Vòng tiếng Anh NAB: tình huống “bất đồng với đồng đội về thiết kế” theo STAR | — |
| 7 · Mock | Mock interview F3 45 phút: DB + concurrency; viết lại 3 câu yếu nhất | [C5.3 · 12/01](../reports/payai-roadmap.md#pay-w05-3) |

## Nhóm 8 · Security cho API ngân hàng → MiniPay M2

**Mục tiêu gốc** · M2: test 401 / 403 / BOLA xanh, mỗi lệnh chuyển có audit log, CI chặn CVE mức High

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w08-security-chain` | Trong hàng đợi | [C3.2 · 05/01](../reports/payai-roadmap.md#pay-w03-2) | Có Resource Server. Bổ sung TRACE chuỗi filter |
| `w08-jwt-manual` | Trong hàng đợi | [C3.2 · 05/01](../reports/payai-roadmap.md#pay-w03-2) | Có kiểm token. Thiếu lab ký và xác thực RS256 bằng Nimbus |
| `w08-m2-resource-server` | Trong hàng đợi | [C3.2 · 05/01](../reports/payai-roadmap.md#pay-w03-2), [C3.3 · 05/01](../reports/payai-roadmap.md#pay-w03-3) | Có xác thực và kiểm chủ ví. Bổ sung ánh xạ scope, role và JWKS |
| `w08-m2-bola` | Trong hàng đợi · ôn web | [C3.3 · 05/01](../reports/payai-roadmap.md#pay-w03-3) | Có chặn đọc và ghi chéo ví. So sánh thêm điều kiện chủ sở hữu SQL và service |
| `w08-m2-rate-limit` | Trong hàng đợi | — | Bucket4j, 429 và Retry-After |
| `w08-m2-audit-pii` | Trong hàng đợi | [C3.1 · 04/01](../reports/payai-roadmap.md#pay-w03-1), [C16.2 · 26/02](../reports/payai-roadmap.md#pay-w16-2) | Có rà log nhạy cảm. Thiếu audit append-only và kiểm che PII |
| `w08-supply-chain` | Gộp → w06-m0-ci | [C16.2 · 26/02](../reports/payai-roadmap.md#pay-w16-2) | Có kiểm dependency. Thiếu Dependabot và chặn CI |
| `w08-threat-model` | Trong hàng đợi | [C3.1 · 04/01](../reports/payai-roadmap.md#pay-w03-1) | Có ranh giới tin cậy. Thiếu bảng STRIDE năm mối đe dọa |
| `w08-oauth2-keycloak` | Gộp → w08-m2-resource-server | — | Keycloak, OIDC, PKCE và client credentials |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 8 · Anh 1 | Speaking: JWT validation gồm những bước nào (ghi âm 2 phút) | [C3.2 · 05/01](../reports/payai-roadmap.md#pay-w03-2) |
| 8 · Anh 2 | Mock F3 30 phút: Spring Security, OAuth2, OWASP API | [C3.3 · 05/01](../reports/payai-roadmap.md#pay-w03-3) |
| 8 · Anh 3 | Trình bày 3 phút: threat model MiniPay | [C3.1 · 04/01](../reports/payai-roadmap.md#pay-w03-1) |

## Nhóm 9 · Idempotency + Chứng minh Concurrency → MiniPay M3

**Mục tiêu gốc** · M3: Có Idempotency-Key chống ghi đôi trước khi bật Retry; 10.000 lệnh chuyển / 64 virtual threads giữ nguyên tổng tiền

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w10-m4-idempotency` | Trong hàng đợi · ôn web | [C5.1 · 11/01](../reports/payai-roadmap.md#pay-w05-1) | Có khóa và fingerprint. Thiếu quy ước 422 và 409 đang xử lý của bản cũ |
| `w10-m4-idem-concurrency` | Trong hàng đợi | [C5.3 · 12/01](../reports/payai-roadmap.md#pay-w05-3) | Có thử trùng đồng thời. Bổ sung cấu hình 50 request và ON CONFLICT |
| `w09-m3-optimistic` | Trong hàng đợi | [C5.2 · 12/01](../reports/payai-roadmap.md#pay-w05-2), [C5.4 · 13/01](../reports/payai-roadmap.md#pay-w05-4) | Có retry hữu hạn. Thiếu optimistic locking với Version và Retryable |
| `w09-m3-conditional-update` | Trong hàng đợi | — | Conditional UPDATE trừ số dư |
| `w09-m3-retry-rules` | Gộp → w09-m3-optimistic | [C5.2 · 12/01](../reports/payai-roadmap.md#pay-w05-2), [C5.4 · 13/01](../reports/payai-roadmap.md#pay-w05-4) | Có phân loại lỗi. Bổ sung exception Spring và ranh giới retry |
| `w09-m3-10k-test` | Trong hàng đợi | [C5.3 · 12/01](../reports/payai-roadmap.md#pay-w05-3) | Có 32 luồng. Thiếu 10.000 lệnh và 64 virtual threads |
| `w09-m3-benchmark-adr` | Trong hàng đợi | [C5.4 · 13/01](../reports/payai-roadmap.md#pay-w05-4), [C14.4 · 20/02](../reports/payai-roadmap.md#pay-w14-4) | Có ADR và A/B. Thiếu so sánh ba chiến lược khóa trên cùng tải |
| `w09-m3-query-tuning` | Gộp → w07-pg-index | [C14.1 · 18/02](../reports/payai-roadmap.md#pay-w14-1), [C14.2 · 19/02](../reports/payai-roadmap.md#pay-w14-2) | Có EXPLAIN. Thiếu truy vấn sao kê MiniPay |
| `w09-m3-readme` | Trong hàng đợi | [C5.4 · 13/01](../reports/payai-roadmap.md#pay-w05-4), [C17.1 · 01/03](../reports/payai-roadmap.md#pay-w17-1), [C17.2 · 02/03](../reports/payai-roadmap.md#pay-w17-2) | Có số liệu, README và demo. Bổ sung ghi âm chống chi đôi |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 9 · Anh 1 | Speaking: optimistic vs pessimistic locking (ghi âm 2 phút) | — |
| 9 · Anh 2 | Mock F3 30 phút: transaction, isolation, retry | [C5.4 · 13/01](../reports/payai-roadmap.md#pay-w05-4) |
| 9 · Anh 3 | Trình bày 3 phút: MiniPay chống double-spend thế nào | [C5.3 · 12/01](../reports/payai-roadmap.md#pay-w05-3) |
| 9 · Mock | Mock interview F3 45 phút: Spring + JPA + transaction + MiniPay; viết lại 3 câu yếu nhất | [C4.3 · 08/01](../reports/payai-roadmap.md#pay-w04-3) |

## Nhóm 10 · Payment State Machine + Webhook → MiniPay M4

**Mục tiêu gốc** · M4: xử lý đúng UNKNOWN_TIMEOUT khi gọi provider; webhook có chữ ký HMAC + chống sai thứ tự; state machine có test

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w10-m4-state-machine` | Trong hàng đợi · ôn web | [C2.2 · 02/01](../reports/payai-roadmap.md#pay-w02-2), [C5.4 · 13/01](../reports/payai-roadmap.md#pay-w05-4) | Có PENDING và kết quả chưa rõ. Thiếu máy trạng thái provider đầy đủ |
| `w10-m4-provider-client` | Trong hàng đợi | — | Mock provider và HTTP Service Client |
| `w10-m4-saga` | Trong hàng đợi | — | Saga nạp, rút và bút toán bù |
| `w10-m4-webhook` | Trong hàng đợi | — | Webhook HMAC, chống phát lại và sai thứ tự |
| `w10-m4-readme` | Trong hàng đợi | [C18.2 · 05/03](../reports/payai-roadmap.md#pay-w18-2) | Có thiết kế chịu tải. Bổ sung luồng provider, webhook và README M4 |
| `w09-m3-skew-chaos` | Lưu trữ | — | Write skew và chaos test cơ sở dữ liệu |
| `w09-m3-random-invariant` | Lưu trữ | [C5.4 · 13/01](../reports/payai-roadmap.md#pay-w05-4) | Có seed và chạy lặp. Thiếu sinh chuỗi lệnh ngẫu nhiên kiểm bất biến |
| `w10-m4-risk-tdd` | Trong hàng đợi · ôn web | — | TDD hạn mức KYC và biên ngày UTC+7 |
| `w10-pit` | Lưu trữ | — | PIT so với JaCoCo cho phần sổ cái |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 10 · Anh 1 | Speaking: idempotency key hoạt động thế nào (ghi âm 2 phút) | [C5.1 · 11/01](../reports/payai-roadmap.md#pay-w05-1) |
| 10 · Anh 2 | Mock F3 30 phút: mini system design “idempotent money-transfer API” | [C5.1 · 11/01](../reports/payai-roadmap.md#pay-w05-1) |
| 10 · Anh 3 | Vòng tiếng Anh NAB: “Tell me about a time you made a mistake” (STAR, giá trị Accountable) | — |

## Nhóm 11 · Outbox → SQS → notification → MiniPay M5

**Mục tiêu gốc** · M5: gửi trùng message không gửi trùng thông báo; DLQ có runbook; ADR-003 SQS vs Kafka

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w11-m5-outbox` | Trong hàng đợi · ôn web | [C6.1 · 14/01](../reports/payai-roadmap.md#pay-w06-1), [C6.2 · 15/01](../reports/payai-roadmap.md#pay-w06-2) | Có ghi outbox nguyên tử. Bổ sung phép đối chứng dual-write bị mất sự kiện |
| `w11-m5-relay` | Trong hàng đợi | [C6.2 · 15/01](../reports/payai-roadmap.md#pay-w06-2) | Có worker theo lô. Thiếu SKIP LOCKED và thứ tự theo tài khoản |
| `w11-m5-sqs-local` | Trong hàng đợi | — | SQS cục bộ bằng ElasticMQ |
| `w11-m5-idempotent-consumer` | Trong hàng đợi · ôn web | [C6.3 · 15/01](../reports/payai-roadmap.md#pay-w06-3), [C11.2 · 02/02](../reports/payai-roadmap.md#pay-w11-2) | Có chống lặp event. Thiếu consumer thông báo riêng |
| `w11-m5-dlq` | Trong hàng đợi | [C6.3 · 15/01](../reports/payai-roadmap.md#pay-w06-3) | Có cách ly. Thiếu chính sách redrive SQS và runbook DLQ |
| `w11-exactly-once-adr` | Gộp → w11-m5-readme | [C6.3 · 15/01](../reports/payai-roadmap.md#pay-w06-3) | Có xử lý trùng. Thiếu ADR về bảo đảm giao nhận |
| `w11-modulith-events` | Lưu trữ | — | Spring Modulith event registry |
| `w11-m5-e2e` | Trong hàng đợi | [C6.4 · 16/01](../reports/payai-roadmap.md#pay-w06-4), [C11.2 · 02/02](../reports/payai-roadmap.md#pay-w11-2) | Có luồng qua worker. Thiếu E2E qua ElasticMQ tới thông báo |
| `w11-m5-readme` | Trong hàng đợi | [C6.4 · 16/01](../reports/payai-roadmap.md#pay-w06-4), [C17.1 · 01/03](../reports/payai-roadmap.md#pay-w17-1) | Có bàn giao và sơ đồ. Thiếu ADR-003 SQS và Kafka |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 11 · Anh 1 | Speaking: outbox giải quyết dual-write thế nào (ghi âm 2 phút) | [C6.1 · 14/01](../reports/payai-roadmap.md#pay-w06-1) |
| 11 · Anh 2 | Mock F3 30 phút: messaging, at-least-once, idempotent consumer | [C6.3 · 15/01](../reports/payai-roadmap.md#pay-w06-3) |
| 11 · Anh 3 | Trình bày 3 phút: luồng event của MiniPay | [C6.4 · 16/01](../reports/payai-roadmap.md#pay-w06-4) |
| 11 · Mock | Mock interview F3 45 phút: messaging + security + 1 system design nhỏ | [C6.3 · 15/01](../reports/payai-roadmap.md#pay-w06-3) |

## Nhóm 12 · Đóng gói Docker chuẩn Production & AWS → MiniPay M6

**Mục tiêu gốc** · M6: Image Docker multi-stage sạch CVE, Pitch MiniPay + STAR hoàn chỉnh (Terraform + deploy AWS là P2, làm trước OJT)

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w12-docker-image` | Trong hàng đợi · ôn web | [C16.1 · 25/02](../reports/payai-roadmap.md#pay-w16-1), [C16.2 · 26/02](../reports/payai-roadmap.md#pay-w16-2) | Có Compose, non-root và kiểm image. Thiếu multi-stage JRE 25 và cờ JVM |
| `w12-pitch-star` | Trong hàng đợi | [C17.2 · 02/03](../reports/payai-roadmap.md#pay-w17-2) | Có demo 3 phút. Thiếu pitch 60 giây và STAR về deadlock |
| `w12-aws-account` | Trong hàng đợi | — | IAM, ngân sách và mạng AWS |
| `w12-aws-readme` | Gộp → w12-aws-account | [C16.1 · 25/02](../reports/payai-roadmap.md#pay-w16-1), [C17.1 · 01/03](../reports/payai-roadmap.md#pay-w17-1) | Có hướng dẫn local. Thiếu sơ đồ triển khai AWS |
| `w12-terraform-base` | Trong hàng đợi | — | Terraform, state và vòng đời tài nguyên |
| `w12-terraform-ecs-rds` | Gộp → w12-terraform-base | — | RDS và ECS Fargate |
| `w12-oidc-deploy` | Trong hàng đợi | — | GitHub Actions OIDC và triển khai AWS |
| `w12-aws-demo-destroy` | Gộp → w12-oidc-deploy | — | Đo chi phí, CloudWatch và hủy tài nguyên |
| `w12-lambda` | Lưu trữ | — | Lambda consumer và cold start |
| `w12-aws-student` | Trong hàng đợi | — | Student Rewards, Skill Builder và bài viết |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 12 · Anh 1 | Speaking: IAM role vs user, least privilege (ghi âm 2 phút) | — |
| 12 · Anh 2 | Mock F3 30 phút: AWS cho backend (ECS, RDS, SQS, IAM) | — |
| 12 · Anh 3 | Pitch MiniPay 60 giây + 3 phút (ghi âm) | [C17.2 · 02/03](../reports/payai-roadmap.md#pay-w17-2) |

## Nhóm 13 · Observability + reconciliation → MiniPay M7

**Mục tiêu gốc** · M7: reconciliation MVCC snapshot báo drift = 0 (song song vs tuần tự), có video demo 3 phút và tag v1.0

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w13-m7-logging` | Trong hàng đợi · ôn web | [C11.2 · 02/02](../reports/payai-roadmap.md#pay-w11-2), [C16.2 · 26/02](../reports/payai-roadmap.md#pay-w16-2) | Có trace và kiểm log. Thiếu log JSON gắn trường nghiệp vụ |
| `w13-m7-metrics` | Gộp → w13-m7-logging | [C12.1 · 11/02](../reports/payai-roadmap.md#pay-w12-1), [C13.3 · 16/02](../reports/payai-roadmap.md#pay-w13-3) | Có đo chỉ số. Thiếu Micrometer, outbox lag và DLQ |
| `w13-m7-reconciliation` | Trong hàng đợi · ôn web | [C4.4 · 09/01](../reports/payai-roadmap.md#pay-w04-4) | Có tính lại số dư. Bổ sung snapshot MVCC và đối chiếu song song |
| `w13-system-design` | Gộp → w10-m4-readme | [C18.2 · 05/03](../reports/payai-roadmap.md#pay-w18-2) | Có thiết kế khi tải tăng. Bổ sung rubric thiết kế thanh toán M4 |
| `w16-m8-k6` | Trong hàng đợi · ôn web | [C13.2 · 16/02](../reports/payai-roadmap.md#pay-w13-2), [C14.3 · 19/02](../reports/payai-roadmap.md#pay-w14-3) | Có k6 và ví nóng. Thiếu ramp 50–200 RPS |
| `w16-m8-flamegraph` | Trong hàng đợi · ôn web | [C14.1 · 18/02](../reports/payai-roadmap.md#pay-w14-1), [C14.2 · 19/02](../reports/payai-roadmap.md#pay-w14-2) | Có JFR và kiểm chứng giả thuyết. Bổ sung flame graph |
| `w16-perf-report` | Trong hàng đợi · ôn web | [C14.4 · 20/02](../reports/payai-roadmap.md#pay-w14-4), [C17.1 · 01/03](../reports/payai-roadmap.md#pay-w17-1) | Có ADR và bảng kết quả. Bổ sung báo cáo một trang kèm flame graph |
| `w13-ai-usage` | Trong hàng đợi | — | Nhật ký sử dụng AI và các gợi ý đã loại |
| `w13-video-readme` | Trong hàng đợi · ôn web | [C17.1 · 01/03](../reports/payai-roadmap.md#pay-w17-1), [C17.2 · 02/03](../reports/payai-roadmap.md#pay-w17-2) | Có README và video. Thiếu yêu cầu công khai bằng tiếng Anh và ghi việc dùng AI |
| `w13-tag-v1` | Trong hàng đợi · ôn web | [C18.4 · 06/03](../reports/payai-roadmap.md#pay-w18-4) | Có điều kiện gắn tag. Thiếu release GitHub và retro riêng |
| `w13-m7-tracing` | Trong hàng đợi | [C11.2 · 02/02](../reports/payai-roadmap.md#pay-w11-2), [C14.1 · 18/02](../reports/payai-roadmap.md#pay-w14-1) | Có theo trace. Thiếu OpenTelemetry và Grafana |
| `w13-slo-runbook` | Trong hàng đợi | [C12.1 · 11/02](../reports/payai-roadmap.md#pay-w12-1), [C12.4 · 13/02](../reports/payai-roadmap.md#pay-w12-4) | Có chỉ số và runbook. Thiếu dashboard và alert theo SLO cũ |
| `w13-banking-101` | Trong hàng đợi | — | Clearing, settlement và nghiệp vụ ngân hàng |
| `w13-ai-recon-explainer` | Trong hàng đợi | — | LLM giải thích sai lệch đối soát |
| `w13-maker-checker` | Trong hàng đợi | — | Maker-checker cho hoàn tiền và điều chỉnh |
| `w13-iso20022` | Trong hàng đợi | — | Ánh xạ pacs.008 |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 13 · Anh 1 | Speaking: log, metric, trace khác nhau thế nào (ghi âm 2 phút) | [C11.2 · 02/02](../reports/payai-roadmap.md#pay-w11-2) |
| 13 · Anh 2 | Mock F3 30 phút: system design payment | [C18.2 · 05/03](../reports/payai-roadmap.md#pay-w18-2) |
| 13 · Anh 3 | Tập video demo 3 phút trước gương, sửa 5 lỗi | [C17.2 · 02/03](../reports/payai-roadmap.md#pay-w17-2) |
| 13 · Mock | Mock interview F3 60 phút: system design “payment system” + MiniPay end-to-end | [C18.2 · 05/03](../reports/payai-roadmap.md#pay-w18-2) |

## Nhóm 16 · MiniPay M8: hiệu năng + CV

**Mục tiêu gốc** · Báo cáo hiệu năng (k6 hot account vs phân tán), CV tiếng Anh 1 trang và bộ 5 câu chuyện STAR xong

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `w16-cv` | Trong hàng đợi · ôn web | [C17.3 · 02/03](../reports/payai-roadmap.md#pay-w17-3) | Có ba dòng CV với số liệu. Bổ sung CV tiếng Anh một trang |
| `w16-star-bank` | Trong hàng đợi · ôn web | — | Năm câu chuyện STAR theo giá trị NAB |
| `w16-m8-jmh-vt` | Lưu trữ | — | JMH cho Money và virtual threads |
| `w16-m8-quality-gates` | Lưu trữ | — | Ngưỡng PIT và coverage nâng cao |
| `w16-alumni-nab` | Trong hàng đợi | — | Kết nối alumni FPT tại NAB |
| `w16-profile` | Trong hàng đợi | — | Hồ sơ LinkedIn và GitHub đồng bộ CV |
| `w16-ielts-diag` | Trong hàng đợi | — | IELTS chẩn đoán bốn kỹ năng |
| `w16-oss-pr` | Trong hàng đợi | [C15.3 · 23/02](../reports/payai-roadmap.md#pay-w15-3), [C15.4 · 24/02](../reports/payai-roadmap.md#pay-w15-4) | Có PR và review. Thiếu đóng góp dự án nguồn mở ngoài nhóm |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| 16 · Anh 1 | Luyện pitch CV 2 phút | [C17.3 · 02/03](../reports/payai-roadmap.md#pay-w17-3) |
| 16 · Anh 2 | Mock F3 behavioral: 5 giá trị NAB | — |
| 16 · Anh 3 | Pitch MiniPay 3 phút (bản cuối) | [C17.2 · 02/03](../reports/payai-roadmap.md#pay-w17-2) |
| 16 · Mock | Final mock interview F3 60 phút: Java core + Spring + DB + MiniPay | [C17.4 · 03/03](../reports/payai-roadmap.md#pay-w17-4) |

## Nhóm B · Tuần đệm: tổng kiểm tra + chuẩn bị OJT / StarCamp

**Mục tiêu gốc** · Codility timed set ≥ 70%, mock F3 ≥ 3/5 mọi tiêu chí, hồ sơ sẵn sàng

| Mã gốc | Trạng thái gốc | Phần chung trong PayAI | Phần còn thiếu để ôn tùy chọn |
|---|---|---|---|
| `b-debt` | Lưu trữ | — | Rà lưu trữ và giải thích các mục đã bỏ |
| `b-quiz-40` | Lưu trữ | — | Quiz tổng 40 câu |
| `b-patch-weak` | Lưu trữ | — | Làm lại lab yếu nhất không nhìn ghi chú |
| `b-final-oa` | Trong hàng đợi | [C17.4 · 03/03](../reports/payai-roadmap.md#pay-w17-4) | Có bài mới 45 phút. Thiếu bộ Codility Java ba bài 90 phút |
| `b-final-mock` | Trong hàng đợi | [C17.4 · 03/03](../reports/payai-roadmap.md#pay-w17-4), [C18.2 · 05/03](../reports/payai-roadmap.md#pay-w18-2) | Có phỏng vấn thử. Thiếu mock 60 phút theo rubric F3 |
| `b-fpt-starcamp` | Trong hàng đợi | — | Xác minh lịch OJT và StarCamp |
| `b-plan-phase2` | Lưu trữ | — | Kế hoạch giai đoạn hai theo syllabus |
| `b-human-mock` | Trong hàng đợi | [C17.4 · 03/03](../reports/payai-roadmap.md#pay-w17-4) | Có đề từ người khác. Bổ sung phỏng vấn trực tiếp F3 |
| `b-java-lts` | Trong hàng đợi | — | Đối chiếu Java LTS và Spring Boot các phiên bản |

| Buổi cũ | Đề riêng để ôn thêm | Bài có thể dùng làm ví dụ |
|---|---|---|
| B · Anh 1 | Speaking: tự giới thiệu + MiniPay 60 giây | [C17.2 · 02/03](../reports/payai-roadmap.md#pay-w17-2) |
| B · Anh 2 | Mock F3 tổng hợp | [C17.4 · 03/03](../reports/payai-roadmap.md#pay-w17-4) |

## Kho thuật toán riêng của lịch cũ

Đối chiếu theo số đề LeetCode. 18 đề chính đã có lịch, 18 đề dự phòng dùng để đổi đề đã biết. 107 đề còn lại nằm ngoài 270 giờ. Bảng bao gồm cả kho Hard. Codility giữ riêng theo số lesson, không tính bài tương tự trên nền tảng khác là đã làm.

| Mã gốc | LeetCode | Cấp | Trong PayAI |
|---|---|---|---|
| `lc-217` | [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) | E | Tự chọn |
| `lc-242` | [Valid Anagram](https://leetcode.com/problems/valid-anagram/) | E | Tự chọn |
| `lc-1` | [Two Sum](https://leetcode.com/problems/two-sum/) | E | [C1 · chính](../reports/payai-roadmap.md#c1) |
| `lc-49` | [Group Anagrams](https://leetcode.com/problems/group-anagrams/) | M | [C1 · dự phòng](../reports/payai-roadmap.md#c1) |
| `lc-347` | [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) | M | [C8 · chính](../reports/payai-roadmap.md#c8) |
| `lc-238` | [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) | M | [C10 · dự phòng](../reports/payai-roadmap.md#c10) |
| `lc-36` | [Valid Sudoku](https://leetcode.com/problems/valid-sudoku/) | M | [C10 · chính](../reports/payai-roadmap.md#c10) |
| `lc-128` | [Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) | M | [C14 · chính](../reports/payai-roadmap.md#c14) |
| `lc-125` | [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) | E | [C2 · chính](../reports/payai-roadmap.md#c2) |
| `lc-167` | [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) | M | [C2 · dự phòng](../reports/payai-roadmap.md#c2) |
| `lc-15` | [3Sum](https://leetcode.com/problems/3sum/) | M | Tự chọn |
| `lc-11` | [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) | M | [C14 · dự phòng](../reports/payai-roadmap.md#c14) |
| `lc-42` | [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) | H | Tự chọn |
| `lc-121` | [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) | E | [C15 · dự phòng](../reports/payai-roadmap.md#c15) |
| `lc-3` | [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | M | [C3 · chính](../reports/payai-roadmap.md#c3) |
| `lc-424` | [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) | M | [C3 · dự phòng](../reports/payai-roadmap.md#c3) |
| `lc-567` | [Permutation in String](https://leetcode.com/problems/permutation-in-string/) | M | [C15 · chính](../reports/payai-roadmap.md#c15) |
| `lc-76` | [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) | H | Tự chọn |
| `lc-239` | [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) | H | Tự chọn |
| `lc-20` | [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) | E | [C4 · chính](../reports/payai-roadmap.md#c4) |
| `lc-155` | [Min Stack](https://leetcode.com/problems/min-stack/) | M | [C11 · chính](../reports/payai-roadmap.md#c11) |
| `lc-150` | [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) | M | [C11 · dự phòng](../reports/payai-roadmap.md#c11) |
| `lc-22` | [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/) | M | Tự chọn |
| `lc-739` | [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) | M | [C4 · dự phòng](../reports/payai-roadmap.md#c4) |
| `lc-853` | [Car Fleet](https://leetcode.com/problems/car-fleet/) | M | Tự chọn |
| `lc-84` | [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) | H | Tự chọn |
| `lc-704` | [Binary Search](https://leetcode.com/problems/binary-search/) | E | [C5 · chính](../reports/payai-roadmap.md#c5) |
| `lc-74` | [Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/) | M | Tự chọn |
| `lc-875` | [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) | M | Tự chọn |
| `lc-153` | [Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) | M | Tự chọn |
| `lc-33` | [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) | M | [C5 · dự phòng](../reports/payai-roadmap.md#c5) |
| `lc-981` | [Time Based Key-Value Store](https://leetcode.com/problems/time-based-key-value-store/) | M | [C17 · dự phòng](../reports/payai-roadmap.md#c17) |
| `lc-4` | [Median of Two Sorted Arrays](https://leetcode.com/problems/median-of-two-sorted-arrays/) | H | Tự chọn |
| `lc-206` | [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) | E | Tự chọn |
| `lc-21` | [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) | E | Tự chọn |
| `lc-141` | [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) | E | Tự chọn |
| `lc-143` | [Reorder List](https://leetcode.com/problems/reorder-list/) | M | Tự chọn |
| `lc-19` | [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) | M | Tự chọn |
| `lc-138` | [Copy List with Random Pointer](https://leetcode.com/problems/copy-list-with-random-pointer/) | M | Tự chọn |
| `lc-2` | [Add Two Numbers](https://leetcode.com/problems/add-two-numbers/) | M | Tự chọn |
| `lc-287` | [Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/) | M | Tự chọn |
| `lc-146` | [LRU Cache](https://leetcode.com/problems/lru-cache/) | M | [C18 · chính](../reports/payai-roadmap.md#c18) |
| `lc-23` | [Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) | H | Tự chọn |
| `lc-25` | [Reverse Nodes in k-Group](https://leetcode.com/problems/reverse-nodes-in-k-group/) | H | Tự chọn |
| `lc-226` | [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) | E | Tự chọn |
| `lc-104` | [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) | E | Tự chọn |
| `lc-543` | [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/) | E | Tự chọn |
| `lc-110` | [Balanced Binary Tree](https://leetcode.com/problems/balanced-binary-tree/) | E | Tự chọn |
| `lc-100` | [Same Tree](https://leetcode.com/problems/same-tree/) | E | Tự chọn |
| `lc-572` | [Subtree of Another Tree](https://leetcode.com/problems/subtree-of-another-tree/) | E | Tự chọn |
| `lc-235` | [Lowest Common Ancestor of a BST](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) | M | Tự chọn |
| `lc-102` | [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) | M | [C6 · chính](../reports/payai-roadmap.md#c6) |
| `lc-199` | [Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/) | M | Tự chọn |
| `lc-1448` | [Count Good Nodes in Binary Tree](https://leetcode.com/problems/count-good-nodes-in-binary-tree/) | M | Tự chọn |
| `lc-98` | [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) | M | Tự chọn |
| `lc-230` | [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) | M | Tự chọn |
| `lc-105` | [Construct Binary Tree from Preorder and Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) | M | Tự chọn |
| `lc-124` | [Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/) | H | Tự chọn |
| `lc-297` | [Serialize and Deserialize Binary Tree](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/) | H | Tự chọn |
| `lc-703` | [Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/) | E | [C13 · chính](../reports/payai-roadmap.md#c13) |
| `lc-1046` | [Last Stone Weight](https://leetcode.com/problems/last-stone-weight/) | E | Tự chọn |
| `lc-973` | [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) | M | [C13 · dự phòng](../reports/payai-roadmap.md#c13) |
| `lc-215` | [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) | M | [C8 · dự phòng](../reports/payai-roadmap.md#c8) |
| `lc-621` | [Task Scheduler](https://leetcode.com/problems/task-scheduler/) | M | [C17 · chính](../reports/payai-roadmap.md#c17) |
| `lc-355` | [Design Twitter](https://leetcode.com/problems/design-twitter/) | M | Tự chọn |
| `lc-295` | [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) | H | Tự chọn |
| `lc-208` | [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/) | M | Tự chọn |
| `lc-211` | [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/) | M | Tự chọn |
| `lc-212` | [Word Search II](https://leetcode.com/problems/word-search-ii/) | H | Tự chọn |
| `lc-78` | [Subsets](https://leetcode.com/problems/subsets/) | M | Tự chọn |
| `lc-39` | [Combination Sum](https://leetcode.com/problems/combination-sum/) | M | Tự chọn |
| `lc-40` | [Combination Sum II](https://leetcode.com/problems/combination-sum-ii/) | M | Tự chọn |
| `lc-46` | [Permutations](https://leetcode.com/problems/permutations/) | M | Tự chọn |
| `lc-90` | [Subsets II](https://leetcode.com/problems/subsets-ii/) | M | Tự chọn |
| `lc-79` | [Word Search](https://leetcode.com/problems/word-search/) | M | Tự chọn |
| `lc-131` | [Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/) | M | Tự chọn |
| `lc-17` | [Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) | M | Tự chọn |
| `lc-51` | [N-Queens](https://leetcode.com/problems/n-queens/) | H | Tự chọn |
| `lc-200` | [Number of Islands](https://leetcode.com/problems/number-of-islands/) | M | [C18 · dự phòng](../reports/payai-roadmap.md#c18) |
| `lc-695` | [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) | M | Tự chọn |
| `lc-133` | [Clone Graph](https://leetcode.com/problems/clone-graph/) | M | Tự chọn |
| `lc-994` | [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) | M | [C6 · dự phòng](../reports/payai-roadmap.md#c6) |
| `lc-417` | [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) | M | Tự chọn |
| `lc-130` | [Surrounded Regions](https://leetcode.com/problems/surrounded-regions/) | M | Tự chọn |
| `lc-207` | [Course Schedule](https://leetcode.com/problems/course-schedule/) | M | [C16 · chính](../reports/payai-roadmap.md#c16) |
| `lc-210` | [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) | M | [C16 · dự phòng](../reports/payai-roadmap.md#c16) |
| `lc-684` | [Redundant Connection](https://leetcode.com/problems/redundant-connection/) | M | Tự chọn |
| `lc-127` | [Word Ladder](https://leetcode.com/problems/word-ladder/) | H | Tự chọn |
| `lc-743` | [Network Delay Time](https://leetcode.com/problems/network-delay-time/) | M | Tự chọn |
| `lc-332` | [Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/) | H | Tự chọn |
| `lc-1584` | [Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) | M | Tự chọn |
| `lc-778` | [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) | H | Tự chọn |
| `lc-787` | [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) | M | Tự chọn |
| `lc-70` | [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) | E | Tự chọn |
| `lc-746` | [Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/) | E | Tự chọn |
| `lc-198` | [House Robber](https://leetcode.com/problems/house-robber/) | M | [C12 · chính](../reports/payai-roadmap.md#c12) |
| `lc-213` | [House Robber II](https://leetcode.com/problems/house-robber-ii/) | M | Tự chọn |
| `lc-5` | [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) | M | Tự chọn |
| `lc-647` | [Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/) | M | Tự chọn |
| `lc-91` | [Decode Ways](https://leetcode.com/problems/decode-ways/) | M | Tự chọn |
| `lc-322` | [Coin Change](https://leetcode.com/problems/coin-change/) | M | Tự chọn |
| `lc-152` | [Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) | M | Tự chọn |
| `lc-139` | [Word Break](https://leetcode.com/problems/word-break/) | M | Tự chọn |
| `lc-300` | [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) | M | Tự chọn |
| `lc-416` | [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) | M | Tự chọn |
| `lc-62` | [Unique Paths](https://leetcode.com/problems/unique-paths/) | M | Tự chọn |
| `lc-1143` | [Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/) | M | Tự chọn |
| `lc-309` | [Best Time to Buy and Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/) | M | [C12 · dự phòng](../reports/payai-roadmap.md#c12) |
| `lc-518` | [Coin Change II](https://leetcode.com/problems/coin-change-ii/) | M | Tự chọn |
| `lc-494` | [Target Sum](https://leetcode.com/problems/target-sum/) | M | Tự chọn |
| `lc-97` | [Interleaving String](https://leetcode.com/problems/interleaving-string/) | M | Tự chọn |
| `lc-329` | [Longest Increasing Path in a Matrix](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/) | H | Tự chọn |
| `lc-115` | [Distinct Subsequences](https://leetcode.com/problems/distinct-subsequences/) | H | Tự chọn |
| `lc-72` | [Edit Distance](https://leetcode.com/problems/edit-distance/) | M | Tự chọn |
| `lc-312` | [Burst Balloons](https://leetcode.com/problems/burst-balloons/) | H | Tự chọn |
| `lc-10` | [Regular Expression Matching](https://leetcode.com/problems/regular-expression-matching/) | H | Tự chọn |
| `lc-53` | [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) | M | Tự chọn |
| `lc-55` | [Jump Game](https://leetcode.com/problems/jump-game/) | M | Tự chọn |
| `lc-45` | [Jump Game II](https://leetcode.com/problems/jump-game-ii/) | M | Tự chọn |
| `lc-134` | [Gas Station](https://leetcode.com/problems/gas-station/) | M | Tự chọn |
| `lc-846` | [Hand of Straights](https://leetcode.com/problems/hand-of-straights/) | M | Tự chọn |
| `lc-1899` | [Merge Triplets to Form Target Triplet](https://leetcode.com/problems/merge-triplets-to-form-target-triplet/) | M | Tự chọn |
| `lc-763` | [Partition Labels](https://leetcode.com/problems/partition-labels/) | M | Tự chọn |
| `lc-678` | [Valid Parenthesis String](https://leetcode.com/problems/valid-parenthesis-string/) | M | Tự chọn |
| `lc-57` | [Insert Interval](https://leetcode.com/problems/insert-interval/) | M | [C7 · dự phòng](../reports/payai-roadmap.md#c7) |
| `lc-56` | [Merge Intervals](https://leetcode.com/problems/merge-intervals/) | M | [C7 · chính](../reports/payai-roadmap.md#c7) |
| `lc-435` | [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) | M | Tự chọn |
| `lc-1851` | [Minimum Interval to Include Each Query](https://leetcode.com/problems/minimum-interval-to-include-each-query/) | H | Tự chọn |
| `lc-48` | [Rotate Image](https://leetcode.com/problems/rotate-image/) | M | Tự chọn |
| `lc-54` | [Spiral Matrix](https://leetcode.com/problems/spiral-matrix/) | M | [C9 · chính](../reports/payai-roadmap.md#c9) |
| `lc-73` | [Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/) | M | [C9 · dự phòng](../reports/payai-roadmap.md#c9) |
| `lc-202` | [Happy Number](https://leetcode.com/problems/happy-number/) | E | Tự chọn |
| `lc-66` | [Plus One](https://leetcode.com/problems/plus-one/) | E | Tự chọn |
| `lc-50` | [Pow(x, n)](https://leetcode.com/problems/powx-n/) | M | Tự chọn |
| `lc-43` | [Multiply Strings](https://leetcode.com/problems/multiply-strings/) | M | Tự chọn |
| `lc-2013` | [Detect Squares](https://leetcode.com/problems/detect-squares/) | M | Tự chọn |
| `lc-136` | [Single Number](https://leetcode.com/problems/single-number/) | E | Tự chọn |
| `lc-191` | [Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/) | E | Tự chọn |
| `lc-338` | [Counting Bits](https://leetcode.com/problems/counting-bits/) | E | Tự chọn |
| `lc-190` | [Reverse Bits](https://leetcode.com/problems/reverse-bits/) | E | Tự chọn |
| `lc-268` | [Missing Number](https://leetcode.com/problems/missing-number/) | E | Tự chọn |
| `lc-371` | [Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/) | M | Tự chọn |
| `lc-7` | [Reverse Integer](https://leetcode.com/problems/reverse-integer/) | M | Tự chọn |

| Mã gốc | Codility · toàn bộ tự chọn | Bài gốc |
|---|---|---|
| `cod-1` | Iterations | BinaryGap |
| `cod-2` | Arrays | CyclicRotation, OddOccurrencesInArray |
| `cod-3` | Time Complexity | FrogJmp, PermMissingElem, TapeEquilibrium |
| `cod-4` | Counting Elements | FrogRiverOne, PermCheck, MaxCounters, MissingInteger |
| `cod-5` | Prefix Sums | PassingCars, CountDiv, GenomicRangeQuery, MinAvgTwoSlice |
| `cod-6` | Sorting | Distinct, MaxProductOfThree, Triangle, NumberOfDiscIntersections |
| `cod-7` | Stacks and Queues | Brackets, Fish, Nesting, StoneWall |
| `cod-8` | Leader | Dominator, EquiLeader |
| `cod-9` | Maximum slice problem | MaxProfit, MaxSliceSum, MaxDoubleSliceSum |
| `cod-10` | Prime and composite numbers | CountFactors, MinPerimeterRectangle, Peaks, Flags |
| `cod-11` | Sieve of Eratosthenes | CountSemiprimes, CountNonDivisible |
| `cod-12` | Euclidean algorithm | ChocolatesByNumbers, CommonPrimeDivisors |
| `cod-13` | Fibonacci numbers | Ladder, FibFrog |
| `cod-14` | Binary search algorithm | MinMaxDivision, NailingPlanks |
| `cod-15` | Caterpillar method | AbsDistinct, CountDistinctSlices, CountTriangles, MinAbsSumOfTwo |
| `cod-16` | Greedy algorithms | MaxNonoverlappingSegments, TieRopes |
| `cod-17` | Dynamic programming | NumberSolitaire, MinAbsSum |
