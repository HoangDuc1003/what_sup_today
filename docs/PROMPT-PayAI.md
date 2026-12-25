Tiếp tục dự án HoangDuc1003/what_sup_today. Chỉ tập trung PayAI. Đọc git status, README.md, CLAUDE.md và docs/payai-supabase.md trước khi làm.

Tình trạng ngày 25/12/2026, hãy kiểm tra lại trước khi tiếp tục:

- PayAI 2.0 là một todo app, viết lại từ đầu theo yêu cầu của tôi: danh sách việc theo giờ của từng ngày, thời khóa biểu cả tuần, việc tự thêm. Bản đồ, trò chơi, điểm danh, thư, sự kiện và thư viện đã bỏ. Bản 1.6.0 còn nguyên ở commit 23b0f4e của main.
- Lịch từ 25/12/2026 đến 9/5/2027 nằm trong payai/plan.js, nhiều nhất 27 giờ mỗi tuần. Kỳ 5 tôi học ở trường thứ Ba và thứ Sáu, 7:00–17:00 (PaySchool): không xếp việc nào vào giờ đó. Ngày bắt đầu 4/1 và tuần thi 19/4 còn là dự kiến.
- Giữ lại: 72 bài cùng mã bài, bản lưu, tệp sao lưu, bản cũ và đồng bộ Supabase. Thêm 12 bài G về đưa mô hình AI ra chạy trên GPU.
- Đã kiểm bằng trình duyệt giả lập: sáu cỡ màn hình, mọi ngày và mọi việc trong lịch, đổi giờ, qua nửa đêm, nâng cấp từ bản lưu 1.6.0, hai tab, sao lưu, hai máy đồng bộ với API giả, và tab mới của Chrome với hồ sơ tạm.
- Ba tệp Python trong các bài G đã chạy với llama-server b12004 và b13710 trên CPU, dùng một mô hình có trọng số ngẫu nhiên. Vì vậy mới biết API, stream và số đo chạy được, chưa biết mô hình thật trả lời ra sao.
- Chưa kiểm: iPhone thật, dự án Supabase thật, Chrome với hồ sơ thật của tôi, GPU, CUDA, Docker và workflow trên GitHub.

Việc cần làm:

1. Cập nhật web và tiện ích cùng lúc theo bước 7 của mục "Cài đặt một lần". Nếu tôi chưa chạy migration, hướng dẫn tôi chạy thủ công rồi đọc kết quả theo bảng "Đọc kết quả kiểm tra".
2. Khi tôi báo đã đăng nhập tài khoản thử và cho phép thử, đi cùng tôi qua chín bước "Thử hai thiết bị bằng dữ liệu thử", từng bước một, và ghi kết quả thật của từng bước. Bước nào sai thì dừng, tìm nguyên nhân, viết ca thử tái hiện rồi mới sửa.
3. Khi tôi làm xong một bài G, sửa bài đó theo kết quả thật: lệnh nào lỗi thì sửa lệnh, số nào khác thì ghi số thật kèm tên máy.
4. Nếu có sửa tệp SQL, chạy lại node tools/check-supabase.cjs qua NODE_PATH. Gói @electric-sql/pglite không còn trong thư mục tạm thì hỏi tôi trước khi cài lại.
5. Chạy node --test, node tools/check-roadmap-ui.mjs, node tools/check-extension.cjs và git diff --check với công cụ đã có. Không báo đạt nếu có TimeoutError hoặc mã thoát khác 0. Ghi rõ đâu là giả lập, đâu là thiết bị thật. Báo bước còn thiếu và viết prompt tiếp theo nếu chưa hoàn tất.

Không đưa bộ 25 ảnh riêng của bản cũ vào GitHub. Không tự push, thay đổi Supabase thật, tạo tài khoản, tạo khóa, cấp quyền hoặc gửi dữ liệu riêng. Không hỏi mật khẩu hay secret trong chat. Không tải hay cài gói bổ sung nếu chưa nêu tên, nguồn và được tôi đồng ý. Nếu phát sinh chi phí hãy báo trước. Giữ nguyên dữ liệu hiện có và mọi thay đổi người dùng chưa commit.
