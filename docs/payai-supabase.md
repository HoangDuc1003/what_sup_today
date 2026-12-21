# Đồng bộ PayAI giữa điện thoại và máy tính

Dùng dự án Supabase riêng. Vùng West EU hiện tại dùng được. Cấu hình này dùng Auth và Data API. Không cần tạo Storage bucket, bật Realtime hay triển khai Edge Function.

## Cài đặt một lần

1. Ở mỗi thiết bị đã có dữ liệu, mở **Sao lưu → Xuất JSON** hoặc **M → Xuất tiến độ**. Cất tệp ở nơi riêng.
2. Trong Dashboard mở đúng dự án PayAI. Kiểm tra Data API bật và danh sách schema được công khai qua API có `public`. Giữ tùy chọn tự cấp quyền cho bảng mới ở trạng thái tắt. Giữ tự động bật RLS.
3. Mở **SQL Editor → New query**. Đọc rồi chạy nguyên [payai-supabase.sql](payai-supabase.sql) một lần. Tệp chạy trong một giao dịch. Nếu trùng tên bảng, dừng và kiểm tra cấu trúc hiện có. Không xóa bảng đang có dữ liệu. Nếu SQL Editor còn báo giao dịch lỗi, chạy `rollback;` trước truy vấn mới.
4. Chạy [kiểm tra chỉ đọc](payai-supabase-verify.sql). Cả hai bảng phải bật RLS, có điều kiện chủ sở hữu cho đọc và ghi. Tài khoản chưa đăng nhập không có quyền đọc hoặc ghi. Tài khoản đã đăng nhập có quyền đọc, thêm và cập nhật các cột dữ liệu. Cột `user_id` không cập nhật được. SQL Editor thường chạy với quyền quản trị nên không dùng số dòng thấy ở đây để kết luận RLS đã cách ly người dùng.
5. Trong **Authentication → Providers**, kiểm tra Email đã bật. Trong **Authentication → Users → Add user → Create new user**, tạo một người dùng bằng email và mật khẩu riêng, xác nhận email theo cấu hình dự án. Với ứng dụng cá nhân, có thể tắt tự đăng ký công khai. Dùng cùng một tài khoản ứng dụng ở cả hai máy.
6. Trong **Connect** lấy Project URL dạng `https://…supabase.co`. Trong **Settings → API Keys** lấy khóa **Publishable** hiện có dạng `sb_publishable_…`. Nhập trực tiếp trong PayAI. Không nhập secret, service role, mật khẩu database hoặc mật khẩu đăng nhập Dashboard. Không lưu bất kỳ thông tin đăng nhập nào vào Git.
7. Cập nhật bản web và tiện ích trước khi ghép hai máy. Nếu dùng tiện ích, đóng gói cùng thư mục ảnh cũ theo [README](../README.md#install) rồi nhấn **Reload** ở `chrome://extensions`. Giữ nguyên đường dẫn tiện ích.
8. Trên máy giữ tiến độ chính, mở **Đồng bộ** trên bàn học hoặc **M → Đồng bộ** trong bản đồ. Nhập URL, publishable key, email và mật khẩu ứng dụng. Khi bảng trống, chọn **Bắt đầu đồng bộ từ máy này**. Trên điện thoại đăng nhập cùng tài khoản. Chọn **Dùng bản Supabase** nếu điện thoại chưa có thay đổi cần giữ. Chọn **Gộp học tập và điểm danh** khi có tiến độ riêng.
9. Muốn dùng bản đồ cũ trên điện thoại, chọn **Lưu bản đồ riêng lên Supabase** từ máy có đủ 25 ảnh và xác nhận nếu bạn có quyền lưu. Trong bản web trên điện thoại chọn **Nhận bản đồ riêng từ Supabase**. Dùng HTTPS, cho phép bộ nhớ trang. Web kiểm tra từng ảnh rồi lưu vào bộ nhớ đệm. Không cần chọn tệp trên điện thoại. Gỡ bản đồ trong trình duyệt chỉ xóa bản trên trình duyệt đó.

## Quyền và dữ liệu

| Bảng | Dữ liệu theo tài khoản | Cột được cập nhật |
|---|---|---|
| `public.payai_progress` | Một bản lưu tiến độ phiên bản 2, tối đa 12 MiB JSON | `revision`, `backup` |
| `public.payai_maps` | Bộ ảnh riêng tùy chọn, tối đa 10 MiB JSON | `pack` |

Cả hai bảng có khóa chính `user_id` tham chiếu Auth. Xóa người dùng Auth cũng xóa dữ liệu gắn với người đó. Vai trò `authenticated` có USAGE trên schema public, SELECT và INSERT trên hai bảng và UPDATE theo cột. RLS so khớp `auth.uid()` với chủ sở hữu trong cả USING và WITH CHECK. Không cấp DELETE hoặc TRUNCATE. Quản trị viên dự án vẫn có thể truy cập. Không nhập thông tin tài chính thật hay khóa vào ghi chú, minh chứng.

Đồng bộ bao gồm bài học, ghi chú, minh chứng, điểm danh, đội hình, vật phẩm và thiết lập trò chơi. Vị trí đi bộ thuộc từng máy. Phiên đăng nhập do Supabase Auth quản lý tại trình duyệt. Thư Gmail, thông tin đăng nhập, ảnh tùy biến cá nhân và bộ 25 ảnh không nằm trong bản lưu tiến độ. Không dùng chung hồ sơ trình duyệt giữa nhiều người vì đăng xuất giữ tiến độ cục bộ.

## Kiểm tra sau khi cài

- Điểm danh ở PC rồi đóng bảng. Mở điện thoại, chọn **Đồng bộ ngay**. Ngày hiện tại chỉ ghi một lần theo giờ Việt Nam.
- Đánh dấu hoàn thành một bài trên điện thoại. Kiểm tra trên PC sau khi đưa tab về trước. Tự đồng bộ chạy khi mở, khi có thay đổi, khi kết nối lại và khoảng 90 giây một lần khi tab hiện. Đóng bài đang mở để nhận bản mới. Trong bảng Đồng bộ dùng nút thủ công.
- Khi mất mạng, máy giữ tiến độ cục bộ. Nếu hai bên cùng thay đổi, ứng dụng hỏi chọn phiên bản. Ghi lên đám mây chỉ thành công khi số phiên bản vẫn khớp. Gộp giữ đội hình, vật phẩm, XP và kết quả trùng của máy hiện tại. Gộp hợp các ngày, dấu tích, ghi chú, bài đã hoàn thành và dấu ấn. Muốn truyền thao tác hoàn tác hoặc thay đội hình, dùng bản đầy đủ phù hợp. Luôn sao lưu trước khi thay.
- Nếu báo thiếu quyền, kiểm tra đúng dự án, đúng email, kết quả truy vấn kiểm tra và quyền Data API. Không tắt RLS để xử lý lỗi. Nếu tiện ích gặp lỗi mạng, thử đăng nhập trên web để phân biệt vấn đề cấu hình và mạng của Chrome.

Xem [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [khóa API](https://supabase.com/docs/guides/getting-started/api-keys) và [giá Supabase](https://supabase.com/pricing). Gói Free hiện gồm 500 MB database và 5 GB egress. Dự án Free có thể bị tạm dừng sau một tuần không hoạt động. Bộ ảnh được lưu dưới dạng JSON trong database. Chỉ đồng bộ ảnh khi cần.

## Kiểm thử độc lập

- `node --test` kiểm tra logic. `node tools/check-roadmap-ui.mjs` dùng Playwright với hai trình duyệt cô lập và API giả. Đặt `PAYAI_TEST_MEDIA` trỏ tới media.js cục bộ để thử chuyển ảnh.
- `node tools/check-supabase.cjs` dùng PGlite 0.3.15 khi có sẵn qua NODE_PATH. Tệp thử khởi tạo PostgreSQL trong bộ nhớ với hai tài khoản giả và mô phỏng auth.uid(). Không kết nối dự án thật.
- `payai/vendor/auth.js` là bản đóng gói trình duyệt của AuthClient từ @supabase/auth-js 2.120.1 và tslib 2.8.1 bằng esbuild 0.25.12 theo giấy phép đính kèm. Không tải mã thực thi từ bên ngoài khi chạy tiện ích.

## Prompt bàn giao sau khi triển khai

> Tiếp tục kiểm tra PayAI trên phiên bản tôi đã đẩy lên GitHub. Đọc docs/payai-supabase.md, migration và truy vấn kiểm tra chỉ đọc. Xác minh phiên bản đang chạy trên web và tiện ích. Không tự push, cài thêm gói, tạo khóa, cấp quyền, thay đổi Supabase hay gửi dữ liệu riêng. Chỉ kiểm tra trên hệ thống thật khi tôi đã cho phép cụ thể. Không yêu cầu mật khẩu hoặc secret trong chat.
>
> Xác nhận hai bảng bật RLS và có đúng quyền tối thiểu. Sau khi tôi đăng nhập, hướng dẫn thử hai thiết bị bằng dữ liệu thử đã được phép. Kiểm tra điểm danh qua nửa đêm Việt Nam, ghi chú ngoại tuyến, xung đột đồng thời, đăng xuất, đăng nhập lại, khôi phục JSON và nhận bản đồ cũ trên iPhone. Không dùng SQL Editor quyền quản trị để chứng minh cách ly người dùng. Ghi rõ từng kết quả đã kiểm chứng và phần còn thiếu.
>
> Sau đó đánh giá việc chỉ tải số phiên bản trước khi tải bản lưu, hiển thị khác biệt từng ghi chú khi xung đột và thêm lịch sử khôi phục có giới hạn dung lượng. Báo rõ dự kiến sử dụng tài nguyên trước khi thay đổi. Chạy lại kiểm thử có sẵn và kiểm tra mã thoát lẫn log. Nếu bị chặn, ghi bước tái hiện và cách tiếp tục an toàn.
