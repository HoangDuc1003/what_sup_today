# NVIDIA OA · Evidence-first learning optimization

Thiết kế áp dụng cho các lượt tiếp theo trong cửa sổ 13–25/12/2026. Không thay lịch 34 giờ chính + 4 giờ tùy chọn, 5 mock, ID, kết quả cũ, format lưu hay đồng bộ. Đây là phân tích 11 góc độ chuyên môn của một trợ lý, không phải 11 nhà nghiên cứu hoặc 11 agent độc lập đã thực hiện. Không khẳng định hiệu quả 110–120%, xác suất trúng tuyển, hoặc điểm chuẩn NVIDIA.

## 1. Review 11 góc độ và quyết định

| Góc độ | Quyết định triển khai / quy tắc | Bằng chứng |
|---|---|---|
| Tâm lý học nhận thức | Nhớ lại trước khi đọc lại; giới hạn 2 lỗi đến hạn +1/+3/+7 trong giờ chữa. | Tự dự đoán và đổi dữ kiện. |
| Khoa học học tập | Tách lượt đầu khỏi bản chữa; dùng đề mới, trộn nhóm khi đã có tiền đề. | Mức L0–L5, mới/ôn/đã xem. |
| Thiết kế giảng dạy | Giảm dần gợi ý; chỉ chữa sau cutoff, không xem mẫu lúc đo. | Bản đầu và biến thể đóng tài liệu. |
| C++/systems | Contract, lifetime, overflow, iterator, UB, chi phí STL; ưu tiên lỗi thực. | Ca sai nhỏ và giải thích vì sao. |
| DSA/algorithm | Nêu bất biến, constraints và tổng chi phí (kể cả preprocessing/query). | Code mới, counterexample và complexity. |
| Kiểm thử phần mềm | Test rỗng, trùng, biên lớn; local khác platform AC. | Test trước/sau và kết quả nền tảng. |
| Kỹ thuật OA | 5 phút quét đề, 50 phút làm, 5 phút rà; thời gian bất động tối đa 5 phút rồi đổi câu. | Mốc nộp, AC đúng giờ, thứ tự mở. |
| Đo lường giáo dục | S/S+ theo chuỗi mock khác nhau, không chọn lại điểm cao nhất. | Cả mixed và code-only; mọi code AC; đã chữa và giải thích. |
| Tối ưu thời gian | 45+15 cho drill, 20+10 Python, 20+35+5 chữa mock; không tăng tổng giờ. | Dừng đúng giờ, optional chỉ nếu còn lỗi. |
| Tâm lý động lực và phục hồi | Đo hành vi, không thưởng cho giờ học bù; bảo vệ nghỉ và giấc ngủ. | Không phạt ngày nghỉ, không bịa streak. |
| UX / kiến trúc dữ liệu | Một panel ngắn đọc nhật ký hiện hữu; không thêm store, không sửa lịch hay proof đã lưu. | Kiểm tra bất biến, trạng thái active/rest/taper. |

## 2. Giao thức thực hành

- Drill 60′: 5′ contract/constraints; 35′ tự viết và debug; 5′ rà, nộp, chốt lần đầu; 4′ nhớ lại tối đa hai lỗi; 6′ chữa lỗi chính/đổi dữ kiện; 5′ proof.
- Mock 60′: 5′ quét, 50′ tự làm, 5′ rà nộp. Chữa ở khối riêng; không sửa kết quả đầu.
- Khối chữa mock 60′: 5′ tự nhớ, 15′ sửa nguyên nhân, 35′ tự giải biến thể, 5′ proof.
- Python 30′: 3′ đọc, 14′ tự viết, 3′ test/chốt lần đầu, 5′ chữa, 3′ biến thể, 2′ proof.
- Các khối nền tảng dùng thẻ hiện có (14/12 pointer/array + SQL, sau đó OS, cache, RAII...). Không nhồi thêm tài liệu, không tăng số task.
- Khi đã mở lượt, chỉ đọc đề và quy trình chung; không nhận gợi ý chuyên biệt. Sau lượt ghi mức hỗ trợ cao nhất đã dùng. Một bài đã xem lời giải không bao giờ trở thành bài mới L0 bằng cách gõ lại.
- Proof tối thiểu: bản đầu | phản ví dụ | nguyên nhân | bản sửa | test mới | hỗ trợ. Mốc không đo để trống.

## 3. Chuẩn sẵn sàng bổ sung, không thay gate cũ

S: hai mock đã kết thúc gần nhất, khác nhau, mỗi đề ≥90%; S+: ba mock đã kết thúc gần nhất, khác nhau, mỗi đề ≥95%. Cần cả đề hỗn hợp lẫn đề thuần code, phiên v2 mới L0, đủ 60′, timing hợp lệ, tất cả câu code AC trong thời hạn, rà nộp và đã chữa/giải thích theo gate hiện hữu. Nếu một lượt trong chuỗi có trợ giúp, đề quen hoặc thời gian không hợp lệ, chuỗi không đạt. Chưa có mock đủ điều kiện đo thì hiển thị chưa đủ dữ liệu; không tự gán điểm thấp hoặc cao. Gate >80% cũ tiếp tục có nghĩa riêng.

Ví dụ: ở mock 27 câu, 95% cần 26/27; 30 câu cần 29/30; 3 code cần 3/3. Không được xem các mốc này là điểm chuẩn tuyển dụng hoặc xác suất đỗ.

## 4. Cá nhân hóa dựa trên Day 01

Trong phiên trao đổi Day 01, Hoàng đã đưa code Two Sum cùng báo cáo 6/6 test tại máy sau khi được hướng dẫn. Đó là bằng chứng học lại thành công, không phải AC nền tảng hay bài mới L0. Các lỗi quan sát: phép tính trung gian, iterator/vector, signed/unsigned, tác dụng phụ operator[], complexity khấu hao và quên nhân số truy vấn. Chưa có chứng cứ lưu thời gian, kết quả đủ 4 khối hay điểm mock độc lập. Không ghi thay nhật ký người học.

Ngày 14/12: hai drill mới, không xem trước tên đề hoặc lời giải. Tự ghi invariant + complexity, dùng phần chữa để kiểm tra lại tối đa hai lỗi thực tế; khối nền tảng và Python giữ nguyên. Ưu tiên lỗi trong dữ liệu app, không ưu tiên theo một điểm chủ quan của trợ lý. Không học thêm ngoài giờ để đuổi rank.

## 5. Kiểm định

- Ưu tiên chỉ từ lượt mới L0 hợp lệ; không xóa bản ghi invalid.
- Giao thức cộng đúng phút cũ; không lộ slug hoặc đáp án.
- Không cấp S/S+ bằng bài lặp, trợ giúp, trắc nghiệm bù code, timing sai hoặc hai đề cùng loại.
- Nhắc ôn +1/+3/+7, tối đa hai nguyên nhân; không tạo nợ ôn ngày nghỉ.
- Không thay localStorage schema, task ID, lịch đã bắt đầu, proof và đồng bộ. Chạy `node --test` và kiểm UI desktop/mobile theo công cụ hiện hữu.

## 6. Nguồn và giới hạn ngoại suy

- Dunlosky et al. (2013), tổng quan phương pháp học: https://doi.org/10.1177/1529100612453266
- Donoghue & Hattie (2021), meta-analysis các kỹ thuật học: https://doi.org/10.3389/feduc.2021.581216
- Roediger & Karpicke (2006), retrieval và ghi nhớ trì hoãn: https://pubmed.ncbi.nlm.nih.gov/16507066/
- Butler (2010), retrieval và chuyển giao: https://pubmed.ncbi.nlm.nih.gov/20804289/
- Hattie & Timperley (2007), phản hồi ở mức task/process: https://doi.org/10.3102/003465430298487
- Hoedlmoser et al. (2022), vai trò giấc ngủ trong củng cố trí nhớ: https://pubmed.ncbi.nlm.nih.gov/35403267/

Các nghiên cứu hỗ trợ nguyên tắc thực hành, không xác nhận riêng timebox 4 phút, lịch +1/+3/+7, ngưỡng 90/95 hay mức tăng điểm của Hoàng. Đây là tham số thiết kế cần điều chỉnh bằng dữ liệu thật. Giữ cấu trúc OA và ngôn ngữ theo thư mời khi có.
