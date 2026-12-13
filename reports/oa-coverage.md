# Kiểm tra nội dung OA sau lịch 13–25/12/2026

**Bộ kiểm tra đo việc áp dụng lại các kỹ thuật đã dạy.** Mô phỏng không thể xác nhận một người nhớ hết, chọn đúng thuật toán, tự viết mã và nộp kịp 60 phút. Hoàng cần làm đề mới L0 có đồng hồ để đo những khả năng đó.

## Lần đo đã giữ riêng

Bộ 4 dùng seed `1892698353`. Đạt khi số câu đúng **lớn hơn** 80% ở từng đề và qua ít nhất hai câu code. Bỏ trống tính sai. Câu code phải qua mọi ca chấm riêng. Bảng giữ cả lần chạy phụ khi không dùng ví dụ.

| Đề | Nền giả định | Sau học, có ví dụ công khai | Tỷ lệ | Code đúng | Chỉ dùng lời đề, không thử ví dụ |
|---|---:|---:|---:|---:|---:|
| S | 5/27 | 23/27 | 85,2% | 2/2 | 22/27, chỉ 1 code |
| A | 0/3 | 3/3 | 100% | 3/3 | 1/3 |
| M | 0/3 | 3/3 | 100% | 3/3 | 2/3 |
| B | 6/30 | 28/30 | 93,3% | 2/2 | 28/30 |
| L | 0/3 | 3/3 | 100% | 3/3 | 2/3 |
| X, kiểm tra ngắn | 2/8 | 7/8 | 87,5% | 2/2 | 6/8, chỉ 1 code |
| Y, kiểm tra ngắn | 3/8 | 7/8 | 87,5% | 2/2 | 7/8 |

Năm đề chính có 13 câu code với 412 ca chấm, hai bài ngắn có thêm 128 ca. Khi bỏ bước thử ví dụ, số câu code đúng ở năm đề chính giảm từ 13 xuống 8. Chỉ B đạt cả hai điều kiện trong phép thử phụ này. S có thể sai thêm đúng một câu trắc nghiệm trước khi rơi xuống dưới ngưỡng.

## Cách giữ giới hạn kiến thức

1. Chương trình [đọc lịch](../tests/oa-audit/run.mjs) từ hàng đợi thật trên trạng thái trắng. Chỉ lấy 47 khối chính, 2.040 phút. Bốn khối tùy chọn không đóng góp quy tắc. Có 47 thẻ phân bổ trong các khối chính, gồm sáu thẻ nền. Số thẻ trùng số khối một cách tình cờ. Cùng một khối có thể chứa nhiều thẻ hoặc không có thẻ.
2. Nền tối thiểu giả định gồm chọn nhóm, phân vai, bảo toàn công, cộng tốc độ, vòng lặp và chia nguyên C++. Cách này dựa vào mô tả về toán và kinh nghiệm giải thuật. Chưa xác nhận bằng bài chẩn đoán cá nhân. Không cộng sẵn kỹ năng Python. Phần chạy mã đo C++17. Ngôn ngữ được phép trong đợt thi thật còn phụ thuộc thư mời.
3. [Bộ chọn](../tests/oa-audit/learner.mjs) không gọi mô hình ngôn ngữ, mạng hoặc trình tìm kiếm. Nó chỉ biên dịch nguyên văn các đoạn trong [thẻ học](../hr-recall.js). Mỗi thẻ phải qua ví dụ của chính nó. Trên web, chốt lượt rồi mở **Xem kết quả** để xem thẻ. Khi còn lượt chưa chốt, phần đáp án này bị khóa.
4. Câu trắc nghiệm trong phép đo là câu tính số. Bộ chọn nhận lời đề và số lượng đầu vào, dùng từ gợi ý trong thẻ để chọn công thức. Không dùng lựa chọn đáp án. Trình chấm đưa các số vào đúng thứ tự tham số đã quy ước, nên bỏ qua một phần khó của việc đọc hiểu.
5. Với bài code, bộ chọn được thử mọi cách đã học trên ví dụ công khai. Mỗi câu chốt một đoạn mã trước khi chạy bộ ca riêng. Không thử lại sau khi thấy kết quả. Mỗi đề có giới hạn 60 phút của máy. Việc thử nhiều đoạn có sẵn giả định nhớ trọn vẹn và tốn rất ít thời gian. Mã khung đọc input, kiểu dữ liệu và chữ ký hàm đã có sẵn.
6. Người viết bài và người thiết kế thẻ cùng biết phạm vi kỹ thuật. Đề đổi lời văn, thứ tự trắc nghiệm và dữ liệu, giữ họ thuật toán cùng quy ước đầu vào. Một số dạng và câu thăm dò đã được xem trong lúc hiệu chỉnh. X và Y tái dùng họ bài ngắn. Bộ này không kiểm tra khả năng tự phát minh lời giải cho một họ bài hoàn toàn mới. Thứ tự task thực tế có thể đổi theo lỗi hoặc ngày nghỉ. Kết quả giả định đã học hết thẻ chính.

Các đề do nhóm tạo. Hai tường thuật [2024](https://leetcode.com/discuss/post/6058309/nvidia-system-se-intern-oa-by-anonymous_-he1f/) và [2025](https://medium.com/@swgiitkgp/foresight-2025-internship-at-nvidia-graphics-pvt-ltd-aruj-mishra-f5d9206ee08e) chỉ gợi ý cấu trúc luyện. Không có bộ đề gốc NVIDIA Việt Nam hay trọng số chấm chính thức. Kết quả này độc lập với các phiên làm thật trên trang và không được ghi vào tiến độ.

## Những vòng đã dùng để sửa

| Lần đầu gặp bộ | S | A | M | B | L | X | Y |
|---|---:|---:|---:|---:|---:|---:|---:|
| 0, 26 thẻ ban đầu | 16/27 | 2/3 | 2/3 | 15/30 | 0/3 | — | — |
| 1, đổi cách diễn đạt | 17/27 | 0/3 | 1/3 | 19/30 | 2/3 | — | — |
| 2, thử trên mẫu công khai | 22/27 | 3/3 | 3/3 | 22/30 | 3/3 | 7/8 | 6/8 |
| 3, kiểm tra chuyển dạng | 21/27 | 3/3 | 3/3 | 22/30 | 3/3 | 6/8 | 3/8 |

Sau mỗi lần đo, bộ đã xem chuyển thành tài liệu hiệu chỉnh. Đã bổ sung điều kiện áp dụng, phản ví dụ, phân biệt công thức gần nhau và nhận diện cách diễn đạt khác. Các trace trung gian được lưu cục bộ, checkout chỉ có mã cuối. Không lấy điểm chạy lại trên đề đã sửa làm kết quả đánh giá.

Trước bộ 4, hai Git blob của thẻ và bộ chọn lần lượt là `bbaa4da4590e7a3582e8111e50104589f2fe5c62` và `84c31b250be58cd6985c3944de9d5f8bbf6e7298`. Ba lần đổi seed `18463397`, `35409123`, `45121297` giữ nguyên tổng điểm từng đề. Đây là kiểm tra độ ổn định trong cùng một họ, không tính thành bốn kỳ thi độc lập.

## Dùng kết quả để học

- Ưu tiên việc nêu điều kiện trước khi gõ mã. Năm câu phụ thuộc ví dụ liên quan đến đoạn liên tiếp, cửa sổ có hai điều kiện, hiệu hai tổng tiền tố, chọn việc theo hạn và chia dãy bằng quy hoạch động.
- Các điểm mất ở S và B liên quan đến quay vòng, biên dừng, tổ hợp có ràng buộc, đếm nhóm và hai dạng xác suất. X và Y còn thiếu Hamming và số nút AVL. Đây là lỗi của chương trình. Chỉ ưu tiên thành điểm yếu cá nhân nếu Hoàng cũng sai khi tự làm.
- Sau phép đo, thêm 13 tình huống ngắn trong phần chữa. Mỗi lần chọn một tình huống cùng dạng lỗi, tự giải thích trước khi mở đáp án. Những câu này độc lập với bộ chọn, chưa được tính vào điểm trên.
- Khi đo người thật, dùng đề chưa gặp, làm một mình trong 60 phút, ghi mốc chốt ý, chạy, nộp và kết quả trên nền tảng. Kiểm từng đề riêng. Không tính lại đề vừa xem đáp án, kể cả khi lần sau đạt tuyệt đối.

## Tái kiểm tra

Cần Node.js và g++ hỗ trợ C++17. Từ thư mục gốc, chạy các lệnh sau.

```sh
node --test
node tests/oa-audit/run.mjs 1892698353 4 --transfer --trace=oa-run.json
node tests/oa-audit/run.mjs 1892698353 4 --transfer --text-only --trace=oa-text-only.json
```

Lệnh cuối chủ đích bỏ ví dụ. Dự kiến trả mã thoát 1 vì có đề dưới ngưỡng. Mã SHA-256 của bộ đề chính kèm X, Y ở seed này là `5107349f8d010c7d932437a1ad4343264cf3ddb40173dcd8c1eeee74cc7b375e`. Hai tệp trace chỉ ghi chỉ số, nguồn thẻ và dấu vết chấm. Không cần tài khoản hoặc file tiến độ của Hoàng.
