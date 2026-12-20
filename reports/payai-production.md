# PayAI · Khi nào có thể đưa dự án vào CV?

**Mục tiêu năm 3** là nhận một ticket có phạm vi nhỏ, làm rõ yêu cầu, sửa mã, gửi PR có kiểm thử và phối hợp khôi phục khi thay đổi gây lỗi. Đây là mục tiêu thực hành có người hướng dẫn theo [khung kỹ sư phần mềm của Chính phủ Anh](https://understand-digital-data-roles-skills.service.gov.uk/role/software-developer/). Dùng tin tuyển dụng đang mở để đối chiếu từng vị trí. [NAB Việt Nam](https://www.nab.com.au/about-us/careers/nabvietnam) và [MoMo Talent](https://momo.careers/momo-talent) là hai nơi có thể bắt đầu xem thông tin tuyển dụng.

**Kết luận rà soát** · [18 tuần](payai-roadmap.md) đủ chỗ để thực hành một lát cắt Java backend, ML và vận hành trong phòng lab nếu đã biết Java cơ bản, Git và SQL. Kho mã này là công cụ học. Việc chạy được tiện ích, có XP và viết đủ minh chứng chưa cho biết dịch vụ chuyển tiền đã hoạt động hay người học đã đạt chuẩn của một công ty. Phải kiểm tra repo thực hành và làm bài độc lập trước khi kết luận.

## Quyết định về thời gian

Mỗi tuần có bốn buổi 180 phút. Dùng 90 phút đầu để dựng một thay đổi, 60 phút tiếp theo để kiểm thử và 30 phút cuối để xem log, viết PR hoặc phục hồi. Tổng là 10 giờ xây và test, 2 giờ vận hành và review, 90 phút thuật toán và 90 phút tiếng Anh. Trong 18 tuần có 216 giờ dự án và 54 giờ luyện tập hỗ trợ. Các mốc nghiệm thu nằm trong 12 giờ dự án mỗi tuần. Không cộng thêm lịch NVIDIA.

Trong hai buổi đầu hãy chạy được Maven Wrapper từ bản sao sạch, đọc lỗi test và dùng Git để xem diff. Nếu chưa làm được, dùng chính thời gian bài đầu để luyện lại. Khi trễ hai buổi liên tiếp, thu hẹp phần thí nghiệm tuần 15 về một mức trễ, giảm số cấu hình mô hình và bỏ đọc thêm. Giữ phép kiểm tiền, phân quyền, dữ liệu quá khứ và khôi phục. Nếu vẫn vướng, dời mốc thay vì tự đánh dấu đạt.

## Sáu lần nghiệm thu do CTO tổng hợp

| Tuần | Người đánh giá yêu cầu | Bằng chứng lưu cùng commit |
|---|---|---|
| 3 | Chạy verify từ bản sạch. Thử database trống, nâng từ V1 có ví mẫu và đọc hoặc ghi bằng sai chủ ví. | Báo cáo Failsafe có test thực thi, SQL đối chiếu, ma trận quyền, một lượt CI đỏ rồi xanh. |
| 6 | Dùng hai DB độc lập, mỗi DB có A=100 và B=20. Chuyển 30, ngắt trước commit hoặc mất phản hồi sau commit. Dự đoán rồi gửi lại cùng khóa. | Trước retry, ca rollback còn 100/20 và ca đã commit là 70/50. Sau retry cả hai đều 70/50, hai bút toán và một sự kiện. Đưa README cho người khác chạy. |
| 9 | So quy tắc, logistic và MLP trên validation theo thời gian. Khóa mô hình, K ≤ 20 mỗi ngày, quy tắc phá hòa và cách tính trước khi mở test. | ID tập đánh giá, phiên bản mã, AP, recall, số ngày không có ca dương, phản ví dụ và hạn chế dữ liệu tổng hợp. |
| 12 | So Java và Python trên cùng fixture. Tắt worker, cho ghi sổ tiếp, quay về model cũ và phát lại. | Sai số lớn nhất và các ca đổi quyết định. Trong 10 lệnh đã đến hạn có 8 đúng hạn, 1 trễ và 1 thiếu thì chỉ đạt 80%. Đối soát sau phục hồi. |
| 15 | Lặp ba cặp A/B, sau đó nhận ticket mới chỉ có triệu chứng và tiêu chí chấp nhận. | Bảng tải và dao động, lệnh chạy, PR sửa nhỏ, test hồi quy và trả lời nhận xét. Ghi cả trường hợp bỏ tối ưu. |
| 18 | Người khác chọn lỗi kín và bấm giờ. Trong 45 phút phát hiện, thông báo tác động, phục hồi và đối soát. Chạy lại từ clone sạch. | Timeline, mức trợ giúp, log trước và sau, dữ liệu còn thiếu, thời gian phục hồi và test ngăn tái diễn. |

Chấm riêng từng mốc là **chưa đạt**, **đã tự kiểm** hoặc **đã có người khác tái lập**. Ca gặp gợi ý phải được ghi rõ. Nếu ghi tiền hai lần, sai quyền, rò dữ liệu tương lai hoặc chưa chứng minh được khôi phục, tạm dừng phát hành bản thực hành. Dùng buổi kế tiếp để sửa và chạy lại đúng ca lỗi. Mốc 45 phút và ngưỡng số là tiêu chí tự đặt trong lab.

## 11 góc nghiên cứu và thay đổi tương ứng

| Góc nhìn | Quyết định áp dụng | Cơ sở tham khảo |
|---|---|---|
| Trí nhớ và chuyển giao | Tự gọi lại kiến thức rồi dùng vào một biến thể sau 7 ngày. Đặt ca biên trước khi xem lời giải. | [Tổng hợp 222 nghiên cứu lớp học](https://pubmed.ncbi.nlm.nih.gov/33683913/) và [khả năng vận dụng sang bài khác](https://pubmed.ncbi.nlm.nih.gov/29733621/). |
| Trợ giảng AI | Tự tái hiện lỗi, dự đoán trạng thái rồi xin một gợi ý kiểm chứng nếu bí. Đóng AI để tự sửa. | [Thí nghiệm của Anthropic](https://www.anthropic.com/research/AI-assistance-coding-skills) đo một nhiệm vụ học thư viện cụ thể và bài kiểm tra ngắn hạn. |
| Java và giao dịch | Thử IOException qua Spring proxy, kiểm tra dữ liệu thật trước và sau khi đặt chính sách rollback. | [Spring rollback](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html) và [PostgreSQL retry](https://www.postgresql.org/docs/current/mvcc-serialization-failure-handling.html). |
| Kiểm thử | Thay lần tạo DB trống thứ hai bằng nâng cấp có dữ liệu cũ. Làm đỏ một test tích hợp để biết CI thực sự chạy. | [Testcontainers](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html) và [Failsafe](https://maven.apache.org/surefire/maven-failsafe-plugin/). |
| ML thực nghiệm | Thay XGBoost bắt buộc bằng phân tích tối đa 10 ca sai mỗi loại. MLP dùng cho bài ONNX dù logistic thắng. | [Rules of ML](https://developers.google.com/machine-learning/guides/rules-of-ml) và [rò rỉ dữ liệu](https://scikit-learn.org/stable/common_pitfalls.html). |
| Hệ thống và SRE | Tính cả lệnh chưa có điểm khi đo đúng hạn. Diễn tập lỗi do người khác chọn. | [Giám sát SLO](https://sre.google/workbook/alerting-on-slos/) và [luyện trực vận hành](https://sre.google/sre-book/accelerating-sre-on-call/). |
| Đo hiệu năng | Ưu tiên nhận ra máy phát tải bị nghẽn. Chỉ gom lô khi có dấu vết chỉ ra chi phí suy luận. | [k6 dropped iterations](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/dropped-iterations/) và [thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/). |
| Thuật toán | Một bài mới và một lần tự giải biến thể có giới hạn giờ. Bài thứ hai trong danh sách chỉ dùng dự phòng. | [Hướng dẫn phỏng vấn kỹ thuật Microsoft](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html). |
| Làm việc nhóm | Thay video tuần 6 bằng 30 phút để bạn học chạy v0.1 từ README và ghi lại điểm mắc. | [Google Engineering Practices](https://google.github.io/eng-practices/review/reviewer/looking-for.html). |
| Tiếng Anh | Ba lần 30 phút để hỏi rõ ticket, viết PR dưới 120 từ và demo 90 giây kèm câu hỏi bất ngờ. | [Mô tả thay đổi](https://google.github.io/eng-practices/review/developer/cl-descriptions.html) và [CEFR](https://www.coe.int/en/web/common-European-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale). |
| Phạm vi junior | Thay bài báo cáo hai trang tuần 15 bằng ba giờ xử lý một lỗi mới và phản hồi review. | [Khung vai trò junior](https://understand-digital-data-roles-skills.service.gov.uk/role/software-developer/). |

## Thử trong bốn tuần

Trong tab mới, mở nhiệm vụ → **Bốn bài trong tuần → Ôn biến thể**. Tuần đầu đo điểm xuất phát. Các tuần sau dành 5 phút dự đoán, 25 phút tự viết, 10 phút test và 5 phút giải thích. Lưu riêng ba dấu kiểm cho khả năng tự giải, ca biên bắt lỗi và giải thích chi phí. Tiện ích giữ lần tự đánh giá mới nhất của từng tuần. Lưu lần đầu trong PR nếu muốn theo dõi tiến bộ.

Mục tiêu là đạt cả ba điều kiện ở ít nhất ba trong bốn tuần gần nhất. Nếu thấp hơn, thay bài mới bằng biến thể của lỗi chưa qua và thử lại sau một tuần. Nếu đạt nhưng đã nhìn thấy đề, nhờ bạn thay dữ liệu hoặc điều kiện nghiệm thu. Khoảng 7 ngày và mức 3/4 là quy tắc thử nghiệm cá nhân. [Nghiên cứu về khoảng cách ôn tập](https://pubmed.ncbi.nlm.nih.gov/19076480/) không xác lập lịch tối ưu riêng cho việc học lập trình.

## CV sau khi thực hành

Đặt dưới **Personal projects**. Gắn link đến đúng commit, PR, log đã loại thông tin riêng và báo cáo đo có cấu hình máy. Chỉ dùng dòng tương ứng khi có kết quả thật. Mẫu tiếng Anh sau còn chỗ trống để điền.

- Built a simulated transfer service with Spring Boot and PostgreSQL. Verified [N] retry and concurrency scenarios against ledger invariants in [CI link].
- Measured p99 latency of [value] at [rate] successful transfers/s on [hardware] across [runs] repeated lab runs, with [error rate] and [dropped iterations].
- Restored scoring after [fault] in [duration] and reconciled [count] events with [remaining discrepancies]. See [incident report].

Không ghi kinh nghiệm ngân hàng thật, lượng người dùng, tỷ lệ cải thiện hay sự xác nhận độc lập khi chưa có chứng cứ. Trong phỏng vấn, chuẩn bị trả lời vì sao chọn phương án đó và số liệu nào sẽ khiến mình thay đổi quyết định.
