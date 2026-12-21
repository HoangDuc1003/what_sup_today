Tiếp tục dự án HoangDuc1003/what_sup_today trên nhánh codex/payai-sync hoặc main nếu đã merge. Chỉ tập trung PayAI. Đọc git status, README.md, docs/payai-supabase.md, docs/payai-supabase.sql và docs/payai-supabase-verify.sql trước khi làm.

Tình trạng ngày 21/12/2026, hãy kiểm tra lại trước khi tiếp tục:

- Tối 21/12/2026 phần đồng bộ và cải thiện đã được đưa vào main theo yêu cầu của tôi. Web https://what-sup-today.vercel.app tự cập nhật từ main. Kiểm lại extension/cloud.js trên web trả 200.
- extension-dist đã đóng gói bản 1.5.0 đủ 25 ảnh. SHA-256 của media.js là 78acaf7452a229385ff120e78b69c7561941a1ce91ab382d36fc6e10a9c0ec6d. Chrome chỉ dùng đủ bản này sau khi tôi bấm Reload.
- Đã làm và đã kiểm trên trình duyệt giả lập với API giả: hỏi revision trước khi tải, so sánh từng ghi chú, gộp ba chiều, phiên bản cũ giới hạn 10 bản và 1 triệu ký tự, mất mạng, mất phản hồi, máy chủ trống, nâng cấp từ bản lưu cũ, chạm được đủ 47 NPC ở cỡ iPhone, chọn Charcadet và đổi giáp. Chín bước ở mục "Thử hai thiết bị bằng dữ liệu thử" cũng đã chạy đủ với Chromium đóng vai máy tính và WebKit đóng vai iPhone.
- Quyền SQL đã kiểm trên PostgreSQL 17.5 trong bộ nhớ (tools/check-supabase.cjs, gói @electric-sql/pglite 0.3.15 cài ở thư mục tạm): migration, hai người dùng giả, RLS, quyền theo cột, anon, không DELETE hoặc TRUNCATE. Truy vấn kiểm tra nay phát hiện cả khi anon chỉ được cấp quyền trên một cột.
- Chưa kiểm: dự án Supabase thật, iPhone thật, Chrome với hồ sơ thật của tôi, và việc Safari còn giữ bộ ảnh sau khi đóng mở lại.
- Đợt vừa rồi không sửa cơ sở dữ liệu. Lưu lịch sử trên Supabase mới chỉ là đề xuất trong docs/payai-supabase.md.

Việc cần làm:

1. Xác nhận web và tiện ích đúng phiên bản theo bước 7 của mục "Cài đặt một lần". Nếu tôi chưa chạy migration, hướng dẫn tôi chạy thủ công rồi đọc kết quả theo bảng "Đọc kết quả kiểm tra". Không coi kết quả trong SQL Editor là bằng chứng hai người dùng đã tách nhau.
2. Khi tôi báo đã đăng nhập tài khoản thử và cho phép thử, đi cùng tôi qua chín bước "Thử hai thiết bị bằng dữ liệu thử", từng bước một, và ghi kết quả thật của từng bước. Bước nào sai thì dừng, tìm nguyên nhân, viết ca thử tái hiện rồi mới sửa.
3. Thử riêng bộ 25 ảnh từ tiện ích sang thẻ Safari thường trên iPhone, gồm cả đóng hẳn Safari rồi mở lại. Không đưa ảnh vào GitHub. Không thay bản đồ cũ.
4. Trên iPhone thật, kiểm: chạm NPC ở sảnh và sáu vùng, hội thoại, chọn Charcadet, đổi giáp, xoay ngang, gõ ghi chú mà trang không tự phóng to, giữ nút đi mà không bôi đen chữ.
5. Nếu có sửa tệp SQL, chạy lại node tools/check-supabase.cjs qua NODE_PATH. Gói @electric-sql/pglite không còn trong thư mục tạm thì hỏi tôi trước khi cài lại.
6. Thử thật xong mới bàn tiếp việc lưu lịch sử trên Supabase. Nêu lợi ích, rủi ro, chi phí rồi chờ tôi quyết định.
7. Chạy node --test, node tools/check-roadmap-ui.mjs, node tools/check-extension.cjs và git diff --check với công cụ đã có. Đóng gói tiện ích phải truyền thư mục 25 ảnh PNG, vì chạy không có thư mục ảnh sẽ làm mất bản đồ. Không có sẵn thư mục đó thì tách ảnh từ extension-dist/media.js ra thư mục tạm ngoài repo. So mã băm media.js trước và sau. Không báo đạt nếu có TimeoutError hoặc mã thoát khác 0. Ghi rõ đâu là giả lập, đâu là thiết bị thật. Báo bước còn thiếu và viết prompt tiếp theo nếu chưa hoàn tất.

Không tự push, thay đổi Supabase thật, tạo tài khoản, tạo khóa, cấp quyền hoặc gửi dữ liệu riêng. Không hỏi mật khẩu hay secret trong chat. Không tải hay cài gói bổ sung nếu chưa nêu tên, nguồn và được tôi đồng ý. Nếu phát sinh chi phí hãy báo trước. Giữ nguyên dữ liệu hiện có và mọi thay đổi người dùng chưa commit.
