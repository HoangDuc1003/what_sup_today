/* Curated video sources for WhatSupToday.
 * "video" entries are direct videos; "playlist" entries form a coherent learning sequence;
 * "search" entries are deliberately labelled YouTube searches when no single video is exact enough.
 */
(function (root) {
  "use strict";
  const video=(title,channel,url,why)=>({type:"video",title,channel,url,why});
  const playlist=(title,channel,url,why)=>({type:"playlist",title,channel,url,why});
  const search=(title,query,why)=>({type:"search",title,channel:"YouTube · tìm đúng chủ đề",url:"https://www.youtube.com/results?search_query="+encodeURIComponent(query),why});
  const R={
    java:[
      video("Java Programming Full Course for Beginners (6 Hours)","Java Brains · Verified","https://www.youtube.com/watch?v=7ky-sSkSXbk","Học theo thứ tự: JVM/JDK → object & reference → OOP → equals → exceptions. Có mốc thời gian theo từng phần.")
    ],
    generics:[
      video("Generics In Java - Full Simple Tutorial","Coding with John · Verified","https://www.youtube.com/watch?v=K1iu1kXkVoA","Đi sát bounded type, generic method, wildcard và cách dùng generics; xem xong tự code PECS.")
    ],
    collections:[
      playlist("Java Collections Framework Complete Course 2026 (22 video)","Engineering Digest · Verified","https://www.youtube.com/playlist?list=PLA3GkZPtsafZZsLj0Tybu3y0HVl-hp1ea","Học theo chuỗi hierarchy → List/Set/Map → HashMap → TreeMap → ConcurrentHashMap → Queue/Deque → Streams."),
      video("Complete Java Collections Framework & Streams Masterclass","Engineering Digest · Verified","https://www.youtube.com/watch?v=92k5uokmW9o","Video dài để đi sâu. Mốc hữu ích: HashMap 1:53:10; ConcurrentHashMap 3:52:58; Lambda 5:46:14; Streams 6:21:39.")
    ],
    streams:[
      video("Complete Java Collections Framework & Streams Masterclass","Engineering Digest · Verified","https://www.youtube.com/watch?v=92k5uokmW9o&t=20774s","Bắt đầu ở phần Stream/Lambda: Lambda 5:46:14, Stream 6:21:39, ParallelStream 6:57:56, Collectors 7:19:20."),
      playlist("Java Collections Framework Complete Course 2026 (22 video)","Engineering Digest · Verified","https://www.youtube.com/playlist?list=PLA3GkZPtsafZZsLj0Tybu3y0HVl-hp1ea","Có video Streams dài riêng trong cùng chuỗi; ưu tiên xem theo thứ tự.")
    ],
    jvm:[
      video("Principles of Memory Management in Java","Java / Oracle · Official","https://www.youtube.com/watch?v=xr73mR7ii9M","Nền tảng JVM memory, object allocation, heap/stack và quản lý bộ nhớ."),
      video("Garbage Collection in Java: Choosing the Correct Collector","Java / Oracle · Official","https://www.youtube.com/watch?v=2Obf2LqEvyk","GC, G1/ZGC và cách lựa chọn collector; đối chiếu với JDK đang dùng.")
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
      video("PostgreSQL Internal Architecture Explained","Hussein Nasser · Verified","https://www.youtube.com/watch?v=Q56kljmIN14","Giải thích process, MVCC, shared buffers, WAL, autovacuum; phù hợp để hiểu Postgres trước khi tuning."),
      video("Database Indexing Explained (with PostgreSQL)","Hussein Nasser · Verified","https://www.youtube.com/watch?v=-qNSXK7s7_w","B-tree/index trong PostgreSQL và cách index ảnh hưởng truy vấn.")
    ],
    isolation:[
      video("Serializable vs Repeatable Read Isolation Level","Hussein Nasser · Verified","https://www.youtube.com/watch?v=KoULlXKK1H8","So sánh isolation, anomalies và khi nào cần SERIALIZABLE."),
      video("Pessimistic vs Optimistic Concurrency Control","Hussein Nasser · Verified","https://www.youtube.com/watch?v=I8IlO0hCSgY","Nối thẳng vào bài lock tài khoản, @Version và hot-row contention.")
    ],
    spring:[
      search("Spring Boot 4 Crash Course","Dan Vega Spring Boot 4 Crash Course Java Champion Spring Developer Advocate","Ưu tiên video Boot 4 mới nhất từ Dan Vega — Java Champion và Spring Developer Advocate."),
      video("Spring Boot Tutorial for Beginners · Crash Course using Spring Boot 3","Dan Vega","https://www.youtube.com/watch?v=UgX5lgv4uVM","Nền request flow, DI, REST, data access. Đây là Boot 3 nên dùng để hiểu khái niệm; phần API/version-specific phải đối chiếu Boot 4 docs.")
    ],
    testing:[
      video("Spring Boot Testcontainers · Integration Testing made easy!","Dan Vega","https://www.youtube.com/watch?v=erp-7MCK5BU","Tạo PostgreSQL container thật và test Repository/Controller — sát task Testcontainers, không thay bằng H2."),
      search("JUnit / Testcontainers test","Dan Vega JUnit Spring Boot Testcontainers PostgreSQL integration testing","Tìm thêm ví dụ test đúng stack đang dùng.")
    ],
    jpa:[
      video("100 Orders, 101 Queries: The N+1 Problem","Amigoscode","https://www.youtube.com/watch?v=QNgmrDKEPtE","Chỉ ra N+1 bằng SQL/query count và các cách khắc phục; rất sát JOIN FETCH / EntityGraph."),
      search("JPA Hibernate persistence context","Amigoscode Spring Data JPA Hibernate persistence context dirty checking lazy loading","Bổ sung persistence context, dirty checking, lazy loading và entity mapping.")
    ],
    security:[
      video("Spring Security 7 Tutorial","Amigoscode · Verified","https://www.youtube.com/watch?v=IqW6NVxPaTc","Bản 2026 dùng Java 25, Spring Boot 4, Spring Security 7; học filter chain, AuthenticationManager, provider và security context."),
      video("Spring Authorization and Resource Servers in Separate Applications","Coding with Nam","https://www.youtube.com/watch?v=xEkzWRcxMl8","Đi sâu OAuth2 Resource Server, JWT/JWKS, RSA và client credentials; khớp phần Resource Server.")
    ],
    payment:[
      search("Idempotency key payment API","Stripe idempotency keys payment API duplicate request retry tutorial engineering","Tìm video tập trung vào idempotency key, retry và tránh tạo giao dịch trùng — không dùng demo retry chung chung."),
      video("Saga Pattern · Distributed Transactions · Microservices","ByteMonk · Verified","https://www.youtube.com/watch?v=d2z78guUR4g","Saga orchestration/choreography và compensation; dùng cho top-up/withdraw, không coi Saga là thay thế transaction trong một DB.")
    ],
    saga:[
      video("Saga Pattern · Distributed Transactions · Microservices","ByteMonk · Verified","https://www.youtube.com/watch?v=d2z78guUR4g","Học orchestration/choreography và compensation; đối chiếu với luồng đảo bút toán."),
      search("Saga compensation payment flow","Saga pattern compensating transaction payment workflow ByteMonk","Tìm thêm ví dụ payment timeout/failure.")
    ],
    outbox:[
      video("What is the Transactional Outbox Pattern?","Confluent","https://www.youtube.com/watch?v=5YLpjPmsPCA","Giải quyết dual-write: DB commit và publish message không nguyên tử; đúng trọng tâm M5."),
      search("SQS FIFO DLQ idempotent consumer","AWS SQS FIFO queue dead letter queue idempotent consumer official tutorial","Sau khi hiểu outbox, học tiếp FIFO ordering, deduplication, DLQ và consumer idempotency.")
    ],
    docker:[
      video("Docker Tutorial for Beginners","TechWorld with Nana","https://www.youtube.com/watch?v=3c-iBn73dDE","Chuỗi Docker image/container/volume/network/Compose; xem phần image/build trước multi-stage và non-root."),
      search("Docker multi stage Java Spring Boot image","Docker multi-stage build Java Spring Boot layered jar non root JRE tutorial","Đi sát yêu cầu image production của MiniPay.")
    ],
    aws:[
      video("Deploy Applications on AWS Fargate · ECS Hands-On Tutorial","IAAS Academy","https://www.youtube.com/watch?v=C6v1GVHfOow","Thực hành ECR/ECS/Fargate, networking, RDS, Secrets Manager và load balancer."),
      search("Amazon ECS Fargate official tutorial","AWS Amazon ECS Fargate official tutorial ECR task definition service IAM VPC","Ưu tiên nội dung từ AWS để kiểm tra các bước và khái niệm theo console hiện hành.")
    ],
    terraform:[
      search("Terraform AWS ECS RDS beginner","TechWorld with Nana Terraform AWS ECS RDS beginner tutorial","Học provider/state/plan/apply/destroy, sau đó áp vào ECR/SQS/ECS/RDS."),
      search("GitHub Actions AWS OIDC deploy ECS","AWS GitHub Actions OIDC IAM role ECS deployment tutorial official","Dùng query này cho OIDC; tránh tutorial lưu access key dài hạn.")
    ],
    observability:[
      video("Spring Boot · Monitor your Application with OpenTelemetry & SigNoz","SigNoz","https://www.youtube.com/watch?v=YxZb17_LYwQ","Instrument Java agent và quan sát trace/metrics trên Spring Boot."),
      video("Mastering Micrometer in Spring Boot: Metrics, Prometheus & Observability","José Cruz","https://www.youtube.com/watch?v=kcUYneEVtEI","Counter/Gauge/Timer, Actuator, Prometheus và cardinality; khớp task M7 metrics.")
    ],
    performance:[
      search("Grafana k6 performance testing tutorial","Grafana k6 official getting started load testing thresholds p95 p99","Ưu tiên hướng dẫn từ Grafana k6; đi từ script → stages → thresholds → đọc percentile."),
      search("Java Flight Recorder flame graph async profiler","Java Flight Recorder JFR flame graph async profiler performance profiling tutorial","Tập trung profiler và tìm bottleneck trước/sau khi tối ưu.")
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
    [/idempotenc|retry|sqlstate|conditional update|optimistic|pessimistic|serialization_failure|deadlock_detected|hot account|concurrent transfers|10,000|10\.000/i,"isolation"],
    [/saga|compensation|webhook|payment state|provider timeout|top.up|withdraw/i,"payment"],
    [/outbox|sqs|dead letter|dlq|consumer|dual.write|exactly.once|kafka|message|event relay/i,"outbox"],
    [/docker|container image|docker compose/i,"docker"],
    [/aws|fargate|ecs|rds|ecr|vpc|iam|cloudwatch|secrets manager|lambda/i,"aws"],
    [/terraform|oidc deploy|github actions deploy/i,"terraform"],
    [/opentelemetry|micrometer|metrics|logging|tracing|traceid|reconciliation|prometheus|slo|runbook|observability/i,"observability"],
    [/k6|flame graph|jfr|async.profiler|performance|benchmark|throughput|p50|p95|p99/i,"performance"],
    [/codility|timed set|final oa/i,"codility"],
    [/leetcode|neetcode|arrays|hashing|two pointers|sliding window|binary search|linked list|tree|graph|dynamic programming|prefix sum/i,"dsa"],
    [/star|cv|resume|mock interview|interview|speaking|pitch|career|starcamp|ojt/i,"career"],
    [/readme|documentation|write.*note|cheat.sheet|video demo|release|tag v1/i,"docs"],
    [/system design|distributed system|notification.service|microservice|banking 101|clearing|settlement|iso 20022|quiz 40/i,"systems"]
  ];
  function taskCategory(id,text,kind){
    const key=String(id||"");
    if(/^lc-/.test(key)||kind==="lc")return "dsa";
    if(/^cod-/.test(key)||kind==="cod")return "codility";
    if(/\|(en|mock)$/.test(key)||kind==="en"||kind==="mock")return "english";
    if(/b-fpt-starcamp|p2-starcamp-apply/.test(key))return "career";
    if(/p2-flm-map|b-plan-phase2/.test(key))return "systems";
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
  function learningResourcesForTask(id,text,kind){
    if(["review","plan","rev","buffer","rest"].includes(String(kind||""))||/\|(review|plan)$/.test(String(id||"")))return [];
    const category=taskCategory(id,text,kind),items=(R[category]||R.career).slice();
    if(category==="dsa"&&/^lc-/.test(String(id||""))){
      const title=String(text||"").replace(/^\s*\d+\.\s*/,"").slice(0,90);
      items[1]=search("Video giải bài LeetCode "+title+" bằng Java","NeetCode "+title+" solution Java LeetCode explanation","Ưu tiên video có giải thích pattern, complexity và code Java; thử tự giải trước khi xem.");
    }
    if(category==="codility"){
      const title=String(text||"").slice(0,80);
      items[0]=search("Video đúng bài Codility","Codility "+title+" Java solution walkthrough time complexity","Tìm đúng lesson theo title/task number; tránh xem lời giải khác lesson.");
    }
    return items.slice(0,2);
  }
  function escapeHtml(value){
    return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  }
  function learningResourcesHtml(id,text,kind){
    const items=learningResourcesForTask(id,text,kind);
    if(!items.length)return "";
    return '<div class="video-links"><span class="video-label">Video học</span>'+items.map(item=>{
      const tag=item.type==="playlist"?"Playlist":item.type==="search"?"Tìm video":"Video";
      return '<a class="video-link" href="'+escapeHtml(item.url)+'" target="_blank" rel="noopener noreferrer"><span class="video-kind">'+tag+'</span><strong>'+escapeHtml(item.title)+'</strong><small>'+escapeHtml(item.channel)+' · '+escapeHtml(item.why)+'</small></a>';
    }).join("")+'</div>';
  }
  root.learningResourcesForTask=learningResourcesForTask;
  root.learningResourcesHtml=learningResourcesHtml;
  root.learningResourceCategories=Object.keys(R);
})(typeof window!=="undefined"?window:globalThis);
