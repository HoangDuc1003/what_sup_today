# Hôm nay làm gì · NVIDIA Hardcore

Web tĩnh (`index.html`), không cần build, không cần backend. Tiến độ lưu bền trong trình duyệt bằng `localStorage`, không mất khi tải lại trang hay đóng/mở lại.

Ứng dụng mở thẳng vào **NVIDIA · Hardcore**. [Lịch V3 từ 13 đến 25/12](#ngân-sách-và-cách-áp-dụng) gồm 35 giờ chính và 3 giờ tự chọn nếu bắt đầu từ đầu. [Báo cáo kiểm tra nội dung](reports/oa-coverage.md) tách kết quả chương trình khỏi điểm do người học tự làm. Để so lịch điện thoại với máy tính, xem [Đồng bộ thiết bị](#đồng-bộ-thiết-bị).

## Lộ trình v2 cũ và lịch sử NAB (từ T3 6/10/2026)

Những mục dưới đây giải thích dữ liệu đã có trước khi chuyển hẳn sang NVIDIA. Lịch hiện hành nằm ở [NVIDIA Hardcore](#nvidia-hardcore).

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

## NVIDIA Hardcore

Khi mở ứng dụng, nhập JSON, khôi phục bản sao lưu hoặc nhận dữ liệu thiết bị khác, lịch hiển thị luôn là NVIDIA · Hardcore. Đã bỏ cả hai nút chuyển và gợi ý đổi nhịp ở cuối tuần. Giữ ID, lịch sử NAB, bằng chứng, ghi chú và các phiên đã bắt đầu.

- **NVIDIA** có 81 task nv- và 69 drill oa- trong bản đồ (giữ toàn bộ 75 task và 58 drill cũ). Luyện chính: C++ — ngôn ngữ OA thực tế: chưa xác nhận. JD Software Engineering & AI/ML yêu cầu viết và debug Python. Giữ Python trong sprint. Các quy tắc nhịp dài hạn dưới đây áp dụng ngoài cửa sổ luyện ngắn.
- Mốc Hardcore của NVIDIA là 10/12/2026 trên mọi máy. Các ngày trong sprint 13–25/12 dùng lịch riêng. Sau đó, trước khi có lịch học kỳ mới, mỗi ngày tự học từ thứ Hai đến thứ Sáu có hai task sâu, một bài DSA và một drill 60 phút.
- Ngày lên lớp có một task sâu. Thứ Hai và thứ Năm làm NeetCode. Thứ Ba, Tư, Sáu có drill OA. Thứ Bảy có một task và một drill buổi tối. Chủ Nhật, ngày lễ và ngày đánh dấu nghỉ không nhận việc mới. Kỳ OJT giữ lịch riêng.
- Retro vẫn tính tỷ lệ hoàn thành tuần. Khi hai tuần liên tục dưới 60%, ưu tiên chữa lỗi và bỏ qua phần tự chọn.

- **Phải chỉnh khi biết thêm** (hằng số trong `index.html`): `SEM5_START` (ước lượng 4/1/2027, chưa có lịch FPTU; ngày thi thì đánh dấu nghỉ bằng nút nghỉ), `NV_OA_DATE` (điền ngày OA thì HUD đếm ngược).
- **Khoá kế hoạch:** hướng NVIDIA được khoá tới 31/3/2027; nội dung chỉ đổi ở buổi rà soát Chủ Nhật đầu tháng (3/1, 14/2, 7/3, 4/4). Việc muốn đổi giữa tháng thì ghi lý do vào mục này.
  - **14/12/2026 · V3 theo yêu cầu của Hoàng.** Tách bài luyện khỏi bằng chứng đề độc lập, giữ lịch sử và tăng thực hành chuyển giao. Áp dụng V3 cho ngày 14–24/12 chưa bắt đầu. Ngày 25 vẫn ôn 120 phút.
  - **13/12/2026 · Roadmap và bài học theo yêu cầu tiếp tục nghiên cứu của Hoàng.** Thêm bản xem đủ 13 ngày, đọc trực tiếp lịch sprint và nhật ký hiện có; giữ 34 giờ chính, 4 giờ tùy chọn, task ID và ngày đã bắt đầu. Bổ sung mục tiêu, kiến thức tiên quyết, bài tự kiểm và tài liệu gốc. Khối 13/12 dành 20 phút C++ + 10 phút xác suất; khối 14/12 dành 20 phút bộ nhớ + 10 phút SQL. Việc sửa ứng dụng/kiểm thử không tính vào giờ học. Không dùng điểm của chương trình mô phỏng làm năng lực hay xác suất đỗ của người học; xem [báo cáo triển khai](reports/2026-12-13-oa-roadmap.md).
  - **13/12/2026 · Luyện theo lỗi và đo từng đề.** Lịch gồm 34 giờ chính và 4 giờ tùy chọn, 5 mock có chữa và Python mỗi ngày. Hai mock hỗn hợp phỏng theo tường thuật năm 2024 và 2025. Mục tiêu trên 80% là do người học chọn. Sau sprint, dùng một dự án Agent Run Comparison cho hướng Summer JR2031453.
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

## NVIDIA · Sprint tăng cường 13–25/12/2026

Chọn **NVIDIA** ở thanh trên. Lịch lấy ngày của máy và bản ghi v2 trên thiết bị, không khởi động lại ngày 12. Bấm **Bắt đầu** trên dòng đầu còn mở, chỉ mở đề sau khi đồng hồ chạy. Giữ bản nộp đầu trong file riêng. Mức hỗ trợ, bài làm lại và kết quả sau chữa được ghi riêng. Thời lượng dưới đây đã gồm đọc, làm, kiểm thử và chữa. Chỉ dùng bài công khai; trong lượt đo không dùng AI, gợi ý, Editorial hoặc Discussions.

### Audit Pareto · kiểm soát chất lượng đo

[Audit vòng 2 theo 11 góc độ](reports/2026-12-14-pareto-audit.md): chỉ chọn chủ đề khi có ghi nhận cụ thể, phân biệt phút đã đo/chưa đo, không suy ra tiến bộ từ bài quen, đồng bộ pha đồng hồ và thêm nút ghi phút nộp/AC. Chốt tất cả lượt đang mở trước khi đọc lời giải cũ; lịch cũ và dữ liệu vẫn giữ nguyên.

### Luyện tối ưu theo bằng chứng

Mở **Chế độ luyện tối ưu** để xem số lần tự giải, thời gian viết và biên dịch, lỗi, các lần nhớ lại và bài biến thể. Dấu gạch ngang biểu thị thiếu dữ liệu. [Thống kê](hr-evidence.js) tổng hợp từ lượt đã ghi. [Bài học V3](hr-training.js) cung cấp 7 cặp cách giải, bài viết C++ từ trang trắng và 12 mốc cho dự án Agent Run Comparison. Cả hai thiết bị dùng ngày Việt Nam.

**Đề riêng** dùng phiếu mở và chấm có chữ ký. [Công cụ giám khảo](tests/examiner/session.mjs) chạy trên máy riêng. [Test giao thức](tests/v3.test.mjs) minh họa cấu trúc dữ liệu bằng tình huống giả. Giám khảo dùng thư mục ngoài repo, giữ kín khóa, đáp án và bản nộp. Thứ tự lệnh là init, freeze, open, all (hoặc choice rồi code nếu khóa phần), grade. Chỉ gửi bản đề đã lọc và phiếu mở, sau đó gửi phiếu chấm. Giám khảo chạy mã ở môi trường riêng và cung cấp kết quả từng test. Công cụ không tự chạy mã ứng viên. Chữ ký xác minh tính toàn vẹn với khóa do người chấm cung cấp, không tự xác thực danh tính, đồng hồ hay tính độc lập. Manifest khóa riêng snapshot K0/K1/K2; course hash nhận diện phiên bản học liệu. Hoàn tất đề đã freeze trên đúng checkout cũ. Người học cần đối chiếu mã khóa và xác nhận tính độc lập của người ra đề.

S cần hai đề riêng liên tiếp từ 90%, S+ cần ba đề từ 95%, khác ngày, có cả đề hỗn hợp và thuần code, tất cả câu code AC đúng giờ, phiếu mở và chấm tương ứng cùng khóa, kèm minh chứng giải thích. Mốc luyện >80% vẫn cần tối thiểu 2 AC. Phiếu chấm đứng riêng được giữ nhưng chưa đủ điều kiện; đồng bộ phiếu mở đúng manifest. Xem [điều kiện xét hạng](hr-validation.js). Mọi bộ đề trong tests/oa-audit đã công khai, chỉ dùng để kiểm tra học liệu. Chương trình chọn đoạn mã bằng từ khóa có thể khớp mẫu cũ. Kết quả đó không chứng minh người học đạt yêu cầu trên bài lạ.

### V4 · Construction Lab (14–24/12)

Không tăng giờ, không đổi ID hoặc `planVersion`. Chỉ lượt kỹ thuật 35 phút bắt đầu sau cập nhật được đánh dấu `labVersion:1`; lượt cũ và đề đã freeze giữ nguyên phiên bản. Sau 8′ C++ từ trang trắng và 20′ nền tảng, phút 28–35 mở **V4 · 7′ xây lời giải**. Ba ca gồm ca biên, ca dễ sai và ca sinh theo seed của lượt. Tự vét cạn 3′, tìm bất biến/chi phí 2′, dự đoán và chốt trong 2′. Chốt một lần; tải lại, đồng bộ không đổi seed hay sửa bản đầu. Nếu chưa biết, bỏ trống; không dồn thời gian sang ngày sau. Chỉ hiện phản hồi khi cả lượt đã đóng. Kết quả dự đoán là luyện tập công khai, không chạy code của người học, không cộng AC/hạng S/S+.

Bảy họ kỹ thuật (11 ngày gồm các lượt ôn biến thể): tổng tiền tố với ràng buộc độ dài, cửa sổ hai ràng buộc, đếm cặp loại trừ đường chéo, nhị phân đáp án tải, đường đi với trạng thái bổ sung, lập lịch hạn chót có sức chứa, chia đoạn đúng số nhóm. Các tình huống không phải đề NVIDIA. Thử đổi một điều kiện và giải thích vì sao cách cũ sai; đối chiếu với oracle ở dữ liệu nhỏ, không học thuộc đáp án. Ở lượt chính, dùng tối đa 90 giây trong thời gian quét để viết contract, vét cạn trên ca nhỏ, chi phí theo constraints, bất biến. Khối chữa 25′ vẫn giữ nguyên: 5′ thu nhỏ lỗi, 8′ nguyên nhân và đối chiếu, 8′ sửa và test, 4′ ghi điều kiện áp dụng. Biến thể 20′ vẫn độc lập.

### V4 Local Judge

Dùng Node.js 22+ và trình biên dịch C++17/Python sẵn có; không cần cài dependency. Công cụ chỉ sinh input và so output, **không chạy mã người học**. Chỉ sử dụng thay một phần tự kiểm trong giờ chữa, không thêm task. Mỗi batch có T ca; đọc T rồi in đúng một số nguyên cho mỗi ca. Xem hợp đồng và định dạng từng họ bằng `node tools/v4-lab-check.mjs list`. Các ca đầu cố định, gồm biên/tràn số; các ca còn lại sinh từ seed. Giữ nguyên seed khi chấm, đổi seed để ôn lại.

```sh
node tools/v4-lab-check.mjs generate signed 42 100 > in.txt
g++ -std=c++17 -O2 solution.cpp -o solution
./solution < in.txt > out.txt
node tools/v4-lab-check.mjs grade signed 42 100 out.txt
```

Windows PowerShell cũ có thể ghi UTF-16 khi chuyển hướng; dùng `cmd /c "node tools/v4-lab-check.mjs generate signed 42 100 > in.txt"`, biên dịch `g++ -std=c++17 -O2 solution.cpp -o solution.exe`, rồi `cmd /c "solution.exe < in.txt > out.txt"`. Với Python, thay lệnh thực thi bằng `python solution.py`. Không in prompt/debug ra stdout. Công cụ báo tối đa ba ca sai; dữ liệu dài được rút gọn nhưng tái tạo được từ seed. Qua tất cả ca chỉ là kết quả local, không chứng minh độ phức tạp cực đại, không phải HackerRank AC.

Nguồn thiết kế: [Pan & Rickard (2018)](https://pubmed.ncbi.nlm.nih.gov/29733621/) về chuyển giao khi truy hồi; [Shin et al. (2023)](https://doi.org/10.1177/07356331231174454) về giảm dần ví dụ và hỗ trợ tự điều chỉnh; [NVIDIA JR2031453](https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/job/Vietnam-Ho-Chi-Minh-City/Software-Engineer-Intern--AI-Agent-Platform---Summer-2027_JR2031453) về Python, DSA, backend, concurrency và đo regression. Không suy ra hiệu quả cá nhân hoặc xác suất đỗ từ các nghiên cứu này.

### Mở roadmap và bài học

Trong phần tóm tắt sprint, bấm **Roadmap · 13 ngày** để xem đủ 13 ngày và chi tiết từng khối. Roadmap lấy lịch, số phút còn lại và trạng thái từ cùng `HrSprint.plan`/nhật ký mà lịch ngày đang dùng. Bắt đầu muộn thì chỉ dùng phần còn lại trong lịch. Khối tùy chọn được ghi riêng; ngày đã qua không tự sinh kết quả.

Mỗi khối nền tảng có **Bài học · tự kiểm**: mục tiêu, kiến thức cần trước, các bước vừa thời lượng, câu tự giải thích và nguồn đọc. Tự trả lời trước khi mở phần đối chiếu. Với tám bài Python bấm giờ, thẻ bài học chỉ phục vụ chữa sau lượt làm; không mở lời giải trong lượt đo. Khi còn lượt sprint chưa chốt, ứng dụng chặn mở bài học để giữ lần làm độc lập. Xem roadmap hoặc bài học không đánh dấu task hoàn thành.

Chỉ dùng số liệu của các lượt mới, tự làm để chọn phần cần sửa; chưa có lượt phù hợp thì hiện chưa đủ dữ liệu. Ngày +1, +3, +7, +14 kiểm lại lỗi bằng dữ kiện mới trong thời gian chữa/ôn đã có. Dấu hoàn thành, số AC trong giờ và tiêu chí tự kiểm là các thông tin riêng; không quy đổi thành phần trăm cơ hội tuyển dụng.

### Ngân sách và cách áp dụng

| Hạng mục | Lịch chính | Khi dùng cả 3 giờ luyện thêm |
|---|---:|---:|
| Tổng giờ | 2.100 phút / 35 giờ | 2.280 phút / 38 giờ |
| Khối học | 47 | 51 |
| Bài code HackerRank và LeetCode | 36 gồm 28 C++ và 8 Python | 40 gồm 32 C++ và 8 Python |
| Trắc nghiệm tự soạn | 53 | 53 |
| Mock 60 phút, có khối chữa và biến thể 45 phút | 5 | 5 |
| Khối Python và ghi bằng chứng | 390 phút | 390 phút |
| C++/OA và nền tảng | 1.710 phút | 1.890 phút |

**80/20 áp dụng cho cách chọn việc.** Ưu tiên nhóm lỗi làm mất nhiều phút nhất trong ba lượt C++ mới tự giải gần nhất. Khi bằng nhau, chọn lỗi lặp nhiều hơn. Ghi kỹ năng trong nhật ký để lần luyện sau ưu tiên đúng dạng bài. Nếu chưa có dữ liệu, học theo thứ tự mặc định và chưa kết luận điểm yếu.

Ngày 16, 18, 20 và 22 có **135 phút chính và 45 phút tùy chọn**. Nếu còn lỗi, ưu tiên chữa trước khi làm biến thể. Các ngày khác học tối đa 180 phút, riêng ngày 25 học 120 phút. Không cộng thêm lịch dài hạn hoặc việc đã bỏ lỡ.

**Ngày đã bắt đầu được giữ nguyên.** một lượt bấm giờ, bản ghi chuẩn bị Python cũ hoặc task đã hoàn thành trong ngày sẽ giữ lịch cũ của ngày đó. Mỗi lượt mới lưu `planVersion`; timer, slot và ngân sách được đọc theo phiên bản đã bắt đầu. Ngày nghỉ không bị dồn sang hôm sau. Vì vậy tổng giờ/câu thực tế có thể thấp hơn bảng, tùy tiến độ và ngày nghỉ. Ngày đã qua chỉ giữ lịch sử đã ghi.

### Lịch các ngày chưa bắt đầu

V3 từ 14 đến 24/12 dùng giờ Việt Nam. 09:00–09:45 ôn 10′ và học kỹ thuật 35′. Lượt 35′ hiện 8′ C++ từ trang trắng, đề nền tảng 20′ có dữ kiện và đầu ra, cùng câu phân biệt cách giải 7′; không mở đáp án trong lượt đo. 10:00–11:00 làm bài độc lập. 14:00–14:45 chữa 25′ và thử biến thể 20′. 18:00–18:30 viết Python 20′ và ghi bằng chứng 10′. Các phiên V2 trước đó giữ giờ cũ.

| Ngày | Hai khối chính | Chủ đề nền tảng | Python và ghi kết quả |
|---|---|---|---|
| 13 | Chẩn đoán 2 câu + một drill chọn theo lỗi | STL/ca biên 20′ + xác suất 10′ | List |
| 14 | Hai drill, ưu tiên lỗi đã ghi | Pointer/mảng và SQL | Chuỗi |
| 15 | Mock S · 25 trắc nghiệm + 2 code, chữa và thử biến thể | Process/thread | Deque |
| 16 | Một drill chính + một drill tùy chọn | Đồng thời | Dict và dữ liệu |
| 17 | Mock A + chữa và biến thể | Bit | Counter và sort |
| 18 | Một drill chính + một drill tùy chọn | Cache/locality | Đếm và thứ tự |
| 19 | Mock M + chữa và biến thể | Lifetime/UB | Set |
| 20 | Một drill chính + một drill tùy chọn | Bộ nhớ ảo | Subset |
| 21 | Mock B · 28 trắc nghiệm + 2 code, chữa và thử biến thể | C++ object/RAII | Ngữ nghĩa Python |
| 22 | Một drill chính + một drill tùy chọn | Lập lịch OS | JSON và validation |
| 23 | Mock L + chữa và biến thể | Nhớ lại OS | Kiểm thử Python |
| 24 | Drill cuối + ôn câu sai/nền tảng | Tìm lỗi C/C++ | Đọc log/collections |
| 25 | Ôn hai lỗi lặp, không thêm mock | Chọn cấu trúc dữ liệu | Viết lại thao tác thiết yếu |

Mục tiêu của bài chính Medium là AC trong 20–30 phút. L0–L5 chỉ mức trợ giúp. Cần chốt bản đầu và bản chữa trước khi mở bài biến thể. Lịch cũ V2 vẫn dùng drill 45 phút và 15 phút chữa.

### Chấm từng đề và sửa lỗi

| Ngày | Bài luyện 60 phút | Mức tối thiểu để vượt 80% |
|---|---|---|
| 15/12 · S | 25 trắc nghiệm + 2 code theo [tường thuật ứng viên năm 2024](https://www.geeksforgeeks.org/interview-experiences/nvidia-interview-experience-for-system-software-engineer-internship/) | 22/27 |
| 17, 19 và 23/12 · A, M, L | 3 code mỗi đề | 3/3 từng đề |
| 21/12 · B | 28 trắc nghiệm + 2 code theo [tường thuật đợt tháng 3/2025](https://www.geeksforgeeks.org/interview-experiences/nvidia-system-software-engineer-intern-on-campus-drive-experience/) | 25/30 |

Hai tường thuật cho biết cấu trúc thi ở những đợt khác. Chưa xác minh được đề gốc hoặc cấu trúc chính thức của VRDC Việt Nam. Các câu trắc nghiệm do dự án tự soạn. Phần code dùng bài luyện công khai. Mỗi câu có trọng số bằng nhau trong phép đo nội bộ. Không suy ra điểm chuẩn hoặc xác suất tuyển dụng.

- V3 chia đề hỗn hợp thành 3 phút đọc thể lệ, 5 phút chọn thứ tự, 16 phút trắc nghiệm, 31 phút code và 5 phút rà lại. Đổi câu sau 5 phút bế tắc. Câu chưa trả lời vẫn nằm trong mẫu số. Lựa chọn trắc nghiệm khóa ở phút 60 và hiện lời giải sau khi chốt. Nếu cần đổi bài code, đồng hồ vẫn chạy.
- Tính tỷ lệ theo **từng đề**. Dùng điều kiện `5 × số đúng > 4 × tổng số câu`. Đúng 24/30 vẫn thiếu một câu. Tách số câu code AC trong giờ khỏi điểm trắc nghiệm. Để giữ mục tiêu luyện code, dấu đạt còn cần ít nhất 2 AC, đề mới L0, đủ 60 phút, ghi thứ tự mở câu code, kiểm tra nộp, rà ít nhất 5 phút, giải thích và chữa. Tín hiệu ổn định cần hai đề mới khác nhau liên tiếp đạt.
- Sau đề, ưu tiên nhóm trắc nghiệm sai nhiều nhất và câu code gây mất điểm. Thu nhỏ ca sai, kiểm lại bằng cách khác rồi đổi dữ kiện vào ngày +1, +3, +7, +14 trong giờ đã có. Không cộng điểm từ lượt chữa vào lượt đầu. Nếu chỉ qua test tại máy, ghi kết quả cục bộ. Khi đã xem đề, ghi là ôn.
- App lưu mã bộ trắc nghiệm cùng lượt mới. Lượt đã bắt đầu theo lịch cũ giữ số câu, thời gian và bằng chứng ban đầu. Nhật ký được chấm theo mục tiêu hiện tại khi xem lại, không tự xóa các task đã đánh dấu.

Các khối ôn ngắn của task `nv-` không tự hoàn thành toàn bộ lab hay kỹ năng. Chỉ đánh dấu task hoàn thành khi người học xác nhận đạt đủ mục **Đạt khi**; nếu mới làm phần ôn, nhật ký vẫn được giữ và phần còn lại ở hàng đợi. Bằng chứng Python hoặc CUDA cũ không được đổi thành bằng chứng C++/backend mới.

Không mặc định 25/12 là ngày thi. Khi `NV_OA_DATE` có xác nhận, trong ngày trước và ngày thi chuyển sang ôn nhẹ tối đa 25 phút, không thêm mock. Ngày sau OA trong cửa sổ này dừng lịch sprint; phần học dài hạn theo hàng đợi. Tình trạng ngôn ngữ vẫn là **Luyện chính: C++ — ngôn ngữ OA thực tế: chưa xác nhận**.

### Nhật ký và bằng chứng

Trong **Nhật ký lỗi**, chỉ dùng lượt C++ mới L0 để so lỗi. So hai nhóm liên tiếp cùng số lượt, tối đa ba lượt mỗi nhóm; đối chiếu độ khó trước khi kết luận. Mốc chưa đo để trống. Kết quả test tại máy tách riêng với AC trên nền tảng. App không đọc tài khoản HackerRank. Trường `hrSprint` tiếp tục dùng chung xuất, nhập và đồng bộ của v2 nếu đã cấu hình. Bản đầu và bản chữa không bị bản nháp ghi đè.

- [HackerRank · Quy định ngôn ngữ từng câu](https://candidatesupport.hackerrank.com/articles/2859650598-frequently-asked-questions-during-the-test): bên tuyển dụng quyết định ngôn ngữ được bật. Nếu đề chỉ cho Python, chuyển các mẫu đã hiểu sang Python và đo lại.
- [Form Spring VRDC của trường](https://forms.gle/ok512zgaREKeZhEA8): HackerRank 60 phút; lịch, cấu trúc và ngôn ngữ của đúng đợt vẫn cần thư mời xác nhận. Form đã cung cấp chấp nhận năm 2028.
- [Trải nghiệm LeetCode 18/11/2024](https://leetcode.com/discuss/post/6058309/nvidia-system-se-intern-oa-by-anonymous_-he1f/) và [phỏng vấn Aruj Mishra 13/07/2025](https://medium.com/@swgiitkgp/foresight-2025-internship-at-nvidia-graphics-pvt-ltd-aruj-mishra-f5d9206ee08e) chỉ là bối cảnh về C/C++ ở đợt khác.

## Sau sprint · một project cho hướng AI Agent Platform

[Software Engineer Intern, AI Agent Platform – Summer 2027, JR2031453](https://jobs.nvidia.com/careers/job/893399232872) là cơ hội riêng với Spring VRDC. Lộ trình dưới đây là cách chuẩn bị được chọn từ các kỹ năng Python, API, dữ liệu, concurrency, đánh giá và công cụ trong JD người học cung cấp; không xác nhận cấu trúc OA Summer.

Các nhãn **Tuần 3–8** là sáu chặng học liên tiếp trong lịch cuộn, không ép sáu deadline cố định bất kể tiến độ. Cùng phát triển **Agent Run Comparison**; nếu đã có Run Diff thì dùng tiếp, dữ liệu mô phỏng phải ghi rõ. Hoàn thành một chặng bằng code/test/proof trước khi mở rộng.

| Chặng | Đầu ra chính |
|---|---|
| 3 · Python, Linux/Git | CLI đọc run JSON/JSONL, validation, output xác định được và tests |
| 4 · REST/PostgreSQL | API nhỏ, schema/migration, phân trang và integration tests |
| 5 · Concurrency/async | Timeout, giới hạn đồng thời, retry/request trùng với invariant có test |
| 6 · Docker/tool calling | Một lệnh chạy và một tool adapter có schema, timeout, log |
| 7 · Comparison/profiling | So hai phiên bản trên cùng cases, báo regression, tối ưu một bottleneck đã đo |
| 8 · Demo/phỏng vấn | Clone sạch chạy được, live coding/debug và walkthrough tiếng Anh, CV có evidence thật |

Sáu mốc `nv-run-*` có ID riêng để không nhận nhầm tiến độ từ CUDA/N-Body đã làm. Các task học liên quan được dùng lại; N-Body/HPC và lab vẫn còn trong nhóm bổ trợ. MCP, Kubernetes, React, fine-tuning và dự án AI thứ hai không phải điều kiện của đường học chính. Chi phí model chưa đo để UNKNOWN; bộ dữ liệu giả không được mô tả thành kết quả production.

Sau 25/12, nếu vẫn chờ OA Spring, các ô OA drill hiện có tiếp tục chạy cùng hàng đợi Python/backend theo nhịp dài hạn. Lịch sử NAB, task ID và dữ liệu người học được giữ nguyên. Phần kỳ OJT/ngày nghỉ vẫn áp dụng như trước.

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
- Tiến độ mặc định nằm trên thiết bị đó. Có thể gộp bằng JSON hoặc kết nối Supabase. Nên xuất tệp định kỳ.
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

### Đồng bộ thiết bị

1. Tải lại trang trên cả hai máy và chọn cùng ngày. Bấm trạng thái trên thanh đầu trang để xem múi giờ và mã đối chiếu của ngày. Mã tính từ ngày, khung giờ và danh sách ID theo thứ tự, gồm cả mục tự chọn. Mã trùng vẫn có thể khác dấu tích hoặc ghi chú.
2. **Chỉ máy này** nghĩa là trình duyệt đang lưu riêng. Xuất bản sao JSON ở mỗi máy trước khi gộp. Nhập tệp máy A trên B, sau đó xuất bản đã gộp từ B và nhập lại trên A. Lặp lại sau các lần chỉnh riêng nếu không dùng cloud. Ngày đã bắt đầu có thể giữ phiên bản lịch cũ.
3. Để tự đồng bộ, dùng cùng dự án Supabase và cùng tài khoản trên hai máy. Dự án cần bảng `skill_universe_progress` có `user_id`, `progress` JSONB, `updated_at` và chính sách RLS như đoạn SQL trong [skill-universe.html](skill-universe.html). Trong **Kết nối Supabase**, nhập URL, khóa publishable hoặc anon và email tài khoản đã tạo. Lưu rồi mở liên kết đăng nhập của mỗi máy trong đúng trình duyệt đó. Không đưa khóa quản trị vào trình duyệt.
4. Khi đã kết nối, trang chính gộp bản v2 lúc mở, sau thay đổi, khi có mạng lại, khi trở về tab và định kỳ khoảng 45 giây khi trang đang hiển thị. Có thể chọn **Đồng bộ ngay**. Đóng hộp nhập bản nháp để hoàn tất việc nhận thay đổi. Một phiên học đang mở không được tự đánh dấu hoàn thành. Dữ liệu gộp bao gồm ghi chú và bằng chứng. Hẹn giờ độc lập và màu giao diện ở riêng từng trình duyệt.

`device-sync.js` dùng cùng cấu hình và bảng cũ, đọc được dữ liệu graph v1. Khi hai máy cùng ghi, kiểm tra lại `updated_at` rồi gộp lại tối đa bốn lượt. Lịch sử 500 sự kiện gần nhất dùng để phân xử bỏ tích, ngày nghỉ, khôi phục task tùy chọn và gỡ mục tự chọn. Một bản sao quá cũ có thể thiếu dấu vết của thao tác hoàn tác. Bản ghi đã có bằng chứng cùng ID ưu tiên dữ liệu đích khi gộp. Giữ bản sao riêng nếu từng sửa cùng một task ở hai máy.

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
| `hr-sprint.js`, `hr-papers.js` | Lịch sprint, phiên bản lượt làm, chấm điểm và câu trắc nghiệm tự soạn |
| `hr-recall.js`, `tests/oa-audit/` | Thẻ tự kiểm sau khi chốt lượt và chương trình kiểm tra ngoại tuyến |
| `hr-roadmap.js`, `hr-lessons.js` | Roadmap đọc từ lịch hiện tại và thẻ học có mục tiêu/tự kiểm/nguồn |
| `hr-ui.js`, `hr-roadmap-ui.js`, `hr-sprint.css` | Lượt bấm giờ, nhật ký, hộp roadmap và bài học |
| `reports/2026-12-13-oa-roadmap.md` | Quyết định thiết kế, lịch 34 giờ, giới hạn bằng chứng và kiểm định |
| `tests/` | Test logic bằng `node --test` |
| `vercel.json` | Cấu hình Vercel (clean URLs, cache) |
| `.vercelignore` | Không deploy thư mục test |

### Kiểm tra bản thay đổi

`node --test` chạy regression, dữ liệu roadmap và ví dụ học. Có `g++` cùng `python3` thì chạy đủ ví dụ C++17/Python/SQL; CI kiểm Node 22 và 24. Kiểm UI riêng bằng `node tools/check-roadmap-ui.mjs` trong môi trường có Playwright + Chromium, không thêm dependency chạy ứng dụng. Script dùng server cục bộ và browser context tách biệt; kiểm desktop/mobile, điều hướng, phím tắt khi mở hộp, khóa bài học và giữ tiến độ sau tải lại. Có thể đặt `PLAYWRIGHT_CHROMIUM_EXECUTABLE` và `HR_UI_ARTIFACT_DIR` để chọn binary và nơi lưu ảnh kiểm tra.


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

### Ghi nhanh buổi học nền

Lượt học tự kiểm không có câu code trên nền tảng dùng form ghi nhanh: kết quả, loại lượt, mức hỗ trợ, lỗi chính, kỹ năng (tùy chọn) và proof; xác nhận đạt toàn bộ task chỉ khi đúng thực tế. Mốc chạy/biên dịch và chi tiết bổ sung nằm trong mục tùy chọn, không có mẫu công khai, nộp hay AC. Không mặc định mức L0, không thay đổi dữ liệu cũ hoặc cách tính hoàn thành. Lượt coding, mock OA và phần chốt dự đoán V4 giữ nguyên; đáp án V4 vẫn chỉ hiện sau khi khóa lượt. Có thể ghi bản chữa riêng từ nhật ký. Bản đầu vẫn lưu trong `hrSprint.runs`, dùng chung cơ chế xuất JSON/đồng bộ hiện có. 30–60 giây là mục tiêu UX, không phải thời gian đã đo trên người học.

### Tập trung C++ trước OA (14/12/2026)

Từ 14–25/12, thay 12 khối Python chưa bắt đầu trong sprint bằng 12 task DSA C++17 Medium (oa-70…oa-81), 20′ tự giải + 10′ chữa, giữ nguyên khung giờ. Bài chính và biến thể của các drill mới dùng đúng ngân hàng Medium hiện hành; không thêm Hard. Ngày 17/12 và 20/12 có bài Medium về XOR (Single Number III/II) và AND theo khoảng (dự phòng: Minimum Flips). Các mục bit và memory page sẵn có thêm yêu cầu tự viết mask, reverseBits, samePage. Không đổi số mock, ngân sách, phần systems, SQL, V4 hay tiêu chí hoàn thành; đề mock và bài chữa gắn với mock giữ nguyên. Lượt đã bắt đầu hoặc đã ghi giữ đúng đề, thời lượng, ngôn ngữ và proof. Các drill Python-only oa-62…69 ngừng xếp mới sau cutover, vẫn đọc/nhập được lịch sử; Python phục vụ engineering, API, test và JD sau sprint vẫn giữ nguyên. Đây là lựa chọn luyện tập, không xác nhận ngôn ngữ của OA thực tế.
