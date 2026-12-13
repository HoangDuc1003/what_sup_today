# Hôm nay làm gì – Lộ trình Backend (NAB 2026–2027)

Web tĩnh (`index.html`), không cần build, không cần backend. Tiến độ lưu bền trong trình duyệt bằng `localStorage`, không mất khi tải lại trang hay đóng/mở lại.

## Lộ trình v2 (từ T3 6/10/2026)

### Nhịp tập trung 4 task/tuần (từ T2 14/12/2026)

Theo báo cáo "Lộ trình học đòn bẩy fresher" (`FOCUS_START`, `FOCUS_TPL`), giữ tới hết lịch trừ kỳ OJT:

- **Thứ Hai–thứ Năm:** sáng học trên trường; chiều cầu nối 13:30 → **1 task backend chia 2 khối 90 phút** (khối A tự làm, khối B phá bằng test + proof + giải thích bằng tiếng Anh). Quá 2 khối thì dừng, phần còn lại thành task sau.
- **Tối:** NeetCode thứ Hai, Tư, Năm (sau các bài nợ, mỗi nhóm làm trước 3 bài theo thứ tự nền tảng để sớm chạm đủ 13 nhóm, rồi mới quay lại phần còn lại); Codility 1 lesson thứ Ba và thứ Sáu; 30 phút tiếng Anh mỗi tối (có ô tích, 20 XP, như buổi dạy lại tiếng Anh sáng thứ Bảy); đóng ngày 20:45.
- **Thứ Sáu chiều:** buffer cho task dở. **Thứ Bảy sáng:** kiểm tra không AI (giải lại 2 bài LeetCode đã làm 2–6 tuần trước, app gợi ý tên bài; tuần chẵn là Codility timed set) + bài dạy lại bằng tiếng Anh, chiều nghỉ. **Chủ Nhật:** nghỉ, tối retro + re-baseline. Tết 4–10/2 vẫn nghỉ hẳn.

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
- **Task mới:** `w12-aws-student` (kéo lên đầu hàng đợi từ 6/12, rơi vào thứ Hai 7/12), `w16-alumni-nab`, `w16-profile`, `w16-ielts-diag`, `b-human-mock` (đứng ngay sau phần ledger), `b-java-lts`, `w13-ai-recon-explainer`, `w13-maker-checker`, `w13-iso20022` (chỉ ánh xạ 1 mẫu pacs.008), `w16-oss-pr` (cuối hàng đợi, tuỳ chọn P4); `p2-ojt-log`, `p2-ielts` ở Giai đoạn 2.
- **Thứ tự:** `QUEUE_AFTER` / `QUEUE_END` đổi thứ tự task v2; `b-final-oa` luôn đứng cuối.
- **Kỳ OJT** (ước lượng 10/5–29/8/2027, sửa `OJT_START` / `OJT_END` khi có lịch): DSA tối thứ Hai và thứ Tư, 1 task sáng thứ Bảy, không Codility. Lịch nối dài tới 31/12/2027.
- **Ôn:** thêm mốc +60 và +150 ngày. Thẻ Cách học thêm luật dùng AI và luật "cắt, không nhồi"; retro hỏi phần truy hồi được không cần trợ giúp.

### Đo hiệu quả (baseline từ bản xuất thật 14/10/2026)

Chạy `weekStats` của app trên `tests/fixtures/tien-do-v2-2026-10-14.json`:

| Tuần (thứ Hai) | Ngày có học | Backend | DSA | Thẻ nhớ chắc / đã chấm |
|---|---|---|---|---|
| 7/9 | 3/7 | 5/5 | 3/3 | 0/0 |
| 14/9 | 7/7 | 10/10 | 11/11 | 0/0 |
| 21/9 | 6/7 | 4/10 | 9/11 | 0/0 |
| 28/9 | 3/7 | 0/10 | 6/11 | 0/0 |
| 5/10 | 3/7 | 0/9 | 2/9 | 8/8 |

Tới 14/10 có 14 thẻ đến hạn, 4 thẻ được chấm đúng hạn; lần tích cuối là 9/10. Mục tiêu x10 đo được: **thẻ nhớ chắc mỗi tuần** từ trung bình 1,6 (8 thẻ / 5 tuần) lên 16, và **ngày có học** ≥ 5/7 trong 4 tuần liền. Dòng số liệu của retro Chủ nhật in hai số này cùng số của tuần trước. Bản xuất mới (nút Xuất) chạy lại được bằng cách thay đường dẫn fixture.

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

## Chế độ NAB / NVIDIA và nhịp Hardcore (từ 10/12/2026)

Hai nút ở thanh trên cùng: **Chế độ** (NAB | NVIDIA) và **Nhịp** (Chuẩn | Hardcore). Lựa chọn lưu trong dữ liệu v2 (`mode`, `intensity` cùng dấu thời gian `modeAt`, `intensityAt`); khi gộp hai bản, bên có dấu thời gian mới hơn thắng.

- **NAB** (mặc định): lộ trình backend Java như trên.
- **NVIDIA** có 75 task nv- và 58 drill oa- trong bản đồ. Luyện chính: C++ — ngôn ngữ OA thực tế: chưa xác nhận. JD Software Engineering & AI/ML yêu cầu viết và debug Python. Giữ Python trong sprint. Các quy tắc nhịp dài hạn dưới đây áp dụng ngoài cửa sổ luyện ngắn.
- Chuyển chế độ **không xoá và không đổi** tiến độ của chế độ kia; ngày đã qua vẫn hiện việc đã làm; quay lại NAB thì hàng đợi NAB y nguyên.
- **Hardcore** áp dụng từ 10/12/2026 (hoặc từ ngày bật nếu muộn hơn); ngày trước đó giữ lịch cũ:

| Loại ngày | Task sâu | DSA | Drill 45' |
|---|---|---|---|
| Không lên lớp (14/12 tới hết 3/1), T2–T6 | 2 (4 khối 90') | 1 bài NeetCode tối | 1 (11:00) |
| Đi học (từ 4/1/2027 ước lượng) | 1 | T2, T4, T5 | T3, T6 |
| Thứ Bảy | 1 | 0 | 0 |
| Chủ Nhật, ngày lễ, Tết, ngày đánh dấu nghỉ, kỳ OJT | giữ như nhịp Chuẩn hoặc 0 | | |

- **Chế độ NVIDIA có thêm ô drill (từ 9/12/2026, chỉ cho ngày từ hôm nay trở đi):** ngày đi học NeetCode T2 và T5, OA drill T3, T4, T6; tối thứ Bảy thêm 1 drill 60' (19:15–20:15, sau đó 1 giờ tuỳ chọn, ví dụ Codeforces virtual contest). Nhịp Chuẩn cũng nhận thứ Tư và thứ Bảy từ 14/12. Tổng 4 drill mỗi tuần trong kỳ đi học (trước đó 2). Ô drill ngày không lên lớp dài 60' (11:00–12:00, nghỉ trưa còn 12:00–13:30) để vừa đề mock 60'; mọi ô drill NVIDIA đều ≥ 60' và có test khoá điều này. Chế độ NAB và ngày đã qua giữ nguyên từng khối giờ (đã so sánh 395 ngày, hai nhịp).

- **Đo và gợi ý đổi nhịp (không tự đổi):** retro Chủ Nhật có dòng "Hoàn thành tuần" (task sâu đã tích trên sức chứa). Hardcore mà 2 tuần liền dưới 60% thì gợi ý về Chuẩn; Chuẩn mà 2 tuần liền từ 85% thì gợi ý lên Hardcore; nút gợi ý đổi bằng một cú bấm, app không tự chuyển.
- **Quy tắc OA.** Chỉ form Spring System Software 2027 nêu 60 phút HackerRank. Chưa xác nhận ngày giờ, tỷ lệ coding/MCQ, số câu, cách tính hoặc trừ điểm và ngôn ngữ từng câu. Khi có thư mời, làm theo quy chế của lượt đó. Summer AI Agent Platform là đợt riêng.
- **Phải chỉnh khi biết thêm** (hằng số trong `index.html`): `SEM5_START` (ước lượng 4/1/2027, chưa có lịch FPTU; ngày thi thì đánh dấu nghỉ bằng nút nghỉ), `NV_OA_DATE` (điền ngày OA thì HUD đếm ngược).
- **Khoá kế hoạch:** hướng NVIDIA được khoá tới 31/3/2027; nội dung chỉ đổi ở buổi rà soát Chủ Nhật đầu tháng (3/1, 14/2, 7/3, 4/4). Việc muốn đổi giữa tháng thì ghi lý do vào mục này.
  - **13/12/2026 · đổi giữa tháng có chủ đích theo yêu cầu của Hoàng.** Ưu tiên C++ để tập trung vào tốc độ, tính đúng và nộp bài. Giữ Python cho JD. Thay bài đơn bằng bộ kín nhiều câu, cắt khối dịch tám bài và lab dài khỏi phần còn lại, giữ ID, dữ liệu và lịch NAB. Cách chấm và ngôn ngữ của OA chưa có xác nhận.
  - **9/12/2026, đổi giữa tháng theo yêu cầu của người học (đã nhắc khoá kế hoạch 1 lần):** thêm 10 task `nv-` (`nv-complexity-limits`, `nv-dsa-patterns`, `nv-regex-text`, `nv-sql-window`, `nv-shell-scripting`, `nv-weak-review-1/2/3`, `nv-fastapi-service`, `nv-ml-pipeline`) và 27 drill `oa-32` … `oa-58`, vì 31 drill và khoảng 4 mock quá mỏng cho một OA 60 phút chấm theo lượng luyện bấm giờ. Không đổi, xoá hay đánh lại id cũ; thứ tự task cũ giữ nguyên, chỉ chèn task mới vào giữa; drill được xếp lại để mock A, mock B và mock tổng duyệt đến sớm. Hardcore hết hàng đợi `nv-` vào 23/2/2027 (trước đó 11/2), Chuẩn vào 14/4. Với sức chứa cũ, hàng đợi drill sẽ tràn qua kỳ OJT (Hardcore xong 28/9/2027, Chuẩn xong 26/10/2027) vì từ 4/1 chỉ còn 2 ô drill mỗi tuần, nên cùng ngày người học đồng ý tăng ô drill (xem mục "Chế độ NVIDIA có thêm ô drill" ở trên): drill xong 19/3/2027 (Hardcore) và 30/3/2027 (Chuẩn). Cái giá là NeetCode giảm từ 3 xuống 2 bài mỗi tuần ở kỳ đi học nên xong muộn hơn khoảng 2 tháng (tháng 10–11/2027); bù lại 14 bộ DSA theo chủ đề trong drill (28 bài) cũng là luyện DSA bấm giờ.
  - **10/12/2026** Người học đề nghị đổi ngôn ngữ luyện bấm giờ từ Python sang C++ theo thế mạnh tự báo cáo. Đính chính ngày 13/12 về ngôn ngữ thi và yêu cầu JD. Lịch sử thay đổi ngày 10/12 được giữ dưới đây.
    - **Thêm** `nv-cpp-oa-toolkit` (P1) ngay sau `nv-py-oa-toolkit`; giữ các proof Python có sẵn.
    - **Chuyển sang C++:** `nv-complexity-limits`, `nv-dsa-patterns`, `nv-ds-c`, `nv-bits`, `nv-os-sync`; `nv-regex-text` thành parse chuỗi bằng C++. 14 bộ DSA (`oa-32` … `oa-45`), bộ bấm giờ `oa-26`/`oa-27`, mock `oa-13`/`oa-46`/`oa-48` cũng chuyển sang C++. `oa-31` (chứng chỉ Python Basic) thành bộ bấm giờ C 60' bằng C++. `oa-18`, `oa-57` hỏi C/C++ thay Python.
    - **Xếp lại NV0:** C++, DSA, thao tác bit, OS, C/C++, cache lên trước. `nv-py-semantics`, `nv-py-concurrency`, `nv-ml-basics`, `nv-pytest`, `nv-sql-basics` xuống cuối NV0 với P3, `nv-sql-window` xuống P4.
    - **Drill:** `oa-48` (mock C++) lên P1 và đứng trước mock tổng duyệt. `oa-23`, `oa-51` (MCQ Python) xuống P3 và lùi sau `oa-47`. Có thể nâng lại `oa-23`, `oa-51` nếu `nv-oa-debrief` cho thấy OA hỏi Python.
    - **Thành tuỳ chọn** (nút "Cắt task tuỳ chọn" cắt được): `nv-fastapi-service`, `nv-eval-harness`, `nv-docker-basics` (P4); `nv-agent-basics`, `nv-vision-basics`, `nv-ml-pipeline` (P5).
    - **Lên ưu tiên:** `nv-c-ub`, `nv-cpp-core`, `nv-threads-classic` lên P1; `nv-c-memory`, `nv-linux-tools`, `nv-c-from-scratch`, `oa-02`, `oa-11` lên P2.
    - **Giữ Python** cho REST (`nv-http-rest`, `oa-25`, `oa-53`) vì chưa rõ OA có câu REST, và cho harness benchmark N-Body ở NV1.
    - CV, mock phỏng vấn, pha NV0/NV1 và khối DSA hằng ngày ghi C++ trước.
    - Không đổi, xoá hay đánh lại id. Nếu chưa cắt task nào, Hardcore hết hàng đợi `nv-` vào 26/2/2027 (trước đó 25/2), Chuẩn vào 20/4. Drill vẫn xong 19/3 (Hardcore) và 30/3 (Chuẩn).

## NVIDIA · 13–25/12/2026

Chọn **NVIDIA** ở thanh trên. Lịch lấy ngày của máy và bản ghi v2 trên thiết bị, không khởi động lại ngày 12. Bấm **Bắt đầu** trên dòng đầu còn mở, chọn câu sau khi đồng hồ chạy. Quay lại cùng dòng để lưu. Giữ bản nộp đầu trong file riêng. Hỗ trợ, bài làm lại và kết quả sau chữa được ghi riêng. Thời lượng gồm cả đọc, test và ghi kết quả. Chỉ dùng bài công khai để luyện. Không dùng AI, gợi ý, Editorial hoặc Discussions trong lượt đo.

| Ngày tháng 12 | Buổi dự kiến nếu chưa có kết quả |
|---|---|
| CN 13 | 09:00 C++ 2 câu 45′ + chữa 15′, 14:00 STL và lỗi C++ 60′, 18:00 Python 60′ |
| 14, 18, 21 | 19:15 C++ 45′ + 15′ chữa. Chọn theo lỗi đã ghi, DP chỉ khi có bằng chứng |
| 15, 19, 22 | 19:15 đọc C/C++, đồng thời hoặc bit 30′, 19:45 Python 30′ |
| 16 và 23 | 19:15 thi thử nội bộ S và L, mỗi phiên 60′ riêng |
| 17 và 24 | 19:15 chữa phiên trước 20′ + 35′ thử C++ trên biến thể + 5′ proof |
| CN 20 | 09:00 thi thử M 60′, 14:00 chữa 20′ + 35′ kiểm tra chi phí + 5′ proof, 18:00 Python 60′ |
| 25 | 19:15 ôn lỗi nhẹ tối đa 60′. Nếu còn 24 giờ đến OA, bỏ mock và chỉ khởi động ngắn, rà lỗi, kiểm tra thiết bị và ngủ đủ. |

Ngân sách 11 × 60 + 2 × 180 = **1.020 phút**, tối đa 810′ cho C++/OA và 210′ Python. Tỷ lệ phân bổ xấp xỉ 80/20 do người học chọn. Không cộng lịch Hardcore, NeetCode, dự án, thẻ hay tài liệu lên trên. Bỏ ngày nghỉ, không học bù. Sau cửa sổ này lịch dài hạn tự trở lại. Không mặc định 25/12 là ngày thi. Lab đồng bộ dài, CUDA, FastAPI, Docker, SQL và shell nâng cao, RAG, fine-tuning cùng portfolio còn trong bản đồ, để sau OA. Mốc hoàn thành dài hạn bên dưới là lịch sử tại ngày ghi.

Chỉ tiêu luyện tập nội bộ S 2/2, M và L ít nhất 2/3 AC. Ba bộ khác nhau. Xem hai lần liên tiếp, kiểm tra lỗi lặp, 5′ rà nộp và giải thích sau chữa. Không coi một lượt là đủ. Không có điểm chuẩn NVIDIA hay xác suất suy từ điểm này. Khi chữa mock, chọn câu cần kiểm lại để nhận một bài mới cùng nhóm trong khối 35′. Khối 5′ cuối dành cho bằng chứng. Mỗi drill DSA trong sprint dùng một bài 45′ và 15′ chữa. Hai bài Python `oa-23` và `oa-51` chuyển từ MCQ sang viết và kiểm tra mã.

Trong **Nhật ký lỗi**, chỉ dùng lượt C++ mới L0 để so lỗi. So hai nhóm liên tiếp cùng số lượt, tối đa ba lượt mỗi nhóm. Đối chiếu độ khó trước khi kết luận. Mốc chưa đo để trống. Chọn kết quả qua test tại máy riêng với AC trên nền tảng. Tự ghi bằng chứng, app không truy cập tài khoản HackerRank. Dữ liệu hrSprint là trường tùy chọn của bản v2, dùng chung xuất, nhập và đồng bộ nếu đã cấu hình. Không dán nội dung đánh giá thật hoặc thông tin bí mật.

- [HackerRank · Frequently Asked Questions During the Test](https://candidatesupport.hackerrank.com/articles/2859650598-frequently-asked-questions-during-the-test) (kiểm tra 13/12/2026) cho biết bên tuyển dụng bật ngôn ngữ từng câu. Nếu được dùng C++ thì tiếp tục, nếu chỉ Python thì chuyển các mẫu đã hiểu sang Python và đo lại, nếu khác nhau thì theo từng phần.
- [Form Spring VRDC của trường](https://forms.gle/ok512zgaREKeZhEA8) (đối chiếu 12/12) chấp nhận năm 2028 cho đợt đó. [Trải nghiệm LeetCode 18/11/2024](https://leetcode.com/discuss/post/6058309/nvidia-system-se-intern-oa-by-anonymous_-he1f/) và [phỏng vấn Aruj Mishra 13/07/2025](https://medium.com/@swgiitkgp/foresight-2025-internship-at-nvidia-graphics-pvt-ltd-aruj-mishra-f5d9206ee08e) chỉ cung cấp bối cảnh về C/C++ ở đợt khác. Không áp dụng cho Việt Nam 2027.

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
- **Ôn ngắt quãng:** tích xong, app xếp thẻ ôn ở +1 / +3 / +7 / +21 / +60 / +150 ngày. Thẻ **Ôn nhanh** nằm ở đầu "Lịch học trong ngày" (chỉ hiện ở hôm nay), gập thành 1 dòng (tự mở trong khối Cầu nối), hiện từng thẻ một, 5 thẻ/ngày (ngày có khối “Ôn thẻ 20 phút” là 10) tính theo số thẻ đã chấm trong ngày (đủ thì hiện “xong ✓” và nút tuỳ chọn **Ôn thêm 3 thẻ**), không phải gõ chữ: đọc câu hỏi (câu ôn bạn viết khi tích; nếu không có thì vế "Ôn:" hoặc "Hiểu thật" của Đạt khi), nói thành tiếng câu trả lời, mở "Nói thành tiếng xong mới mở: đối chiếu rồi chấm", so với đáp án rồi bấm **Quên / Mơ hồ / Nhớ chắc** (nút chấm nằm trong phần đối chiếu, kèm tiêu chí). Quên thì thẻ quay lại ngày mai; Mơ hồ giữ mốc, gặp lại sau đúng khoảng cách của mốc đó; Nhớ chắc thì sang mốc kế. Thẻ ôn lại ra trước, sau đó là thẻ trễ nhiều nhất so với khoảng cách mốc của nó; task hành chính (CV, đăng ký, mock, tag release…) không sinh thẻ.
- **Retro Chủ nhật** (3 câu + số liệu tuần: số ngày có học, backend, DSA, tiếng Anh, số thẻ nhớ chắc trên số thẻ đã chấm, kèm số ngày có học và số thẻ nhớ chắc của tuần trước để so; hiện trong thẻ Hôm nay vào tối Chủ Nhật), **Chuỗi ngày** đếm buổi xong hết backend; mỗi tuần được lỡ 1 buổi, lỡ 2 buổi học liền mới đứt. **Ngày tối thiểu** (1 thẻ ôn nếu có thẻ đến hạn + 1 bài DSA + 1 dòng ghi chú, đủ 3 điều kiện là tự tính) giữ chuỗi nhưng không cộng ngày; chỉ hiện khi đã qua khối backend cuối mà việc backend của ngày chưa xong), bộ đếm Codility timed set và mock tiếng Anh.
- **Dòng “Bây giờ”** ngay dưới thẻ Hôm nay: việc nên làm lúc này (việc backend còn sót của khối trước làm trước, khớp “Task kế tiếp” trên HUD; bấm ô HUD thì lịch cuộn tới đúng dòng task) và nút **▶ Bắt đầu** hẹn giờ đúng số phút còn lại của khối. Khi thẻ Ôn nhanh đang mở (tự mở trong khối Cầu nối) mà chưa bấm giờ, dòng này ẩn: thẻ ôn là việc lúc đó, và task đầu tiên vẫn nằm trong màn hình đầu. Hết khối học thì chỉ gợi ý khối kế tiếp; từ giờ wind-down (21:15) dòng này nhắc tắt màn hình, việc chưa xong tự sang ngày mai. Dưới đó là dòng đầu của ghi chú gần nhất (“Lần trước bạn ghi…”), nên dòng 1 của Ghi chú ngày là việc đầu tiên lần sau; trong khối Đóng ngày có nút **Ghi việc đầu tiên lần sau**. **Ghi chú ngày** và **Cách học · luật dùng AI · prompt dùng sẵn** (F2 gia sư Socratic, F3 mock interview NAB, F4 review PR kiểu ngân hàng, F5 chấm bài tự giải thích, F6 săn lỗi gài sẵn) là hai ngăn kéo cuối lịch.
- Hộp **Cách làm bài này** của mỗi task có nút **Sao chép prompt gia sư cho task này**: chưa tích thì là gia sư Socratic, đã tích thì là người kiểm tra dùng chính câu hỏi ôn của bạn. App chỉ chép chữ vào clipboard, không gọi AI và không cần API key. Phần **Cách học** có thêm nút **Sao chép gói ôn 7 ngày (F5)**: câu hỏi của mọi task đã tích 7 ngày qua, để AI hỏi xáo trộn từng câu và chấm câu trả lời tiếng Anh (dùng sau buổi dạy lại thứ Bảy).
- Bố cục ngang cho PC, giao diện sáng / tối, hẹn giờ tập trung, ghi chú trong ngày, bản đồ tiến độ, phím tắt (`←` `→` `T` `F` `N` `D` `?`).

## Lưu trữ tiến độ

- Dữ liệu v2 nằm ở khoá `hoang-backend-tracker-v2`: `{schemaVersion: 2, mode, modeAt, intensity, intensityAt, done, at, proof, notes, shifts, cut, off, reviews, retro, mvd, archive}`. `at` là ngày tích, lịch cuộn dựa vào nó để biết việc nào làm hôm nào. `off` là các ngày nghỉ, `cut` là task đã cắt. Mọi thứ lưu theo **id cố định** của task (ví dụ `w05-deadlock-lab`), không theo vị trí, nên sửa nội dung không làm lệch tiến độ.
- Lần đầu mở bản v2, app tự chuyển dữ liệu từ khoá `hoang-backend-tracker-v1`. **Khoá v1 không bao giờ bị ghi đè**, đó chính là bản sao lưu; có nút "Tải bản sao lưu v1".
- Xuất file ra định dạng v2. Nhập được cả file v1 lẫn v2. Luật gộp: việc đã làm thắng, ghi chú nối lại không trùng, thẻ ôn và lần dời lịch hợp nhất theo id.
- Dữ liệu chỉ nằm trên thiết bị đó (không đồng bộ). Nên xuất file định kỳ.
- Hẹn giờ lưu ở `hoang-timer-v1`, giao diện ở `hoang-theme`.

**Rollback:** revert commit lộ trình v2 rồi deploy lại. Bản cũ vẫn đọc khoá v1 còn nguyên. Những gì tích sau khi lên v2 chỉ nằm trong khoá v2.

## Unified learning progress

Trang chính là một dashboard tối: **Vũ trụ kỹ năng** bên trái, **Lịch học trong ngày** bên phải, thanh HUD ở trên (cấp độ/XP, chuỗi ngày, task backend tuần này, tổng tiến độ, task kế tiếp).

- 15 module là 15 hành tinh quay trên 3 quỹ đạo quanh MiniPay; vòng sáng quanh hành tinh là % task bắt buộc đã xong. Dữ liệu module nằm ở `skill-data.js` (`NODES`, `NODE_TASKS`, `TOPIC_ID_RULES`).
- Bấm hành tinh (hoặc chip ở thanh dưới bản đồ): camera zoom vào, mỗi task bung ra thành một vệ tinh, màu theo nhánh chủ đề; vệ tinh đặc là đã xong. Bảng bên phải đổi sang task của hành tinh, chia theo nhánh, mỗi task có ngày lịch cuộn đã xếp. Esc hoặc ← để quay lại lịch.
- **Lịch đề xuất 7 ngày tới** đọc thẳng từ lịch cuộn. **Đào sâu** thêm 2 task chưa xếp hôm nay vào lịch hôm nay (task tự chọn, không đổi hàng đợi). Nút **Đào sâu** và **Học thêm hôm nay** chỉ hiện khi backend hôm nay đã xong và trước 21:15.
- Tích task ở đâu cũng là một trạng thái: XP cộng ngay (backend 40, Codility 30, LeetCode 25, tiếng Anh 20, thẻ ôn 5), hành tinh phát sóng sáng. Task đã gộp hoặc đã bỏ không tính trên hành tinh.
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
- Video gập dưới task. Với LeetCode và Codility, nhãn là “Kẹt quá giờ? Xem video lời giải”: tự làm trước, quá giờ mới xem.
- Khung giờ nhiều task được tách thành các slot có **giờ bắt đầu, giờ kết thúc và số phút riêng** cho từng task. Đây là lớp hiển thị; không đổi capacity, thứ tự backlog, task ID, trạng thái hoàn thành, evidence hay kho tiến độ.
- Mỗi task đã có ID được ghim chủ đề trong `TASK_TOPIC` (rà 159 task, 12/2026); task kiểm tra không nhìn note, việc hành chính và nhật ký cá nhân không hiện video. Task hành chính/tài khoản (ví dụ `w12-aws-student`) trỏ tới **tài liệu chính thức** thay vì video. Video dài phải ghi mốc xem, mỗi khối ≤ 30'. Truy vấn Bước 2 chỉ lấy ý đầu của task (trước `;`/`:`), bỏ tên dự án/mã P và lọc video 4–20 phút.
- Video là hướng dẫn trước khi thực hành. Chỉ đánh dấu task hoàn thành khi đạt acceptance criteria/lab đã ghi trong task; xem video không tự động tính là xong.


### Public-access YouTube resource policy

- Do not link channel-member-only videos, paid-course previews, or playlists that contain gated masterclasses.
- The Java Collections/Streams Engineering Digest masterclass and its playlist were removed after a learner encountered a "members only" gate.
- Replacements: public Programming with Mosh Java Collections tutorial; the 13-part Cave of Programming Collections series via targeted YouTube search; public Coding with John Lambda tutorial; and a topic-specific Stream API search.
- 2026-12-08: `-qNSXK7s7_w` (indexing) turned out to be members-only and was replaced, the one-minute N+1 Short was replaced as the main JPA video, and Resource Server/JWT tasks got their own `oauth` topic. The replacements were checked on the watch page, because oEmbed also answers 200 for members-only videos.
- When no exact free video can be confirmed, show a labelled YouTube search rather than implying that a particular video is freely accessible.
