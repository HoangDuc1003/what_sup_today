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
    "p2-kafka":"kafka","p2-k8s":"k8s","p2-ielts":"ielts","p2-mock3":"career"
  };
  function taskCategory(id,text,kind){
    const key=String(id||"");
    if(/^lc-/.test(key)||kind==="lc")return "dsa";
    if(/^cod-/.test(key)||kind==="cod")return "codility";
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
