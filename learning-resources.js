/* Curated video sources for WhatSupToday.
 * "video" entries are direct videos; "playlist" entries form a coherent learning sequence;
 * "search" entries are deliberately labelled YouTube searches when no single video is exact enough.
 */
(function (root) {
  "use strict";
  const video=(title,channel,url,why)=>({type:"video",title,channel,url,why});
  const playlist=(title,channel,url,why)=>({type:"playlist",title,channel,url,why});
  const search=(title,query,why,filter)=>({type:"search",title,channel:"YouTube · tìm đúng chủ đề",url:"https://www.youtube.com/results?search_query="+encodeURIComponent(query)+(filter||""),why});
  const doc=(title,channel,url,why)=>({type:"doc",title,channel,url,why});
  // YouTube's own "4–20 minutes" duration filter, so a found video fits a 50' block with time left to code.
  const MEDIUM_LENGTH="&sp=EgIYAw%253D%253D";
  const R={
    // Account/admin tasks: official pages beat third-party videos, the UI changes too often.
    awsStudent:[
      doc("Student Rewards · AWS Builder Center","AWS · Official","https://builder.aws.com/student-rewards","Đọc ~5'. Luồng: đăng nhập AWS Builder ID → Verify qua SheerID bằng email trường (thường vài phút, cần giấy tờ thì 24–48h) → hoàn thiện profile (ảnh + About) → lấy mã Skill Builder ở Profile → Rewards. FAQ: builder.aws.com/faq#student-rewards."),
      doc("Your Guide to Builder Center · phần Articles","AWS · Official","https://builder.aws.com/content/2zcHXEQEQkxFslPN4dT0Qm2CSJA","Đăng bài: + → Create article → Preview → Publish, tối đa 5 tag. Badge khoá học Skill Builder không tính; đăng đủ 4 tuần liền được badge 4-Week Article Publishing Streak. Không đưa secret/key vào bài.")
    ],
    setup:[
      search("Cài Temurin JDK 21 + IntelliJ IDEA + Git","install Eclipse Temurin JDK 21 IntelliJ IDEA Community Git setup Windows","Video cài đặt ngắn; kiểm bằng java -version, git --version, chạy được Hello World trong IntelliJ.",MEDIUM_LENGTH)
    ],
    junit:[
      video("Java Unit Testing with JUnit - Tutorial - How to Create And Use Unit Tests","Coding with John · Verified","https://www.youtube.com/watch?v=vZm0lHciFsQ","Video ~26' về @Test, assertions và cách viết test đúng. Xem rồi viết test cho ví dụ tuần 1.")
    ],
    race:[
      doc("Race Conditions and Critical Sections","Jakob Jenkov · jenkov.com","https://jenkov.com/tutorials/java-concurrency/race-conditions-and-critical-sections.html","Đọc ~10': read-modify-write và check-then-act, đúng lỗi counter++ của lab. Trang có link video cùng tác giả."),
      playlist("Java Concurrency and Multithreading","Jakob Jenkov","https://www.youtube.com/playlist?list=PLL8woMHwr36EDxjUoCzboZjedsnhLP1j4","Chỉ mở video đúng chủ đề lab (race condition, synchronized, deadlock, CAS); mỗi video 10–25'.")
    ],
    deadlock:[
      doc("Java Concurrency Tutorial · mục Deadlock và Deadlock Prevention","Jakob Jenkov · jenkov.com","https://jenkov.com/tutorials/java-concurrency/index.html","Đọc 2 mục Deadlock và Deadlock Prevention (lock ordering, timeout): đúng cách sửa lab chuyển tiền A→B / B→A."),
      playlist("Java Concurrency and Multithreading","Jakob Jenkov","https://www.youtube.com/playlist?list=PLL8woMHwr36EDxjUoCzboZjedsnhLP1j4","Mở video Deadlock trong playlist nếu cần xem minh hoạ.")
    ],
    dbIndex:[
      // -qNSXK7s7_w cũ chỉ dành cho hội viên, trang watch báo UNPLAYABLE (kiểm 12/2026)
      video("A beginners guide to EXPLAIN ANALYZE – Michael Christofides","Tiger Data (creators of TimescaleDB)","https://www.youtube.com/watch?v=31EmOKBP1PY","30 phút của tác giả pgMustard: EXPLAIN khác EXPLAIN ANALYZE thế nào, ba lỗi hiệu năng hay gặp, công cụ đọc plan. Xem trước khi đo Seq / Index / Bitmap scan trên bảng seed bằng generate_series.")
    ],
    awsBasics:[
      doc("AWS Cloud Practitioner Essentials","AWS Skill Builder · Official, miễn phí","https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7","Chỉ học module Global Infrastructure (Region/AZ), Networking (VPC, subnet) và Security (IAM, root user, MFA) cho task này; phần còn lại để dành ôn thi Foundational."),
      search("Bảo vệ tài khoản AWS mới: MFA root, IAM Identity Center, Budget alarm","AWS new account security root MFA IAM Identity Center budget alert setup","Làm theo trên console: MFA cho root, user hằng ngày qua IAM Identity Center, Budget alarm 5/10 USD.",MEDIUM_LENGTH)
    ],
    awsCert:[
      doc("AWS Cloud Practitioner Essentials","AWS Skill Builder · Official, miễn phí","https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7","Khoá chính thức miễn phí cho Foundational; Skill Builder premium từ Student Rewards có thêm đề luyện. Chia theo module, mỗi khối 1–2 module."),
      doc("AWS Certified Solutions Architect – Associate","AWS · Official","https://aws.amazon.com/certification/certified-solutions-architect-associate/","Đọc exam guide (domain và tỉ trọng) trước khi chọn tài liệu; chỉ dùng khi đã qua Foundational.")
    ],
    kafka:[
      doc("Apache Kafka 101","Confluent Developer · Official","https://developer.confluent.io/courses/apache-kafka/events/","Chỉ cần các module Topics, Partitions, Producers, Consumers (mỗi module 4–9'), đủ để so offset/partition/consumer group với outbox → SQS. Không dựng Kafka.")
    ],
    k8s:[
      video("What is Kubernetes | Kubernetes explained in 15 mins","TechWorld with Nana · Verified","https://www.youtube.com/watch?v=VnvRFRk_51k","14': kiến trúc cơ bản (3:40) và Pod/Container/Service (8:08), đúng phạm vi đọc khái niệm, không dựng cluster.")
    ],
    banking:[
      search("ISO 20022: pacs.008 và camt.053","ISO 20022 pacs.008 camt.053 explained payments message","Tìm video giải thích cấu trúc message; đối chiếu với tài liệu ISO 20022 chính thức.",MEDIUM_LENGTH),
      search("Clearing vs settlement, maker-checker","clearing vs settlement explained banking payments maker checker four eyes principle","Khái niệm ngân hàng nền cho phỏng vấn fintech; ưu tiên video có ví dụ dòng tiền.",MEDIUM_LENGTH)
    ],
    llm:[
      search("LLM structured output theo JSON schema + eval","LLM structured outputs JSON schema evaluation dataset tutorial Java","Tìm phần structured output và cách chấm eval có đáp án; nhớ che PII trước khi gửi.",MEDIUM_LENGTH)
    ],
    ielts:[
      search("IELTS full practice test bấm giờ","IELTS full practice test listening reading timed","Làm đề bấm giờ thật; xem video chữa đề sau khi tự chấm.",""),
      search("IELTS Speaking/Writing band descriptors","IELTS writing speaking band descriptors explained examiner","Hiểu tiêu chí chấm để chọn kỹ năng yếu nhất.",MEDIUM_LENGTH)
    ],
    oss:[
      search("Đóng góp open source lần đầu","first open source contribution good first issue pull request tutorial","Quy trình fork → issue → PR nhỏ; đọc CONTRIBUTING.md của dự án trước.",MEDIUM_LENGTH)
    ],
    immutable:[
      video("How to Create Immutable Class in Java","Java Guides","https://www.youtube.com/watch?v=i5eZHUDbMiA","Video ngắn, code trực tiếp 4 quy tắc: final class, field private final, không setter, copy field mutable. Xem ≤ 15' rồi code Money."),
      doc("Immutable Objects in Java · mục 3–4","Baeldung","https://www.baeldung.com/java-immutable-object","Có sẵn ví dụ class Money. Ví dụ dùng double: đổi sang BigDecimal, tạo bằng new BigDecimal(\"19.99\") hoặc BigDecimal.valueOf, không dùng new BigDecimal(19.99). plus/minus trả object mới. Phần record: dev.java/learn/language/oop/records.")
    ],
    java:[
      video("Java Programming Full Course for Beginners (6 Hours)","Java Brains · Verified","https://www.youtube.com/watch?v=7ky-sSkSXbk","Khóa mới đăng 30/11/2026. Đi theo chương: JDK/JVM/JIT (14:39–24:34) → object/reference (2:14:08–2:28:56) → OOP/inheritance/interfaces (3:42:48–4:40:30) → equals (5:07:51) → exceptions (5:14:08).")
    ],
    generics:[
      video("Generics In Java - Full Simple Tutorial","Coding with John · Verified","https://www.youtube.com/watch?v=K1iu1kXkVoA","Giải thích cú pháp và lý do cần Generics. Dùng làm bước nền; Bước 2 tìm sâu wildcard, bounded type, PECS và type erasure theo đúng task.")
    ],
    collections:[
      video("Java Collections Tutorial","Programming with Mosh · Verified","https://www.youtube.com/watch?v=rH0winlka8A","Video công khai 32 phút, giải thích Java Collections và cách dùng các collection. Học List/Set/Map trước; sau đó dùng playlist/series ở Bước 2 để đi sâu HashMap, TreeMap, Comparator, Queue và Iterator."),
      search("Cave of Programming · Java Collections Framework (13 bài công khai)","Cave of Programming Java Collections Framework Tutorial Part 1 ArrayList Part 2 LinkedList Part 3 HashMap Part 4 Sorted Maps Part 5 Sets Part 6 custom objects Part 7 Comparators Part 8 Comparable Part 9 Queues Part 10 Iterators playlist","Series 13 bài được ghi nhận là miễn phí; tìm theo tên phần để mở đúng video công khai, không dùng playlist masterclass bị khóa hội viên.")
    ],
    streams:[
      video("Lambda Expressions in Java · Full Simple Tutorial","Coding with John · Verified","https://www.youtube.com/watch?v=tj5sLSFjVj4","Video công khai về lambda và functional interface; học trước khi chuyển sang Stream API."),
      search("Java Stream API · map filter flatMap reduce Collectors","Java Stream API tutorial free public map filter flatMap reduce groupingBy partitioningBy Collectors Java","Tìm video tập trung đúng các operations của Stream API; ưu tiên khóa công khai có ví dụ code và giải thích lazy evaluation, short-circuit và Collector.")
    ],
    jvm:[
      video("Principles of Memory Management in Java · JavaOne 2026","Java / Oracle · Official","https://www.youtube.com/watch?v=xr73mR7ii9M","Video JavaOne 2026 của Ron Pressler. Chương sát task: stack vs heap 5:00; moving/generational GC 15:14–20:35; sizing heap 37:35; đo bằng JMX/JFR."),
      video("Garbage Collection in Java: Choosing the Correct Collector","Java / Oracle · Official","https://www.youtube.com/watch?v=2Obf2LqEvyk","Devoxx Belgium 2025: G1 vs ZGC, đặc tính collector và trade-off hiệu năng. Dùng sau video nền tảng.")
    ],
    heapdump:[
      video("How I Diagnose Java Memory Leaks with Heap Dumps","TheCodeAlchemist","https://www.youtube.com/watch?v=z4jeFoT7SKY","Đi theo quy trình heap dump → Eclipse MAT → dominator tree → retained size để truy tìm leak."),
      video("Principles of Memory Management in Java","Java / Oracle · Official","https://www.youtube.com/watch?v=xr73mR7ii9M","Xem trước nếu chưa nắm object allocation và heap.")
    ],
    concurrency:[
      video("Java 24 Stops Pinning Virtual Threads (Almost) · Inside Java Newscast #80","Inside Java / Oracle","https://www.youtube.com/watch?v=QDk1c0ifoNo","Nguồn chính thức cho thay đổi JEP 491 và synchronized với virtual threads."),
      video("CompletableFuture, Fork-Join Pool, ThreadLocal & Virtual Threads","Coder Army","https://www.youtube.com/watch?v=FGN225TiXaE","Bài thực hành về CompletableFuture, executor, ThreadLocal và virtual threads.")
    ],
    db:[
      video("PostgreSQL Internal Architecture Explained","Hussein Nasser · Verified","https://www.youtube.com/watch?v=Q56kljmIN14","Giải thích process, MVCC, shared buffers, WAL, autovacuum; phù hợp để hiểu Postgres trước khi tuning.")
    ],
    isolation:[
      video("Serializable vs Repeatable Read Isolation Level","Hussein Nasser · Verified","https://www.youtube.com/watch?v=KoULlXKK1H8","So sánh isolation, anomalies và khi nào cần SERIALIZABLE."),
      video("Pessimistic vs Optimistic Concurrency Control","Hussein Nasser · Verified","https://www.youtube.com/watch?v=I8IlO0hCSgY","Nối thẳng vào bài lock tài khoản, @Version và hot-row contention.")
    ],
    spring:[
      video("Spring Boot 4 Crash Course · Build a Real Application","Dan Vega · Java Champion / Spring Developer Advocate","https://www.youtube.com/watch?v=ABEEqNEGc7w","Khóa mới phát hành 02/12/2026, xây một conference app end-to-end với PostgreSQL, security, tests và observability; có 18 module cùng start/end branches. Ưu tiên khóa này thay cho tutorial Boot 3."),
      video("Spring Boot Tutorial for Beginners · Crash Course using Spring Boot 3","Dan Vega","https://www.youtube.com/watch?v=UgX5lgv4uVM","Dùng để ôn nền Spring Beans, ApplicationContext, IoC/DI và REST. Không lấy ví dụ/version-specific của Boot 3 áp nguyên xi cho Boot 4.")
    ],
    testing:[
      video("Spring Boot Testcontainers · Integration Testing made easy!","Dan Vega · Java Champion","https://www.youtube.com/watch?v=erp-7MCK5BU","Video hands-on dùng PostgreSQL container thật cho Repository test và Controller test. Giữ nguyên nguyên tắc task: kiểm tra trên DB thật, không thay bằng H2."),
      video("Spring Boot 4 Crash Course · Build a Real Application","Dan Vega · Java Champion / Spring Developer Advocate","https://www.youtube.com/watch?v=ABEEqNEGc7w","Xem module testing trong khóa Boot 4 để ghép Testcontainers vào project thực tế.")
    ],
    jpa:[
      // QNgmrDKEPtE cũ là Short 1 phút, không đủ làm bài chính
      video("Cause of Death: Spring Data JPA by Thorben Janssen @ Spring I/O 2025","Spring I/O","https://www.youtube.com/watch?v=AF9RAgGN5CM","Bài nói 52 phút: những cách Spring Data JPA làm hỏng dự án, gồm làm database ngập hàng nghìn query, và cách làm đúng. Khối 50' chỉ xem phần N+1 rồi tự đếm query và sửa bằng JOIN FETCH / EntityGraph."),
      search("JPA Hibernate persistence context","Amigoscode Spring Data JPA Hibernate persistence context dirty checking lazy loading","Bổ sung persistence context, dirty checking, lazy loading và entity mapping.")
    ],
    security:[
      video("Spring Security 7 Tutorial","Amigoscode · Verified","https://www.youtube.com/watch?v=IqW6NVxPaTc","Bản 2026 dùng Java 25, Spring Boot 4, Spring Security 7; học filter chain, AuthenticationManager, provider và security context.")
    ],
    // Task JWT / Resource Server cần video có JWT; video Spring Security 7 ở trên không nói JWT/OAuth2
    oauth:[
      video("Spring Authorization and Resource Servers in Separate Applications","Coding with Nam","https://www.youtube.com/watch?v=xEkzWRcxMl8","Authorization Server cấp JWT, Resource Server verify JWT bằng cặp khóa RSA, grant client credentials. Video dùng Spring Boot 3.4 / Framework 6.2: đối chiếu docs Spring Security 7 khi gặp API đã đổi.")
    ],
    payment:[
      video("Build a robust Payments service using Idempotency Keys","Arpit Bhayani","https://www.youtube.com/watch?v=m6DtqSb1BDM","Video sát idempotency payment API: retry khi response bị mất, dùng payment ID và kiểm tra trạng thái trước khi gửi lại để tránh debit/credit hai lần."),
      video("Saga Pattern · Distributed Transactions · Microservices","ByteMonk · Verified","https://www.youtube.com/watch?v=d2z78guUR4g","Dùng cho task saga/compensation: 2PC 1:38; Saga 5:52; orchestration 7:41; choreography 8:55. Saga không thay thế transaction trong cùng PostgreSQL database.")
    ],
    saga:[
      video("Saga Pattern · Distributed Transactions · Microservices","ByteMonk · Verified","https://www.youtube.com/watch?v=d2z78guUR4g","Chuỗi ngắn, đi từ distributed transaction/2PC → Saga → orchestration/choreography → so sánh. Áp dụng cho compensation; không thay transaction trong cùng PostgreSQL database."),
      search("Saga compensation payment flow","Saga pattern compensating transaction payment timeout failure workflow","Bước 2 tìm ví dụ đúng luồng payment timeout/failure và bút toán đảo.")
    ],
    outbox:[
      video("The Transactional Outbox Pattern","Confluent · Official learning resource","https://www.youtube.com/watch?v=5YLpjPmsPCA","Video Confluent giải quyết dual-write: ghi business state và outbox row trong cùng DB transaction, sau đó relay event sang message broker. Đúng trọng tâm M5."),
      search("Amazon SQS FIFO, DLQ and idempotent consumer","AWS Amazon SQS FIFO queue ordering deduplication dead letter queue idempotent consumer official","Bước 2 đi tiếp FIFO ordering/deduplication, DLQ redrive và consumer idempotency; ưu tiên AWS channel.")
    ],
    docker:[
      video("Multi-stage Builds · Java Application Example","Docker · Official Docs","https://www.youtube.com/watch?v=vR185cjwxZ8","Video gắn với Docker Docs, minh họa multi-stage build bằng Spring Boot/Java; sát yêu cầu tách JDK build stage và JRE runtime, giảm image size/attack surface."),
      video("Docker Tutorial for Beginners · Full Course","TechWorld with Nana","https://www.youtube.com/watch?v=3c-iBn73dDE","Chỉ mở lại chương image/container nếu còn hổng nền; không xem hết khoá.")
    ],
    jmh:[
      search("JMH: microbenchmark Java đúng cách","JMH Java microbenchmark harness tutorial warmup Blackhole","Học warmup, fork, Blackhole và vì sao không đo bằng System.nanoTime trong vòng lặp.",MEDIUM_LENGTH)
    ],
    profiling:[
      search("Java Flight Recorder và flame graph","Java Flight Recorder JFR async profiler flame graph Java performance profiling tutorial","Quy trình record JFR → flame graph → tìm hotspot → đo lại sau khi sửa.",MEDIUM_LENGTH)
    ],
    aws:[
      video("Deploy Applications on AWS Fargate · ECS Hands-On Tutorial","IAAS Academy","https://www.youtube.com/watch?v=C6v1GVHfOow","Video ~2h13', không xem liền: mỗi khối 1 đoạn ≤ 30'. 19:18–40:07 khái niệm ECS/Fargate → 59:00–1:18:34 ECR + push image → 1:18:34–1:38:32 RDS + Secrets Manager → 1:38:32–hết ALB, IAM, task definition, service. Bỏ 0:00–19:18 và 40:07–59:00 (dựng VPC tay) nếu đã vững networking. Tắt ALB/RDS sau buổi học."),
      search("Amazon ECS Fargate official tutorial","AWS Amazon ECS Fargate official tutorial ECR task definition service IAM VPC","Ưu tiên nội dung từ AWS để kiểm tra các bước và khái niệm theo console hiện hành.")
    ],
    terraform:[
      video("Terraform explained in 15 mins | Terraform Tutorial for Beginners","TechWorld with Nana · Verified","https://www.youtube.com/watch?v=l5k1ai_GBDE","15': provider, state, plan/apply/destroy. Xem xong áp ngay vào ECR/SQS/ECS/RDS của MiniPay."),
      search("GitHub Actions AWS OIDC deploy ECS","AWS GitHub Actions OIDC IAM role ECS deployment tutorial official","Dùng query này cho OIDC; tránh tutorial lưu access key dài hạn.")
    ],
    observability:[
      video("Spring Boot · Monitor your Application with OpenTelemetry & SigNoz","SigNoz","https://www.youtube.com/watch?v=YxZb17_LYwQ","Instrument Java agent và quan sát trace/metrics trên Spring Boot."),
      video("Mastering Micrometer in Spring Boot: Metrics, Prometheus & Observability","José Cruz","https://www.youtube.com/watch?v=kcUYneEVtEI","Counter/Gauge/Timer, Actuator, Prometheus và cardinality; khớp task M7 metrics.")
    ],
    performance:[
      search("Grafana k6 · Official performance testing series","Grafana k6 official getting started script stages thresholds p95 p99 load testing tutorial","Ưu tiên Grafana k6: script → checks → stages → thresholds → đọc percentile. Không dùng kết quả RPS làm tiêu chí duy nhất; đối chiếu p95/p99 và error rate."),
      search("Java Flight Recorder and flame graph · Java profiling","Java Flight Recorder JFR async profiler flame graph Java performance profiling tutorial Devoxx Oracle","Tìm video đi theo quy trình record JFR → flame graph → xác định hotspot → đo lại sau tối ưu.")
    ],
    dsa:[
      video("5-Hour LeetCode Course: Core DSA Patterns for Interviews","Mukul Raina · Senior Software Engineer / Tech Lead","https://www.youtube.com/watch?v=ADWPbock-7U","Chuỗi pattern có timestamp cho arrays/hash, two pointers/sliding window, stack, binary search và linked list."),
      search("NeetCode 150 Java solution","NeetCode 150 "+ "Java solution walkthrough","Sau khi học pattern, tìm đúng video giải từng bài theo tên task.")
    ],
    codility:[
      search("Codility Lessons Java walkthrough","Codility Lessons Java problem walkthrough arrays prefix sums counting elements sorting time complexity","Tìm đúng lesson theo số/tên task, ưu tiên giải thích complexity và edge cases."),
      search("Codility official lessons tutorial","Codility official lessons algorithm training tutorial","Dùng như nguồn thứ hai để kiểm tra statement và expected complexity.")
    ],
    career:[
      search("Software engineer behavioral interview STAR method","Jeff Su STAR method behavioral interview software engineer examples","Học cách chọn tình huống, hành động cá nhân và kết quả định lượng."),
      search("Software engineer resume one page project metrics","Jeff Su software engineer resume one page impact bullets project resume","Dùng cho CV, STAR bank và cách kể project có số liệu.")
    ],
    docs:[
      search("GitHub README technical documentation tutorial","GitHub README best practices project documentation developer tutorial","Tập trung cấu trúc README: problem, setup, architecture, tests, evidence và limitations.")
    ],
    systems:[
      search("System design payment system idempotency ledger outbox","payment system design ledger idempotency outbox system design interview tutorial","Chỉ xem sau khi đã làm ledger/idempotency/outbox trong MiniPay để nối các khối thành kiến trúc.")
    ],
    english:[
      search("Software engineer technical interview explain project English","software engineer technical interview tell me about your project English STAR answer","Dùng để luyện nói về quyết định kỹ thuật, không học thuộc câu trả lời mẫu.")
    ],
    // Chế độ NVIDIA (12/2026): chỉ tài liệu chính thức đã mở thử đều trả 200, không dùng video chưa xem.
    nvPy:[
      doc("The Python Tutorial","Python docs · Official","https://docs.python.org/3/tutorial/","Tra hàm, dict, list và tham số mặc định khi tự sửa lỗi. Đóng tài liệu rồi thử dữ liệu khác."),
      doc("Python Programming FAQ","Python docs · Official","https://docs.python.org/3/faq/programming.html","Đọc các câu về default argument dùng chung, closure trong vòng lặp, sao chép nông/sâu; tự dự đoán kết quả trước khi chạy.")
    ],
    nvPyConc:[
      doc("concurrent.futures","Python docs · Official","https://docs.python.org/3/library/concurrent.futures.html","Đọc ThreadPoolExecutor và ProcessPoolExecutor, rồi tự đo vì sao thread không tăng tốc việc nặng CPU (GIL)."),
      doc("threading · Thread-based parallelism","Python docs · Official","https://docs.python.org/3/library/threading.html","Đọc Lock, Event, Condition; viết lại producer–consumer bằng queue.Queue và bằng Condition.")
    ],
    nvTest:[
      doc("pytest · Get started","pytest · Official","https://docs.pytest.org/en/stable/getting-started.html","Đọc ~15', viết thử assert, kiểm lỗi qua pytest.raises."),
      doc("pytest · How to use fixtures","pytest · Official","https://docs.pytest.org/en/stable/how-to/fixtures.html","Fixture, scope và parametrize: viết bộ test có dữ liệu mẫu dùng lại được.")
    ],
    nvHttp:[
      doc("An overview of HTTP","MDN Web Docs","https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview","Đọc ~10': request/response, header, stateless. Sau đó tự gọi API bằng curl -v để thấy từng header."),
      doc("HTTP request methods","MDN Web Docs","https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods","GET/POST/PUT/PATCH/DELETE: an toàn (safe) và idempotent khác nhau thế nào; đối chiếu với mã trạng thái 2xx/4xx/5xx.")
    ],
    nvSql:[
      doc("SQLBolt · bài tương tác","SQLBolt","https://sqlbolt.com/","Làm các bài SELECT, JOIN, GROUP BY, subquery trong trình duyệt, mỗi bài ~5'. Chỉ làm đến hết phần truy vấn, bỏ phần thiết kế bảng."),
      doc("HackerRank · SQL practice","HackerRank · Official","https://www.hackerrank.com/domains/sql","Làm các bài Easy theo giờ để quen giao diện và cách chấm của OA.")
    ],
    nvMl:[
      doc("Machine Learning Crash Course","Google for Developers","https://developers.google.com/machine-learning/crash-course","Chọn mục Linear regression, Classification, Overfitting: đủ cho câu MCQ ML cơ bản. Mỗi mục kèm bài tập có đáp án."),
      doc("PyTorch · Learn the Basics","PyTorch · Official","https://docs.pytorch.org/tutorials/beginner/basics/intro.html","Tensor, Dataset, mô hình, tối ưu: chạy hết một vòng huấn luyện nhỏ để biết từng bước làm gì.")
    ],
    nvVision:[
      doc("torchvision · Models and pre-trained weights","PyTorch · Official","https://docs.pytorch.org/vision/stable/models.html","Chọn một mô hình phân loại ảnh, nạp trọng số có sẵn và chạy suy luận trên 10 ảnh; ghi lại độ chính xác và thời gian."),
      doc("PyTorch · Learn the Basics","PyTorch · Official","https://docs.pytorch.org/tutorials/beginner/basics/intro.html","Ôn tensor và pipeline dữ liệu trước khi nạp mô hình.")
    ],
    nvInfer:[
      doc("PyTorch · Performance Tuning Guide","PyTorch · Official","https://docs.pytorch.org/tutorials/recipes/recipes/tuning_guide.html","Đọc các mục về batch size, no_grad/inference_mode, mixed precision; đo từng thay đổi một, không đổi nhiều thứ cùng lúc."),
      doc("How to Implement Performance Metrics in CUDA C/C++","NVIDIA · Official","https://developer.nvidia.com/blog/how-implement-performance-metrics-cuda-cc/","Cách đo thời gian GPU đúng (event, đồng bộ). Áp dụng khi đo suy luận trên GPU: có warm-up, lặp nhiều lần, báo trung vị.")
    ],
    nvDocker:[
      doc("Docker · Learn","Docker · Official","https://docs.docker.com/learn/","Làm phần cơ bản: image, container, volume. Chạy thử một Dockerfile Python nhỏ."),
      doc("Docker · Building best practices","Docker · Official","https://docs.docker.com/build/building/best-practices/","Đọc mục multi-stage, thứ tự lớp (layer), .dockerignore; áp dụng vào Dockerfile vừa viết.")
    ],
    nvAgent:[
      doc("Building effective agents","Anthropic · Research","https://www.anthropic.com/research/building-effective-agents","Đọc ~20': workflow khác agent thế nào, các mẫu prompt chaining, routing, evaluator. Chọn một mẫu và tự dựng bản nhỏ."),
      doc("Tool use overview","Claude Docs · Official","https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview","Cách khai báo công cụ, nhận lời gọi công cụ và trả kết quả; dùng để dựng vòng lặp agent tối thiểu.")
    ],
    nvEval:[
      doc("Your AI product needs evals","Hamel Husain","https://hamel.dev/blog/posts/evals/","Đọc ~20': bắt đầu từ việc xem dữ liệu, test có thể chạy tự động, cách theo dõi độ chính xác. Dựng bộ 20 ca kiểm có đáp án trước."),
      doc("Using LLM-as-a-Judge","Hamel Husain","https://hamel.dev/blog/posts/llm-judge/","Chỉ đọc khi bộ kiểm tra tự động không đủ; luôn đối chiếu một mẫu với đánh giá của chính bạn.")
    ],
    nvRunCore:[
      doc("json · JSON encoder and decoder","Python docs · Official","https://docs.python.org/3/library/json.html","Đọc run JSON, xử lý JSONDecodeError; kiểm tra schema riêng, không coi parse thành công là dữ liệu hợp lệ. Giữ fixture mô phỏng được ghi nhãn."),
      doc("pytest · Get started","pytest · Official","https://docs.pytest.org/en/stable/getting-started.html","Viết test cho case thiếu, trùng id, JSON hỏng và so sánh ổn định; chạy cùng CLI trong một repo.")
    ],
    nvRunStore:[
      doc("FastAPI · Testing","FastAPI · Official","https://fastapi.tiangolo.com/tutorial/testing/","Test API contract và lỗi đầu vào; gọi lại core Run Comparison, không sao chép logic sang route."),
      doc("PostgreSQL · Constraints","PostgreSQL · Official","https://www.postgresql.org/docs/current/ddl-constraints.html","Chọn primary/foreign/unique keys cho run, version và case; chứng minh bằng integration test trên database thật.")
    ],
    nvRunAsync:[
      doc("asyncio · Coroutines and Tasks","Python docs · Official","https://docs.python.org/3/library/asyncio-task.html","Đọc task, cancellation và timeout; chỉ dùng concurrency cho I/O có giới hạn và viết test failure path."),
      doc("PostgreSQL · Constraints","PostgreSQL · Official","https://www.postgresql.org/docs/current/ddl-constraints.html","Ràng buộc dữ liệu là lớp bảo vệ khi request trùng chạy đồng thời; giải thích transaction và hành vi retry trong project.")
    ],
    nvRunTools:[
      doc("Docker Compose · Quickstart","Docker · Official","https://docs.docker.com/compose/gettingstarted/","Dùng một cấu hình chạy API, PostgreSQL và tests. Giữ secret ngoài image và repo, không thêm Kubernetes cho bài tập này."),
      doc("Tool use overview","Claude Docs · Official","https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview","Schema công cụ, input/output và lỗi. Có thể dùng adapter giả lập có test; MCP là phần mở rộng tùy chọn.")
    ],
    nvRunCompare:[
      doc("The Python Profilers","Python docs · Official","https://docs.python.org/3/library/profile.html","Đo một workload cố định, chọn bottleneck có bằng chứng rồi so before/after. Không suy ra cost model từ dữ liệu mô phỏng."),
      doc("PostgreSQL · Using EXPLAIN","PostgreSQL · Official","https://www.postgresql.org/docs/current/using-explain.html","Nếu query là bottleneck, đọc plan và đo lại trên cùng dataset. Ghi số mẫu, môi trường và giới hạn của kết quả.")
    ],
    nvRunDemo:[
      doc("About READMEs","GitHub Docs · Official","https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes","Viết setup, demo, tests, thiết kế, số đo và giới hạn cho đúng một project đã làm. Kiểm tra bằng clone sạch."),
      doc("pytest · Get started","pytest · Official","https://docs.pytest.org/en/stable/getting-started.html","Tái hiện một lỗi mới, giữ test đỏ và bản sửa để dùng trong phần giải thích kỹ thuật độc lập.")
    ],
    nvC:[
      doc("Beej's Guide to C Programming","Brian “Beej” Hall","https://beej.us/guide/bgc/","Đọc chương con trỏ, mảng, chuỗi, cấp phát bộ nhớ. Sau mỗi chương tự viết lại ví dụ và chạy với valgrind hoặc -fsanitize=address."),
      doc("Computer Systems: A Programmer's Perspective","CMU · CS:APP","https://csapp.cs.cmu.edu/","Tài liệu nền cho biểu diễn dữ liệu, bộ nhớ, liên kết. Chỉ đọc chương liên quan tới task, không đọc cả sách.")
    ],
    nvCub:[
      doc("A Guide to Undefined Behavior in C and C++, Part 1","John Regehr · University of Utah","https://blog.regehr.org/archives/213","Đọc ~15': vì sao tràn số có dấu, truy cập ngoài mảng, đọc biến chưa khởi tạo lại là UB. Viết 1 ví dụ cho mỗi loại và chạy với -fsanitize=undefined."),
      doc("Beej's Guide to C Programming","Brian “Beej” Hall","https://beej.us/guide/bgc/","Tra lại phần con trỏ và kiểu số khi cần giải thích hành vi.")
    ],
    nvCpp:[
      doc("Learn C++","learncpp.com","https://www.learncpp.com/","Chỉ chọn bài đúng mục tiêu task (class, RAII, smart pointer, template cơ bản); mỗi bài tự viết lại ví dụ, không sao chép."),
      doc("C++ Core Guidelines","Stroustrup & Sutter · isocpp","https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines","Tra mục Resource management (R) và Class rules (C) khi làm bài; không đọc tuần tự.")
    ],
    nvCppOa:[
      doc("Containers library","cppreference.com","https://en.cppreference.com/w/cpp/container","Tra độ phức tạp và bẫy của vector, deque, set/map, unordered_map, priority_queue; chỉ tra thao tác đã làm mất điểm sau lượt tự giải."),
      doc("Algorithms library","cppreference.com","https://en.cppreference.com/w/cpp/algorithm","sort, lower_bound/upper_bound, unique, nth_element, accumulate: đọc yêu cầu của comparator và độ phức tạp trước khi dùng."),
      doc("Fast Input and Output","USACO Guide","https://usaco.guide/general/fast-io","Vì sao sync_with_stdio(false) và cin.tie(nullptr) nhanh hơn, và vì sao sau đó không được trộn với scanf/printf.")
    ],
    nvBits:[
      doc("Bit Twiddling Hacks","Sean Eron Anderson · Stanford","https://graphics.stanford.edu/~seander/bithacks.html","Đọc các mục đếm bit, kiểm tra lũy thừa 2, đổi chỗ không biến tạm; tự chứng minh vì sao đúng rồi mới chép vào bài."),
      doc("Computer Systems: A Programmer's Perspective","CMU · CS:APP","https://csapp.cs.cmu.edu/","Chương biểu diễn thông tin: số bù 2, dịch bit có dấu, tràn số.")
    ],
    nvOsProc:[
      doc("OSTEP · Abstraction: The Process","OSTEP · Remzi & Andrea Arpaci-Dusseau","https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf","Đọc ~25': process, trạng thái, danh sách process. Vẽ sơ đồ chuyển trạng thái từ trí nhớ."),
      doc("OSTEP · Interlude: Process API","OSTEP · Remzi & Andrea Arpaci-Dusseau","https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf","fork/exec/wait: tự viết chương trình in thứ tự khi có 2 process con rồi giải thích kết quả.")
    ],
    nvOsSched:[
      doc("OSTEP · Scheduling: Introduction","OSTEP · Remzi & Andrea Arpaci-Dusseau","https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf","FIFO, SJF, STCF, Round Robin: tự tính turnaround và response time trên một bộ job mẫu."),
      doc("OSTEP · Scheduling: The Multi-Level Feedback Queue","OSTEP · Remzi & Andrea Arpaci-Dusseau","https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf","Quy tắc MLFQ và cách chống bỏ đói; trả lời được vì sao cần priority boost.")
    ],
    nvOsSync:[
      doc("OSTEP · Locks","OSTEP · Remzi & Andrea Arpaci-Dusseau","https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf","Spin lock, test-and-set, compare-and-swap: giải thích vì sao lock không dùng nguyên tử thì sai."),
      doc("OSTEP · Semaphores","OSTEP · Remzi & Andrea Arpaci-Dusseau","https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf","Producer–consumer và reader–writer bằng semaphore: tự viết lại không nhìn sách.")
    ],
    nvOsDead:[
      doc("OSTEP · Common Concurrency Problems","OSTEP · Remzi & Andrea Arpaci-Dusseau","https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf","Bốn điều kiện deadlock và cách phòng tránh (thứ tự khoá). Tự dựng deadlock hai khoá rồi sửa."),
      doc("pthreads(7)","Linux man-pages · man7.org","https://man7.org/linux/man-pages/man7/pthreads.7.html","Tra hàm khoá và quy tắc an toàn đa luồng khi viết lại ví dụ bằng C.")
    ],
    nvOsVm:[
      doc("OSTEP · Paging: Introduction","OSTEP · Remzi & Andrea Arpaci-Dusseau","https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf","Địa chỉ ảo, bảng trang, offset: tự dịch 5 địa chỉ ảo ra địa chỉ vật lý bằng tay."),
      doc("OSTEP · Paging: Faster Translations (TLBs)","OSTEP · Remzi & Andrea Arpaci-Dusseau","https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf","TLB hit/miss và chi phí; làm lại bài tính thời gian truy cập trung bình.")
    ],
    nvThreads:[
      doc("OSTEP · Concurrency: An Introduction","OSTEP · Remzi & Andrea Arpaci-Dusseau","https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf","Thread, race condition, atomicity: chạy ví dụ counter++ nhiều thread và giải thích kết quả sai."),
      doc("pthreads(7)","Linux man-pages · man7.org","https://man7.org/linux/man-pages/man7/pthreads.7.html","Tra tạo/join thread, mutex, condition variable khi tự viết bằng C.")
    ],
    nvArchCache:[
      doc("What Every Programmer Should Know About Memory","Ulrich Drepper · LWN.net","https://lwn.net/Articles/250967/","Đọc phần CPU caches và cache line (~30'): vì sao duyệt mảng theo hàng nhanh hơn theo cột. Tự đo bằng một vòng lặp lồng nhau."),
      doc("Computer Systems: A Programmer's Perspective","CMU · CS:APP","https://csapp.cs.cmu.edu/","Chương bộ nhớ phân cấp: locality, tính tỉ lệ trúng cache trên ví dụ.")
    ],
    nvArchPipe:[
      doc("The microarchitecture of Intel, AMD and VIA CPUs","Agner Fog","https://www.agner.org/optimize/microarchitecture.pdf","Chỉ đọc phần pipeline và branch prediction (~20'). Không cần đọc theo từng đời CPU."),
      doc("Computer Systems: A Programmer's Perspective","CMU · CS:APP","https://csapp.cs.cmu.edu/","Chương xử lý (processor architecture): hazard, forwarding, đoán rẽ nhánh.")
    ],
    nvLinux:[
      doc("The Missing Semester · Shell Tools and Scripting","MIT","https://missing.csail.mit.edu/2020/shell-tools/","Làm bài tập cuối bài: find, grep, xargs, pipe. Luyện trong WSL bấm giờ như câu DevOps của OA."),
      doc("Linux man-pages","man7.org","https://man7.org/linux/man-pages/","Tra man khi dùng lệnh lạ; tập tự đọc man thay vì tìm video.")
    ],
    nvGit:[
      doc("Pro Git","Scott Chacon & Ben Straub","https://git-scm.com/book/en/v2","Đọc chương 2 (cơ bản), 3 (nhánh): tập rebase, cherry-pick, reflog trên repo thử."),
      doc("The Missing Semester · Version Control (Git)","MIT","https://missing.csail.mit.edu/2020/version-control/","Mô hình dữ liệu của Git (commit, tree, blob) để hiểu vì sao các lệnh hoạt động.")
    ],
    nvCuda:[
      doc("CUDA Programming Guide","NVIDIA · Official","https://docs.nvidia.com/cuda/cuda-programming-guide/index.html","Đọc phần mô hình lập trình: grid, block, thread, warp. Dùng như tài liệu tra, không đọc hết."),
      doc("An Even Easier Introduction to CUDA","NVIDIA · Official","https://developer.nvidia.com/blog/even-easier-introduction-cuda/","Viết kernel cộng vector, chạy với nhiều cấu hình block/grid và đo thời gian.")
    ],
    nvCudaBw:[
      doc("How to Implement Performance Metrics in CUDA C/C++","NVIDIA · Official","https://developer.nvidia.com/blog/how-implement-performance-metrics-cuda-cc/","Đo bằng cudaEvent, tính băng thông hiệu dụng và so với băng thông lý thuyết của GPU."),
      doc("How to Access Global Memory Efficiently in CUDA C/C++ Kernels","NVIDIA · Official","https://developer.nvidia.com/blog/how-access-global-memory-efficiently-cuda-c-kernels/","Truy cập gộp (coalesced) và bước nhảy (stride): làm lại thí nghiệm và vẽ băng thông theo stride.")
    ],
    nvCudaReduce:[
      doc("Optimizing Parallel Reduction in CUDA","Mark Harris · NVIDIA","https://developer.download.nvidia.com/assets/cuda/files/reduction.pdf","Đi qua 7 phiên bản tối ưu; tự cài từng bản và ghi băng thông, không chép mã mẫu."),
      doc("CUDA C++ Best Practices Guide","NVIDIA · Official","https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/","Tra phần shared memory, warp divergence khi giải thích kết quả đo.")
    ],
    nvCudaScan:[
      doc("GPU Gems 3 · Chương 39: Parallel Prefix Sum (Scan) with CUDA","NVIDIA · Official","https://developer.nvidia.com/gpugems/gpugems3/part-vi-gpu-computing/chapter-39-parallel-prefix-sum-scan-cuda","Thuật toán scan hai pha và cách tránh bank conflict; cài bản một block trước."),
      doc("Optimizing Parallel Reduction in CUDA","Mark Harris · NVIDIA","https://developer.download.nvidia.com/assets/cuda/files/reduction.pdf","Ôn kỹ thuật reduction vì scan dựng trên cùng ý tưởng.")
    ],
    nvCudaTranspose:[
      doc("Efficient Matrix Transpose in CUDA C/C++","NVIDIA · Official","https://developer.nvidia.com/blog/efficient-matrix-transpose-cuda-cc/","Từ bản ngây thơ đến bản dùng shared memory không bank conflict; đo băng thông từng bản."),
      doc("CUDA C++ Best Practices Guide","NVIDIA · Official","https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/","Tra mục shared memory và bank conflict.")
    ],
    nvSgemm:[
      doc("How to Optimize a CUDA Matmul Kernel for cuBLAS-like Performance","Simon Boehm","https://siboehm.com/articles/22/CUDA-MMM","Đi từng kernel theo thứ tự, mỗi bước tự cài và đo GFLOPS; dừng ở mức tiled shared memory nếu hết thời gian."),
      doc("CUDA C++ Best Practices Guide","NVIDIA · Official","https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/","Tra occupancy và truy cập bộ nhớ khi giải thích kết quả.")
    ],
    nvNbody:[
      doc("GPU Gems 3 · Chương 31: Fast N-Body Simulation with CUDA","NVIDIA · Official","https://developer.nvidia.com/gpugems/gpugems3/part-v-physics-simulation/chapter-31-fast-n-body-simulation-cuda","Kỹ thuật tiling bằng shared memory cho N-Body; đối chiếu với kernel của chính bạn, ghi lại chỗ khác nhau."),
      doc("CUDA C++ Best Practices Guide","NVIDIA · Official","https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/","Tra shared memory và occupancy khi chỉnh kích thước tile.")
    ],
    nvNsight:[
      doc("Nsight Compute","NVIDIA · Official","https://docs.nvidia.com/nsight-compute/NsightCompute/index.html","Chạy profile một kernel, đọc mục Speed Of Light và Memory Workload Analysis."),
      doc("Kernel Profiling Guide","NVIDIA · Official","https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html","Tra ý nghĩa từng chỉ số khi giải thích nút thắt là tính toán hay bộ nhớ.")
    ],
    nvMpi:[
      doc("MPI Tutorial · Introduction","mpitutorial.com","https://mpitutorial.com/tutorials/mpi-introduction/","Rank, communicator, kiểu giao tiếp; chạy ví dụ với 1, 2, 4 process."),
      doc("Amdahl's law","Wikipedia","https://en.wikipedia.org/wiki/Amdahl%27s_law","Dùng để giải thích đường cong scaling đo được: phần tuần tự giới hạn tăng tốc tối đa bao nhiêu.")
    ],
    nvBench:[
      doc("How to Implement Performance Metrics in CUDA C/C++","NVIDIA · Official","https://developer.nvidia.com/blog/how-implement-performance-metrics-cuda-cc/","Quy tắc đo đúng: warm-up, đồng bộ, lặp nhiều lần. Áp dụng cho harness benchmark của bạn."),
      doc("Google Benchmark · User Guide","Google · GitHub","https://github.com/google/benchmark/blob/main/docs/user_guide.md","Cách tổ chức benchmark, chống trình biên dịch tối ưu bỏ mất phép đo; lấy ý tưởng cho harness của mình.")
    ],
    nvPerf:[
      doc("How to Implement Performance Metrics in CUDA C/C++","NVIDIA · Official","https://developer.nvidia.com/blog/how-implement-performance-metrics-cuda-cc/","Đo lại N-Body theo quy tắc đo đúng; mỗi con số phải có cách đo kèm theo."),
      doc("Linux perf Examples","Brendan Gregg","https://www.brendangregg.com/perf.html","Dùng perf stat và perf record để kiểm lại phần CPU, không chỉ tin thời gian chạy tổng.")
    ],
    nvPool:[
      doc("Thread support library","cppreference.com","https://en.cppreference.com/cpp/thread","Tra std::thread, mutex, condition_variable, future khi viết thread pool."),
      doc("The Happens-Before Relation","Jeff Preshing","https://preshing.com/20130702/the-happens-before-relation/","Hiểu vì sao cần mutex hoặc atomic để dữ liệu giữa các thread thấy được nhau.")
    ],
    nvLockfree:[
      doc("An Introduction to Lock-Free Programming","Jeff Preshing","https://preshing.com/20120612/an-introduction-to-lock-free-programming/","Đọc ~25': các kỹ thuật lock-free, atomic read-modify-write, ABA. Viết ví dụ nhỏ trước khi làm hàng đợi."),
      doc("Implementing a Lock-free Ring Buffer","Erik Rigtorp","https://rigtorp.se/ringbuffer/","Các bước tối ưu SPSC ring buffer (cache line, bộ nhớ đệm chỉ mục); đối chiếu với bản bạn viết, đo bằng benchmark.")
    ],
    nvKmod:[
      doc("The Linux Kernel Module Programming Guide","sysprog21 · GitHub","https://sysprog21.github.io/lkmpg/","Làm từng ví dụ module trong máy ảo Linux (không chạy trên máy chính): hello, tham số, thiết bị ký tự."),
      doc("Linux Device Drivers, 3rd edition","LWN.net","https://lwn.net/Kernel/LDD3/","Chương nền về module và driver ký tự; dùng để tra, bản API cũ hơn kernel hiện tại.")
    ],
    nvAlloc:[
      doc("A Memory Allocator","Doug Lea","https://gee.cs.oswego.edu/dl/html/malloc.html","Đọc để hiểu bin, coalescing, phân mảnh trước khi viết allocator của mình."),
      doc("OSTEP · Free-Space Management","OSTEP · Remzi & Andrea Arpaci-Dusseau","https://pages.cs.wisc.edu/~remzi/OSTEP/vm-freespace.pdf","First fit, best fit, danh sách trống; cài bản đơn giản và đo phân mảnh.")
    ],
    nvEpoll:[
      doc("epoll(7)","Linux man-pages · man7.org","https://man7.org/linux/man-pages/man7/epoll.7.html","Level-triggered và edge-triggered; viết máy chủ echo bằng epoll."),
      doc("Beej's Guide to Network Programming","Brian “Beej” Hall","https://beej.us/guide/bgnet/","Tra socket, bind, listen, accept khi dựng máy chủ.")
    ],
    nvComplexity:[
      doc("Containers library","cppreference.com","https://en.cppreference.com/w/cpp/container","Tra độ phức tạp và bẫy của vector, deque, set/map, unordered_map, priority_queue; chỉ tra thao tác đã làm mất điểm sau lượt tự giải."),
      doc("Big-O Cheat Sheet","bigocheatsheet.com","https://www.bigocheatsheet.com/","Bảng độ phức tạp của thuật toán và cấu trúc dữ liệu; ước lượng số bước và bộ nhớ. Đo trên dữ liệu cụ thể, không bảo đảm giới hạn giây.")
    ],
    nvPatterns:[
      doc("NeetCode Roadmap","NeetCode","https://neetcode.io/roadmap","Dùng làm bản đồ nhóm bài; chọn mỗi nhóm một bài tiêu biểu để viết mẫu, không làm lại cả nhóm."),
      doc("Algorithms library","cppreference.com","https://en.cppreference.com/w/cpp/algorithm","sort, lower_bound/upper_bound, unique, nth_element, accumulate: đọc yêu cầu của comparator và độ phức tạp trước khi dùng.")
    ],
    nvRegex:[
      doc("std::getline","cppreference.com","https://en.cppreference.com/w/cpp/string/basic_string/getline","Đọc ví dụ đọc từng dòng; chú ý ký tự xuống dòng còn sót lại sau cin >> khi chuyển sang getline."),
      doc("std::basic_istringstream","cppreference.com","https://en.cppreference.com/w/cpp/io/basic_istringstream","Tách token trong một dòng bằng istringstream; tự viết bài parse CSV lệch cột bằng nó.")
    ],
    nvSqlWin:[
      doc("PostgreSQL tutorial · Window Functions","PostgreSQL · Official","https://www.postgresql.org/docs/current/tutorial-window.html","Đọc ~10': OVER, PARTITION BY, ORDER BY; tự chạy ví dụ rồi đổi điều kiện để thấy kết quả khác đi."),
      doc("HackerRank · SQL practice","HackerRank · Official","https://www.hackerrank.com/domains/sql","Luyện SQL sau sprint, trừ khi thư mời yêu cầu sớm hơn.")
    ],
    nvShell:[
      doc("The Missing Semester · Shell Tools and Scripting","MIT","https://missing.csail.mit.edu/2020/shell-tools/","Phần scripting: biến, hàm, mã thoát, globbing; làm bài tập cuối bài."),
      doc("ShellCheck","ShellCheck","https://www.shellcheck.net/","Dán script vào để bắt lỗi quote và biến chưa khai báo; sửa đến khi sạch.")
    ],
    nvFastapi:[
      doc("FastAPI · Tutorial","FastAPI · Official","https://fastapi.tiangolo.com/tutorial/","Làm các mục path/query parameter, request body, response model, xử lý lỗi; mỗi mục tự viết lại, không chép."),
      doc("FastAPI · Testing","FastAPI · Official","https://fastapi.tiangolo.com/tutorial/testing/","TestClient với pytest: viết test cho mã lỗi 404, 422 và phân trang.")
    ],
    nvMlPipe:[
      doc("scikit-learn · Cross-validation","scikit-learn · Official","https://scikit-learn.org/stable/modules/cross_validation.html","Đọc phần cross_val_score và Pipeline; chạy trên một tập dữ liệu có sẵn."),
      doc("scikit-learn · Common pitfalls","scikit-learn · Official","https://scikit-learn.org/stable/common_pitfalls.html","Data leakage và cách tránh; tái hiện một lỗi rò rỉ rồi sửa.")
    ],
    nvOa:[
      doc("HackerRank · Interview Preparation Kit","HackerRank · Official","https://www.hackerrank.com/interview/interview-preparation-kit","Chọn đúng mảng của drill hôm nay; làm đúng giờ, không xem lời giải trước khi hết giờ."),
      doc("HackerRank · Skills Verification","HackerRank · Official","https://www.hackerrank.com/skills-verification","Dùng để làm quen công cụ. Thể lệ và giao diện chính xác phụ thuộc lượt thi.")
    ]
  };
  const rules=[
    [/immutable class|immutable object|static, final/i,"immutable"],
    [/generics|wildcard|bounded type|PECS|type erasure/i,"generics"],
    [/oop|equals|hashcode|pass.by.value|string pool|immutable|wrapper|autoboxing|exception|sealed interface|bigdecimal|record pattern|comparator/i,"java"],
    [/hashmap|hash map|collections|map comparison|treeify|linkedhashmap|arraylist|linkedlist|set |queue|iterator|comparable|treemap|mymap|myhashmap|lru cache|concurrenthashmap|copyonwrite/i,"collections"],
    [/lambda|functional interface|stream|flatmap|collectors|gatherer|predicate|supplier|consumer|method reference|parallel stream/i,"streams"],
    [/heap dump|oom|outofmemory|dominator|retained size|eclipse mat/i,"heapdump"],
    [/jvm|garbage collection|\bgc\b|metaspace|class loader|classloader|\bjit\b|memory model|happens.before|volatile|escape analysis|compact object|nmt|stack frame/i,"jvm"],
    [/race condition|deadlock|threadpool|thread pool|virtual thread|completablefuture|atomicinteger|longadder|reentrantlock|synchronized|cas|jstack|jcmd|scopedvalue|structured concurrency|concurrency|thread safety/i,"concurrency"],
    [/spring security|securityfilterchain|jwt|oauth|oidc|bola|rate limit|rate limiting|threat model|strid|audit log|pii|csrf|resource server|jwks/i,"security"],
    [/testcontainers|junit|wiremock|integration test|archunit|mutation test|pit\b|github actions.*test|testcontainers/i,"testing"],
    [/n\+1|hibernate|jpa|entitygraph|dirty checking|persistence context|lazy loading/i,"jpa"],
    [/postgres|sql|mvcc|index|explain|btree|b.tree|b\+tree|vacuum|isolation|serializable|repeatable read|for update|lost update|write skew|lock ordering|query plan|query tuning|money =|ledger|posting|account_balance|journal_entry/i,"db"],
    [/saga|compensation/i,"saga"],
    [/payment|idempotency key|duplicate payment|webhook|payment state|provider timeout|top.up|withdraw/i,"payment"],
    [/idempotenc|retry|sqlstate|conditional update|optimistic|pessimistic|serialization_failure|deadlock_detected|hot account|concurrent transfers|10,000|10\.000/i,"isolation"],
    [/outbox|sqs|dead letter|dlq|consumer|dual.write|exactly.once|kafka|message|event relay/i,"outbox"],
    [/terraform|oidc deploy|github actions deploy/i,"terraform"],
    [/docker|container image|docker compose|multi.stage/i,"docker"],
    [/aws|fargate|ecs|rds|ecr|vpc|iam|cloudwatch|secrets manager|lambda|sqs/i,"aws"],
    [/system design|distributed system|notification.service|microservice|banking 101|clearing|settlement|iso 20022|quiz 40/i,"systems"],
    [/opentelemetry|micrometer|metrics|logging|tracing|traceid|prometheus|slo|runbook|observability/i,"observability"],
    [/k6|flame graph|jfr|async.profiler|performance|benchmark|throughput|p50|p95|p99/i,"performance"],
    [/codility|timed set|final oa/i,"codility"],
    [/leetcode|neetcode|arrays|hashing|two pointers|sliding window|binary search|linked list|tree|graph|dynamic programming|prefix sum/i,"dsa"],
    [/star|cv|resume|mock interview|interview|speaking|pitch|career|starcamp|ojt/i,"career"],
    [/readme|documentation|write.*note|cheat.sheet|video demo|release|tag v1/i,"docs"]
  ];
  // Reviewed per task (12/2026): keyword rules misrouted many tasks (PostgreSQL index → Collections,
  // AWS account → Outbox, IELTS → k6), so known IDs are pinned here; the rules only handle new IDs.
  // "none" = tasks where any video is noise: closed-book quizzes, admin/planning, personal logs.
  const TASK_TOPIC={
    "w08-jwt-manual":"oauth","w08-m2-resource-server":"oauth","w08-oauth2-keycloak":"oauth",
    "w00-setup":"setup","w00-hello-boot":"spring","w00-baseline-java":"none","w00-baseline-db":"db",
    "w01-multimodule-junit":"junit","w01-notes":"none","w03-jvm-qa":"none",
    "w04-stream-advanced":"streams","w04-errors-money":"java","w04-jmh-parallel":"jmh",
    "w05-race-lab":"race","w05-fix-jmh":"race","w05-deadlock-lab":"deadlock","w05-pool-virtual":"concurrency",
    "w05-completablefuture":"concurrency","w05-month1-check":"none",
    "w06-m0-init":"spring","w06-autoconfig-mvc":"spring","w06-aop-m0-readme":"spring",
    "w07-pg-index":"dbIndex","w07-pg-mvcc-isolation":"isolation","w07-pg-locking":"isolation","w07-m1-money":"immutable",
    "w07-jpa-basics":"jpa","w07-m1-transfer":"isolation","w07-n-plus-1-statement":"jpa",
    "w10-m4-idempotency":"payment","w10-m4-idem-concurrency":"payment",
    "w09-m3-optimistic":"isolation","w09-m3-conditional-update":"isolation","w09-m3-retry-rules":"isolation",
    "w09-m3-benchmark-adr":"isolation","w09-m3-query-tuning":"dbIndex","w09-m3-skew-chaos":"isolation",
    "w09-m3-random-invariant":"testing","w10-m4-provider-client":"payment","w10-m4-readme":"systems","w10-m4-risk-tdd":"testing",
    "w11-m5-outbox":"outbox","w11-m5-relay":"outbox","w11-m5-sqs-local":"outbox","w11-m5-idempotent-consumer":"outbox",
    "w11-exactly-once-adr":"outbox","w11-m5-readme":"docs",
    "w12-docker-image":"docker","w12-pitch-star":"career","w12-aws-account":"awsBasics","w12-aws-readme":"docs",
    "w12-terraform-base":"terraform","w12-terraform-ecs-rds":"terraform","w12-oidc-deploy":"terraform",
    "w12-aws-demo-destroy":"aws","w12-lambda":"aws","w12-aws-student":"awsStudent",
    "w13-m7-logging":"observability","w13-m7-metrics":"observability","w13-m7-tracing":"observability",
    "w13-m7-reconciliation":"isolation","w13-system-design":"systems","w13-ai-usage":"docs",
    "w13-banking-101":"banking","w13-maker-checker":"banking","w13-iso20022":"banking","w13-ai-recon-explainer":"llm",
    "w16-m8-k6":"performance","w16-m8-flamegraph":"profiling","w16-m8-jmh-vt":"jmh",
    "w16-cv":"career","w16-star-bank":"career","w16-ielts-diag":"ielts","w16-oss-pr":"oss",
    "b-debt":"none","b-quiz-40":"none","b-patch-weak":"none","b-final-mock":"career","b-fpt-starcamp":"none",
    "b-plan-phase2":"none","b-java-lts":"java",
    "p2-flm-map":"none","p2-dsa-ratio":"none","p2-ojt-log":"none","p2-dva":"awsCert","p2-clf":"awsCert",
    "p2-kafka":"kafka","p2-k8s":"k8s","p2-ielts":"ielts","p2-mock3":"career",
    "nv-register-check":"none",
    "nv-fpt-ojt":"none",
    "nv-oa-debrief":"none",
    "nv-referral":"none",
    "nv-ojt-list":"none",
    "nv-py-oa-toolkit":"nvPy",
    "nv-cpp-oa-toolkit":"nvCppOa",
    "nv-py-semantics":"nvPy",
    "nv-py-concurrency":"nvPyConc",
    "nv-pytest":"nvTest",
    "nv-http-rest":"nvHttp",
    "nv-sql-basics":"nvSql",
    "nv-ml-basics":"nvMl",
    "nv-vision-basics":"nvVision",
    "nv-infer-bench":"nvInfer",
    "nv-docker-basics":"nvDocker",
    "nv-agent-basics":"nvAgent",
    "nv-eval-harness":"nvEval",
    "nv-c-pointers":"nvC",
    "nv-c-memory":"nvC",
    "nv-ds-c":"nvC",
    "nv-c-from-scratch":"nvC",
    "nv-c-ub":"nvCub",
    "nv-cpp-core":"nvCpp",
    "nv-bits":"nvBits",
    "nv-os-proc":"nvOsProc",
    "nv-os-sched":"nvOsSched",
    "nv-os-sync":"nvOsSync",
    "nv-os-deadlock":"nvOsDead",
    "nv-os-vm":"nvOsVm",
    "nv-threads-classic":"nvThreads",
    "nv-arch-cache":"nvArchCache",
    "nv-arch-pipeline":"nvArchPipe",
    "nv-linux-tools":"nvLinux",
    "nv-linux-git":"nvGit",
    "nv-cuda-model":"nvCuda",
    "nv-cuda-bandwidth":"nvCudaBw",
    "nv-cuda-reduction-1":"nvCudaReduce",
    "nv-cuda-reduction-2":"nvCudaReduce",
    "nv-cuda-scan":"nvCudaScan",
    "nv-cuda-transpose":"nvCudaTranspose",
    "nv-sgemm-1":"nvSgemm",
    "nv-sgemm-2":"nvSgemm",
    "nv-nbody-tiled-1":"nvNbody",
    "nv-nbody-tiled-2":"nvNbody",
    "nv-nsight":"nvNsight",
    "nv-mpi-scaling":"nvMpi",
    "nv-bench-harness":"nvBench",
    "nv-nbody-remeasure":"nvPerf",
    "nv-cpp-pool":"nvPool",
    "nv-lockfree-spsc":"nvLockfree",
    "nv-lockfree-mpmc":"nvLockfree",
    "nv-kmod-1":"nvKmod",
    "nv-kmod-2":"nvKmod",
    "nv-driver-concepts":"nvKmod",
    "nv-allocator":"nvAlloc",
    "nv-epoll-server":"nvEpoll",
    "nv-cv":"career",
    "nv-pitch":"career",
    "nv-mock-tech-1":"career",
    "nv-mock-tech-2":"career",
    "nv-mock-tech-3":"career",
    "nv-behavioral":"career",
    "nv-github-readme":"docs",
    "nv-oss":"oss",
    "nv-complexity-limits":"nvComplexity",
    "nv-dsa-patterns":"nvPatterns",
    "nv-regex-text":"nvRegex",
    "nv-sql-window":"nvSqlWin",
    "nv-shell-scripting":"nvShell",
    "nv-weak-review-1":"none",
    "nv-weak-review-2":"none",
    "nv-weak-review-3":"none",
    "nv-fastapi-service":"nvFastapi",
    "nv-ml-pipeline":"nvMlPipe",
    "nv-run-core":"nvRunCore",
    "nv-run-store":"nvRunStore",
    "nv-run-async":"nvRunAsync",
    "nv-run-tools":"nvRunTools",
    "nv-run-compare":"nvRunCompare",
    "nv-run-demo":"nvRunDemo",
    "oa-62":"nvPy","oa-63":"nvPy","oa-64":"nvPy","oa-65":"nvPy",
    "oa-66":"nvPy","oa-67":"nvPy","oa-68":"nvPy","oa-69":"nvPy",
    "oa-70":"nvCppOa","oa-71":"nvCppOa","oa-72":"nvCppOa","oa-73":"nvBits",
    "oa-74":"nvCppOa","oa-75":"nvCppOa","oa-76":"nvBits","oa-77":"nvCppOa",
    "oa-78":"nvCppOa","oa-79":"nvCppOa","oa-80":"nvCppOa","oa-81":"nvCppOa"
  };
  function taskCategory(id,text,kind){
    const key=String(id||"");
    if(/^lc-/.test(key)||kind==="lc")return "dsa";
    if(/^cod-/.test(key)||kind==="cod")return "codility";
    if(/^oa-/.test(key)||kind==="drill")return TASK_TOPIC[key]||"nvOa";
    if(/\|(en|mock)$/.test(key)||kind==="en"||kind==="mock")return "english";
    if(TASK_TOPIC[key])return TASK_TOPIC[key];
    if(/p2-starcamp-apply/.test(key))return "career";
    if(/p2-m9/.test(key))return "systems";
    const hay=(key+" "+String(text||"")).toLowerCase();
    for(const [pattern,category] of rules)if(pattern.test(hay))return category;
    if(/^(w00|w01|w02|w03)-/.test(key))return "java";
    if(/^w0[4-5]-/.test(key))return "concurrency";
    if(/^w06-/.test(key))return "spring";
    if(/^w07-/.test(key))return "db";
    if(/^w08-/.test(key))return "security";
    if(/^w09-|^w10-/.test(key))return "payment";
    if(/^w11-/.test(key))return "outbox";
    if(/^w12-/.test(key))return "aws";
    if(/^w13-/.test(key))return "observability";
    if(/^w16-/.test(key))return "performance";
    return "career";
  }
  const CATEGORY_LABELS={
    java:"Java",immutable:"Java immutable class",awsStudent:"AWS Student Rewards",generics:"Java Generics",collections:"Java Collections Framework",streams:"Java Stream API",
    jvm:"JVM and Java Memory",heapdump:"Java Heap Dump",concurrency:"Java Concurrency",
    db:"PostgreSQL",isolation:"PostgreSQL transaction isolation and locking",spring:"Spring Boot 4",
    testing:"Spring Boot JUnit Testcontainers",jpa:"Spring Data JPA Hibernate",security:"Spring Security JWT OAuth2",oauth:"Spring Security OAuth2 Resource Server JWT",
    payment:"Payment API idempotency",saga:"Saga compensation pattern",outbox:"Transactional Outbox SQS",
    docker:"Docker Java multi-stage image",aws:"AWS ECS Fargate SQS",terraform:"Terraform AWS GitHub Actions OIDC",
    observability:"Spring Boot OpenTelemetry Micrometer",performance:"Grafana k6 Java Flight Recorder",
    dsa:"NeetCode Java DSA",codility:"Codility Java lesson",career:"Software engineer interview CV STAR",
    docs:"Software engineering README technical documentation",systems:"Backend distributed systems design",english:"Software engineer technical interview English"
  };
  // Keep only the first idea of a task (before ";" or ":"), drop own project names, priority tags and bracket notes:
  // they are not in any video title and make YouTube return noise.
  function searchTopic(title){
    return String(title).split(/[;:]/)[0]
      .replace(/\[[^\]]*\]|\([^)]*\)/g," ")
      .replace(/\b(minipay|P[1-5])\b/gi," ")
      .replace(/\s+/g," ").trim();
  }
  function learningResourcesForTask(id,text,kind){
    const key=String(id||"");
    if(["review","plan","rev","buffer","rest"].includes(String(kind||""))||/\|(review|plan)$/.test(key))return [];
    const category=taskCategory(id,text,kind);
    if(category==="none")return [];
    const items=(R[category]||R.career).slice();
    const taskTitle=String(text||key).replace(/\s+/g," ").trim().slice(0,100);
    if(category==="dsa"&&/^lc-/.test(key)){
      const title=taskTitle.replace(/^\s*\d+\.\s*/,"");
      items[1]=search("Video giải đúng bài LeetCode: "+title,"NeetCode "+title+" solution Java LeetCode explanation","Tìm đúng video theo tên bài; ưu tiên giải thích pattern, complexity và code Java. Tự thử trước khi xem.");
    }else if(category==="codility"){
      items[0]=search("Video đúng lesson Codility: "+taskTitle,"Codility "+taskTitle+" Java solution walkthrough time complexity","Tìm đúng lesson theo tên task; kiểm tra cả edge cases và complexity, không xem nhầm lesson khác.");
    }else if(items[1]&&items[1].type==="doc"){
      // Curated official doc already covers step 2; a generic search would only dilute it.
    }else{
      const label=CATEGORY_LABELS[category]||"Backend engineering";
      const exact=search("Video sát task: "+(taskTitle||category),label+" "+searchTopic(taskTitle)+" tutorial","Truy vấn tạo từ ý chính của task, lọc sẵn video 4–20 phút để vừa khối 50'; ưu tiên video có code hoặc demo, không xem video chỉ nói tổng quan.",MEDIUM_LENGTH);
      if(items.length>1)items[1]=exact;else items.push(exact);
    }
    return items.slice(0,2);
  }
  function escapeHtml(value){
    return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  }
  function learningResourcesHtml(id,text,kind){
    const items=learningResourcesForTask(id,text,kind);
    if(!items.length)return "";
    return '<div class="video-links"><span class="video-label">Lộ trình video cho task</span>'+items.map((item,index)=>{
      const kind=item.type==="playlist"?"Playlist":item.type==="search"?"Tìm đúng video theo task":item.type==="doc"?"Tài liệu chính thức":"Video";
      const step="Bước "+(index+1)+" · "+kind;
      return '<a class="video-link" href="'+escapeHtml(item.url)+'" target="_blank" rel="noopener noreferrer"><span class="video-kind">'+step+'</span><strong>'+escapeHtml(item.title)+'</strong><small>'+escapeHtml(item.channel)+' · '+escapeHtml(item.why)+'</small></a>';
    }).join("")+'</div>';
  }
  root.learningResourcesForTask=learningResourcesForTask;
  root.learningResourcesHtml=learningResourcesHtml;
  root.learningResourceCategoryForTask=taskCategory;
  root.learningResourceCategories=Object.keys(R);
})(typeof window!=="undefined"?window:globalThis);
