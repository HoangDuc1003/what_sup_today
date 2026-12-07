# Hôm nay làm gì – Lộ trình Backend (NAB 2026–2027)

Web tĩnh một file (`index.html`), không cần build, không cần backend. Tiến độ lưu bền trong trình duyệt bằng `localStorage`, không mất khi tải lại trang hay đóng/mở lại.

## Lộ trình v2 (từ T3 6/10/2026)

### Nhịp tập trung 4 task/tuần (từ T2 14/12/2026)

Theo báo cáo "Lộ trình học đòn bẩy fresher" (`FOCUS_START`, `FOCUS_TPL`), giữ tới hết lịch trừ kỳ OJT:

- **Thứ Hai–thứ Năm:** sáng học trên trường; chiều cầu nối 13:30 → **1 task backend chia 2 khối 90 phút** (khối A tự làm, khối B phá bằng test + proof + giải thích bằng tiếng Anh). Quá 2 khối thì dừng, phần còn lại thành task sau.
- **Tối:** NeetCode thứ Hai, Tư, Năm; Codility 1 lesson thứ Ba và thứ Sáu; 30 phút tiếng Anh mỗi tối; đóng ngày 20:45.
- **Thứ Sáu chiều:** buffer cho task dở. **Thứ Bảy sáng:** kiểm tra không AI (tuần chẵn là Codility timed set) + bài dạy lại bằng tiếng Anh, chiều nghỉ. **Chủ Nhật:** nghỉ, tối retro + re-baseline. Tết 4–10/2 vẫn nghỉ hẳn.

### Nhịp 2 task/ngày (5/12–13/12/2026)

1–4/12 chạy nhịp cũ 3–4 task/ngày và chỉ xong khoảng 20% số ô, nên từ 5/12 lịch thu nhỏ lại để ngày nào cũng xong được:

- **Thứ Hai–thứ Sáu:** 7:00–11:00 học trên trường. 13:30 **cầu nối** (trả lời câu của task hôm qua, không mở ghi chú) → 13:45–16:45 **2 khối sâu**, mỗi khối 1 task backend → 16:45 **ôn + vé ra** (tự giải thích task vừa xong, viết 2 câu hỏi cho ngày mai) → 19:15 **1 bài NeetCode** (Easy ≤ 30', Medium ≤ 60'). Thứ Năm tối 2 lesson Codility, thứ Tư tối 1 giờ tiếng Anh. Dừng cứng 21:15, không nhận task thứ 3.
- **Thứ Bảy:** checkpoint 20 câu trộn → bù nợ của tuần, hết nợ mới nhận 1 task → 1 bài DSA. **Chủ Nhật nghỉ hẳn. Tết 4–10/2/2027 nghỉ hẳn.**
- **Codility:** L14 (Binary search) lên trước L15–L17 và L11–L13; `b-final-oa` tự rơi sau lesson cuối.
- **Hiểu thật, không học vẹt:** các task lõi tới M2 có thêm vế "Hiểu thật" trong "Đạt khi": một câu dự đoán/giải thích phải trả lời được không nhìn note trước khi tích.
- **Thứ tự:** `b-fpt-starcamp` được kéo lên đầu hàng đợi từ 5/12; task P4 không còn chen giữa chuỗi tiên quyết (DI tự viết sau M0, Keycloak sau threat model); k6, flame graph, báo cáo hiệu năng và ghi chú AI usage (`w13-ai-usage`) đứng trước video/README v1.0.
- **Gợi ý:** bấm "Cắt task tuỳ chọn" để bỏ các task P4 còn lại (khôi phục được).

### Bổ sung 12/2026 theo báo cáo lộ trình

Thêm phần báo cáo "Lộ trình học đòn bẩy fresher" có mà lịch chưa có:

- **Gộp 14 task trùng** (`SUPERSEDED`): phần còn giá trị chép sang task đích (lambda vào stream-lab, Keycloak vào resource server, retry rules vào optimistic, metrics vào logging…). **Bỏ 16 task** (`RETIRED`): micro-benchmark, mutation testing trùng, tính năng preview, bài tập học thuật; month1-check, quiz-40, patch-weak, cheatsheet, b-debt được kiểm tra thứ Bảy, buffer thứ Sáu và retro Chủ Nhật thay. Cả hai vẫn xem được ở Lưu trữ kèm lý do.
- **Ưu tiên:** Terraform + deploy AWS qua OIDC lên P2 (mỗi việc gộp 2 task cũ); Banking 101 lên P2 và nêu đúng tên quy định VN; risk TDD lên P3 kèm step-up sinh trắc học; Kafka, SAA, Foundational miễn phí lên P3 ở Giai đoạn 2.
- **Task mới:** `w12-aws-student` (kéo lên đầu hàng đợi từ 6/12, rơi vào thứ Hai 7/12), `w16-alumni-nab`, `w16-profile`, `w16-ielts-diag`, `b-human-mock` (đứng ngay sau phần ledger), `b-java-lts`, `w13-ai-recon-explainer`, `w13-maker-checker`, `w13-iso20022`, `w16-oss-pr` (cuối hàng đợi); `p2-ojt-log`, `p2-ielts` ở Giai đoạn 2.
- **Thứ tự:** `QUEUE_AFTER` / `QUEUE_END` đổi thứ tự task v2; `b-final-oa` luôn đứng cuối.
- **Kỳ OJT** (ước lượng 10/5–29/8/2027, sửa `OJT_START` / `OJT_END` khi có lịch): DSA tối thứ Hai và thứ Tư, 1 task sáng thứ Bảy, không Codility. Lịch nối dài tới 31/12/2027.
- **Ôn:** thêm mốc +60 và +150 ngày. Thẻ Cách học thêm luật dùng AI và luật "cắt, không nhồi"; retro hỏi phần truy hồi được không cần trợ giúp.

### Bản cập nhật theo tiến độ 14/10/2026

`index.html` có sẵn bản tiến độ đã xuất ngày 14/10: 19 task backend, 29 bài LeetCode, 2 lesson Codility và 8 lượt ôn đã chấm. Tại ngày 14/10 có 6 thẻ ôn quá hạn; phần **Tiến độ hiện tại** tính lại các số này từ dữ liệu đang dùng, và chỉ ra task tiếp theo.

- Trình duyệt chưa lưu dữ liệu: tự nạp đầy đủ bản 14/10, gồm ngày hoàn thành, bằng chứng và lịch ôn.
- Trình duyệt có dữ liệu v2: giữ nguyên, kể cả việc đã bỏ tích; dữ liệu v1 vẫn được chuyển như trước. Muốn bổ sung bản 14/10, bấm **Gộp bản tiến độ 14/10/2026** trong **Sao lưu tiến độ**. Gộp dùng quy tắc việc đã làm thắng, nên có thể tích lại việc bạn đã bỏ tích.
- Giữ toàn bộ ID task. Tuần 9 học và test idempotency trước retry; hai bài concurrency nâng cao chuyển sang Tuần 10. Khởi tạo MiniPay với 4 module cốt lõi, phân biệt cửa sổ Stream theo số phần tử và theo thời gian, và bổ sung điều kiện giữ thứ tự / xử lý gửi lặp của outbox.
- Có **19 task tuỳ chọn P4/P5** chưa làm trong bản 14/10. Nút cắt luôn xuất hiện khi còn task tuỳ chọn; task đã cắt vẫn nằm trong Lưu trữ và có thể khôi phục. Ngày hoàn thành được tính từ lịch cuộn, ngày nghỉ và tiến độ thực tế.

Từ 6/10, nội dung từ Tuần 4 được làm lại theo chuẩn 2026 và theo các cổng tuyển của NAB (Codility, tiếng Anh, Java/JVM/DB):

- **Tuần 4–5:** Java Core III thành 3 sản phẩm (Stream lab, note HashMap, note JVM có 3 lệnh docker), Concurrency gồm 3 lab (race, deadlock chuyển tiền + virtual threads sau JEP 491, CompletableFuture).
- **Tuần 6–13:** MiniPay, một modular monolith (Java 25, Spring Boot 4.2, Spring Modulith). Mỗi tuần một mốc:
  - M0: khung dự án, CI.
  - M1: ledger kép bất biến.
  - M2: security, BOLA.
  - M3: chứng minh concurrency (10.000 lệnh / 64 virtual threads).
  - M4: idempotency, payment state machine, webhook HMAC.
  - M5: outbox → SQS (ElasticMQ), consumer idempotent, DLQ.
  - M6: AWS (Terraform, ECS, RDS, OIDC).
  - M7: observability, reconciliation.
- **Tuần 14–15:** tiếp tục lộ trình backend, DSA và tiếng Anh theo lịch cuộn.
- **Tuần 16 + tuần đệm:** M8 (k6, flame graph, JMH, PIT), CV, STAR, final mock, hỏi lịch OJT/StarCamp.
- **Thứ Bảy:** từ 1/12 học 7:00–11:00 (checkpoint + bù nợ); trước đó là Buffer, không nhận task mới.
- **DSA từ 6/10:** chỉ xếp bài Easy/Medium (Codility ra đề Easy–Medium), 1 bài/ngày, thứ Năm làm Codility lesson, thứ Bảy làm lại bài ☆. 20 bài Hard nằm trong Kho Hard (tuỳ chọn).

Lịch trước 6/10 giữ nguyên để xem lại. Task v1 chưa làm được gộp vào v2, vẫn xem được trong mục Lưu trữ.

## Lịch cuộn

Không cần dời lịch bằng tay. Áp dụng cho mọi ngày, kể cả trước 6/10.

- **Việc chưa làm của mọi ngày trước tự sang hôm nay, cũ nhất trước:** task backend, bài NeetCode và lesson Codility. Codility sang thứ Năm kế tiếp.
- **Task cũ trùng nội dung:** task v1 (Tuần 2–3) đã có nội dung trong task Tuần 4–5 không chen vào hàng đợi để khỏi học lặp; xem ở Lưu trữ, mỗi mục ghi rõ đã gộp vào task nào. Task cũ không trùng ("Bảng so sánh các Map + fail-fast") vẫn được đẩy lên.
- **Không dồn:** mỗi ngày chỉ nhận đủ số ô của ngày đó. Ví dụ hôm qua bỏ cả ngày thì hôm nay hiện việc của hôm qua, việc của hôm nay lùi sang mai, cả lịch lùi theo và **kéo dài qua 8/1 nếu cần** (Tuần 17, 18… "nối dài", tối đa tới 31/12/2027).
- **Đã tích là xong hẳn:** lưu theo id, không quay lại, không phải tích lại. Tích sớm task của ngày sau thì nó hiện ở hôm nay, ngày sau nhận task kế tiếp.
- **Ngày đã qua** hiện những gì đã làm hôm đó. Phần còn thiếu so với số ô vẫn tính vào bản đồ tiến độ và chuỗi ngày.
- **Ngày cần nghỉ:** nút "Nghỉ backend ngày …" / "Nghỉ tới hết CN" ở mục Hàng đợi. Ngày nghỉ không nhận việc mới, việc tự lùi, chuỗi ngày không đứt. Đặt trước được cho ngày tới bằng cách chọn ngày đó rồi bấm.
- **Mục Hàng đợi:**
  - Số task backend còn lại và ngày dự kiến hoàn thành theo nhịp học hiện tại.
  - "Rảnh thì làm trước" 5 task kế tiếp.
  - Nút cắt task tuỳ chọn (P4/P5) để rút ngắn lịch, có khôi phục.
  - Lưu trữ.

## Tính năng

- **Lịch từng ngày** theo khung giờ, tự đánh dấu khối "Đang diễn ra" / "Tiếp theo". Mỗi task backend có mức ưu tiên P1–P5, phần **Đạt khi** và nguồn tham khảo.
- **Bằng chứng khi tích:** tích task backend phải dán link (commit / PR / note) hoặc ghi lý do, kèm tối đa 2 câu hỏi ôn.
- **Ôn ngắt quãng:** tích xong, app xếp thẻ ôn ở +1 / +3 / +7 / +21 / +60 / +150 ngày. Mục "Ôn hôm nay" nằm ở đầu khối Backend, tối đa 5 thẻ/ngày, có ô giải thích từ trí nhớ và nút tự chấm 0–3. Chấm dưới 2 thì ôn lại hôm sau.
- **Retro Chủ nhật** (3 câu + số liệu tuần), **Ngày tối thiểu** (1 thẻ ôn + 1 bài DSA + 1 dòng ghi chú để giữ chuỗi ngày), bộ đếm Codility timed set và mock tiếng Anh.
- **Thẻ Cách học:** luật dùng AI, định nghĩa xong, nút sao chép prompt F2 (gia sư Socratic), F3 (mock interview NAB), F4 (review PR kiểu ngân hàng).
- Bố cục ngang cho PC, giao diện sáng / tối, hẹn giờ tập trung, ghi chú trong ngày, bản đồ tiến độ, phím tắt (`←` `→` `T` `F` `N` `D` `?`).

## Lưu trữ tiến độ

- Dữ liệu v2 nằm ở khoá `hoang-backend-tracker-v2`: `{schemaVersion: 2, done, at, proof, notes, shifts, cut, off, reviews, retro, mvd, archive}`. `at` là ngày tích, lịch cuộn dựa vào nó để biết việc nào làm hôm nào. `off` là các ngày nghỉ, `cut` là task đã cắt. Mọi thứ lưu theo **id cố định** của task (ví dụ `w05-deadlock-lab`), không theo vị trí, nên sửa nội dung không làm lệch tiến độ.
- Lần đầu mở bản v2, app tự chuyển dữ liệu từ khoá `hoang-backend-tracker-v1`. **Khoá v1 không bao giờ bị ghi đè**, đó chính là bản sao lưu; có nút "Tải bản sao lưu v1".
- Xuất file ra định dạng v2. Nhập được cả file v1 lẫn v2. Luật gộp: việc đã làm thắng, ghi chú nối lại không trùng, thẻ ôn và lần dời lịch hợp nhất theo id.
- Dữ liệu chỉ nằm trên thiết bị đó (không đồng bộ). Nên xuất file định kỳ.
- Hẹn giờ lưu ở `hoang-timer-v1`, giao diện ở `hoang-theme`.

**Rollback:** revert commit lộ trình v2 rồi deploy lại. Bản cũ vẫn đọc khoá v1 còn nguyên. Những gì tích sau khi lên v2 chỉ nằm trong khoá v2.

## Unified learning progress

Trang chính là một dashboard tối: **Vũ trụ kỹ năng** bên trái, **Lịch học trong ngày** bên phải, thanh HUD ở trên (cấp độ/XP, chuỗi ngày, việc hôm nay, tổng tiến độ, task kế tiếp).

- 15 module là 15 hành tinh quay trên 3 quỹ đạo quanh MiniPay; vòng sáng quanh hành tinh là % task bắt buộc đã xong. Dữ liệu module nằm ở `skill-data.js` (`NODES`, `NODE_TASKS`, `TOPIC_ID_RULES`).
- Bấm hành tinh (hoặc chip ở thanh dưới bản đồ): camera zoom vào, mỗi task bung ra thành một vệ tinh, màu theo nhánh chủ đề; vệ tinh đặc là đã xong. Bảng bên phải đổi sang task của hành tinh, chia theo nhánh, mỗi task có ngày lịch cuộn đã xếp. Esc hoặc ← để quay lại lịch.
- **Lịch đề xuất 7 ngày tới** đọc thẳng từ lịch cuộn. **Đào sâu** thêm 2 task chưa xếp hôm nay vào lịch hôm nay (task tự chọn, không đổi hàng đợi).
- Tích task ở đâu cũng là một trạng thái: XP cộng ngay (backend 40, Codility 30, LeetCode 25, thẻ ôn 5), hành tinh phát sóng sáng. Task đã gộp hoặc đã bỏ không tính trên hành tinh.
- Hàng đợi, nghỉ backend và cắt task tuỳ chọn ở mục **Hàng đợi · nghỉ backend · cắt task** cuối lịch.
- Tắt chuyển động trong hệ điều hành (reduced motion) thì hành tinh đứng yên, không có hiệu ứng.

Dữ liệu:

- `hoang-backend-tracker-v2` remains the primary storage key; existing task IDs and v2 fields are preserved.
- The same record also contains `skillGraph`, `planner.entries`, and a capped `activity` event log.
- Planet progress counts required task IDs from `skill-data.js`; optional tasks are shown separately.
- Skill mastery is stored separately from task completion; marking a node as mastered does not silently complete its TODOs.
- Completing or reopening a task in either page updates the canonical task state. The latest `task.completed` / `task.reopened` event resolves lifecycle conflicts during merge.
- The radial graph uses typed prerequisite, related, and applied-to-MiniPay edges. Expanding a node reveals TODOs and preserves the evidence requirement for backend tasks.
- Hybrid planner entries reference existing task IDs and appear below the selected day's timetable. They are additional items and do not alter the existing automatic queue or roll-forward behavior.
- The old `hoang-skill-universe-v1` localStorage key is read once when present and is never deleted. Its old graph-only Supabase row is imported into `skillGraph` on first cloud sync.

### Device sync

Local persistence works without a network connection. `skill-universe.html` is no longer shown; it only loads as a hidden frame when a Supabase config already exists in this browser, so existing sync keeps running. For PC ↔ iPhone sync, configure the existing Supabase project under **Skill Universe → Đồng bộ PC ↔ iPhone** and run the SQL shown there once. The current sync stores the whole unified v2 record in the existing `skill_universe_progress.progress` JSONB column. Use the same Supabase project and account on each device.

Sync runs when Skill Universe opens if a session is already authenticated, or when the user selects **Đồng bộ ngay**. Timetable edits are saved locally immediately and uploaded on the next Skill Universe sync. Never put a service-role key in the browser.

Legacy graph-only rows are accepted and migrated into `skillGraph`; the original legacy localStorage key and database rows are not deleted. Sync is explicit/foreground, not realtime or background.

## Test

Logic (chuyển v1 → v2, lịch cuộn, ngày nghỉ, lịch nối dài, DSA, thẻ ôn, gộp file) được test bằng Node, không cần cài gói nào:

```bash
node --test
```

Fixture `tests/fixtures/` gồm tiến độ v1 và bản xuất v2 ngày 14/10. Các kiểm tra bao gồm nạp bản có sẵn, giữ bộ nhớ cũ, bỏ tích rồi tải lại, và gộp bản xuất nhiều lần. Thư mục `tests/` không được deploy (`.vercelignore`).

## Chạy thử ở máy

Mở `index.html` bằng trình duyệt, hoặc chạy một web server tĩnh:

```bash
npx serve .
```

## Deploy lên Vercel

Repo nối với Vercel qua GitHub: mỗi lần push lên `main`, Vercel tự deploy (Framework Preset: Other, không có build command, output là thư mục gốc). Deploy tay bằng CLI:

```bash
npx vercel --prod
```

## Cấu trúc

| File | Vai trò |
|------|---------|
| `index.html` | Toàn bộ ứng dụng (HTML + CSS + JS trong một file) |
| `tests/` | Test logic bằng `node --test` |
| `vercel.json` | Cấu hình Vercel (clean URLs, cache) |
| `.vercelignore` | Không deploy thư mục test |


## Video learning and timetable time slots

- Mỗi task trên lịch ngày và bảng task của hành tinh hiển thị **Lộ trình video cho task** ngay bên dưới.
- **Bước 1** là video/playlist nền tảng đã chọn theo chủ đề và kênh; **Bước 2** là video thứ hai hoặc truy vấn YouTube tạo từ đúng tên task hiện tại để tìm phần code/demo sát hơn. Link tìm kiếm được ghi rõ, không giả làm link video cụ thể.
- Nguồn được ưu tiên theo chuyên môn: Oracle/Inside Java cho JVM và JDK; Java Brains và Coding with John cho Java; Dan Vega (Java Champion/Spring Developer Advocate) và Amigoscode cho Spring; Hussein Nasser cho PostgreSQL/backend; Confluent cho Outbox; Docker/AWS/Grafana cho công cụ tương ứng; ByteMonk cho Saga; Arpit Bhayani cho payment idempotency; DSA-pattern courses cho coding interviews.
- Với Java Core, Collections/Streams, Generics, JVM/GC, Concurrency, Spring Boot 4/Security/Testing, PostgreSQL, Idempotency/Saga, Outbox/SQS, Docker/AWS, Observability/Performance, DSA/Codility và interview, catalog phân loại dựa trên task ID **và** nội dung task, không chỉ dùng một link chung cho toàn bộ roadmap.
- Khung giờ nhiều task được tách thành các slot có **giờ bắt đầu, giờ kết thúc và số phút riêng** cho từng task. Đây là lớp hiển thị; không đổi capacity, thứ tự backlog, task ID, trạng thái hoàn thành, evidence hay kho tiến độ.
- Mỗi task đã có ID được ghim chủ đề trong `TASK_TOPIC` (rà 159 task, 12/2026); task kiểm tra không nhìn note, việc hành chính và nhật ký cá nhân không hiện video. Task hành chính/tài khoản (ví dụ `w12-aws-student`) trỏ tới **tài liệu chính thức** thay vì video. Video dài phải ghi mốc xem, mỗi khối ≤ 30'. Truy vấn Bước 2 chỉ lấy ý đầu của task (trước `;`/`:`), bỏ tên dự án/mã P và lọc video 4–20 phút.
- Video là hướng dẫn trước khi thực hành. Chỉ đánh dấu task hoàn thành khi đạt acceptance criteria/lab đã ghi trong task; xem video không tự động tính là xong.


### Public-access YouTube resource policy

- Do not link channel-member-only videos, paid-course previews, or playlists that contain gated masterclasses.
- The Java Collections/Streams Engineering Digest masterclass and its playlist were removed after a learner encountered a "members only" gate.
- Replacements: public Programming with Mosh Java Collections tutorial; the 13-part Cave of Programming Collections series via targeted YouTube search; public Coding with John Lambda tutorial; and a topic-specific Stream API search.
- When no exact free video can be confirmed, show a labelled YouTube search rather than implying that a particular video is freely accessible.
