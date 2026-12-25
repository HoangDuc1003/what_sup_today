# Đồng bộ PayAI giữa điện thoại và máy tính

Dùng dự án Supabase riêng. Vùng West EU hiện tại dùng được. Cấu hình này dùng Auth và Data API. Không cần tạo Storage bucket, bật Realtime hay triển khai Edge Function.

## Cài đặt một lần

1. Ở mỗi thiết bị đã có dữ liệu, mở **Dữ liệu → Xuất tệp**. Cất tệp ở nơi riêng.
2. Trong Dashboard mở đúng dự án PayAI. Kiểm tra Data API bật và danh sách schema được công khai qua API có `public`. Giữ tùy chọn tự cấp quyền cho bảng mới ở trạng thái tắt. Giữ tự động bật RLS.
3. Mở **SQL Editor → New query**. Đọc rồi chạy nguyên [payai-supabase.sql](payai-supabase.sql) một lần. Tệp chạy trong một giao dịch. Nếu trùng tên bảng, dừng và kiểm tra cấu trúc hiện có. Không xóa bảng đang có dữ liệu. Nếu SQL Editor còn báo giao dịch lỗi, chạy `rollback;` trước truy vấn mới.
4. Mở một truy vấn mới, chạy [kiểm tra chỉ đọc](payai-supabase-verify.sql) rồi so với bảng ở mục [Đọc kết quả kiểm tra](#đọc-kết-quả-kiểm-tra).
5. Trong **Authentication → Providers**, kiểm tra Email đã bật. Trong **Authentication → Users → Add user → Create new user**, tạo một người dùng bằng email và mật khẩu riêng, xác nhận email theo cấu hình dự án. Với ứng dụng cá nhân, có thể tắt tự đăng ký công khai. Dùng cùng một tài khoản ứng dụng ở cả hai máy.
6. Trong **Connect** lấy Project URL dạng `https://…supabase.co`. Trong **Settings → API Keys** lấy khóa **Publishable** hiện có dạng `sb_publishable_…`. Nhập trực tiếp trong PayAI. Không nhập secret, service role, mật khẩu database hoặc mật khẩu đăng nhập Dashboard. Không lưu bất kỳ thông tin đăng nhập nào vào Git.
7. Cập nhật cả hai nơi trước khi ghép máy.
   - Web: gộp vào `main`, chờ Vercel triển khai, rồi mở https://what-sup-today.vercel.app/payai/sync.js. Thấy mã nguồn là bản 2.0. Thấy 404 là bản cũ.
   - Tiện ích: chạy `node tools/build-extension.cjs` theo [README](../README.md#install) rồi nhấn **Reload** ở `chrome://extensions`. Thẻ tiện ích phải ghi 2.0.0. Bản cũ hơn không biết danh sách việc và các bài G, nên đồng bộ từ đó sẽ bỏ mất các phần này. Giữ nguyên đường dẫn thư mục, vì đổi đường dẫn là Chrome coi như tiện ích khác và tiến độ cũ không theo sang.
   - iPhone cần iOS 16 trở lên.
8. Trên máy giữ tiến độ chính, mở **Dữ liệu**. Nhập URL, publishable key, email và mật khẩu ứng dụng. Khi bảng trống, chọn **Bắt đầu từ máy này**. Trên điện thoại đăng nhập cùng tài khoản. Chọn **Dùng bản Supabase** nếu điện thoại chưa có gì cần giữ, hoặc **Gộp cả hai**.

## Đọc kết quả kiểm tra

Truy vấn trả về đúng hai dòng, `payai_maps` và `payai_progress`. Ít hơn hai dòng nghĩa là migration chưa chạy hoặc chạy ở dự án khác. Nhiều hơn hai dòng nghĩa là có chính sách lạ, và một chính sách thêm có thể mở rộng quyền đọc.

| Cột | Phải thấy | Nếu khác |
|---|---|---|
| `rls_enabled` | `true` | Dừng, chưa đồng bộ. Mọi tài khoản có thể đọc dữ liệu của nhau. |
| `policyname` | `payai_own_map`, `payai_own_progress` | Để trống là bảng chưa có chính sách. Tên khác là ai đó đã sửa. |
| `roles` | Chỉ có `authenticated` | Có `public` hoặc `anon` là mở rộng hơn mức cần. |
| `read_condition`, `write_condition` | Cả hai cột ghi `(( SELECT auth.uid() AS uid) = user_id)` | `true` hoặc để trống là không lọc theo chủ sở hữu. |
| `schema_usage`, `can_read`, `can_insert` | `true` | Ứng dụng sẽ báo thiếu quyền. |
| `anon_access` | `false` | Người chưa đăng nhập có quyền trên bảng, chỉ còn RLS chặn. |
| `can_delete_or_truncate` | `false` | Một tài khoản có thể xóa sạch bảng, vì RLS không chặn TRUNCATE. |
| `editable_columns` | Chỉ `pack` ở `payai_maps`. Chỉ `revision` và `backup` ở `payai_progress` | Có `user_id` là rộng hơn mức cần. RLS vẫn chặn chuyển dòng sang người khác. |

Hai loại quyền dễ nhầm:

- **SQL Editor** chạy bằng vai trò quản trị, bỏ qua RLS. Ở đây bạn thấy mọi dòng, kể cả khi chính sách đúng. Truy vấn trên chỉ cho biết cấu hình, không chứng minh hai người dùng đã tách nhau.
- **Tài khoản đăng nhập trong PayAI** chạy bằng vai trò `authenticated` và bị RLS giới hạn. Muốn chứng minh cách ly, làm bước 9 của phần thử hai thiết bị: tài khoản thứ hai không được thấy bản của tài khoản thứ nhất.

## Quyền và dữ liệu

| Bảng | Dữ liệu theo tài khoản | Cột được cập nhật |
|---|---|---|
| `public.payai_progress` | Một bản lưu tiến độ phiên bản 2, tối đa 12 MiB JSON | `revision`, `backup` |
| `public.payai_maps` | Bộ ảnh bản đồ của bản 1.x. Bản 2.0 không đọc, không ghi, không xóa | `pack` |

Cả hai bảng có khóa chính `user_id` tham chiếu Auth. Xóa người dùng Auth cũng xóa dữ liệu gắn với người đó. Vai trò `authenticated` có USAGE trên schema public, SELECT và INSERT trên hai bảng và UPDATE theo cột. RLS so khớp `auth.uid()` với chủ sở hữu trong cả USING và WITH CHECK. Không cấp DELETE hoặc TRUNCATE. Quản trị viên dự án vẫn có thể truy cập. Không nhập thông tin tài chính thật hay khóa vào ghi chú, minh chứng.

Đồng bộ bao gồm việc đã tích, việc tự thêm, giờ đã đổi, bài đã xong, kết quả, ghi chú và lịch nhớ lại. Dữ liệu trò chơi của bản 1.x vẫn nằm nguyên trong bản lưu. Phiên đăng nhập do Supabase Auth quản lý tại trình duyệt và không nằm trong bản lưu. Không dùng chung hồ sơ trình duyệt giữa nhiều người vì đăng xuất giữ tiến độ cục bộ.

## Đồng bộ hoạt động thế nào

- **Hỏi số phiên bản trước.** Tự đồng bộ chạy khi mở, khi có thay đổi, khi có mạng lại và khoảng 90 giây một lần lúc tab đang hiện. Mỗi lần chỉ hỏi `revision`. Bản lưu chỉ được tải về khi số trên Supabase mới hơn hoặc máy này chưa đồng bộ lần nào. Đang gõ thì PayAI chờ bạn rời ô rồi mới nhận.
- **Gõ chữ không gửi liên tục.** Khi con trỏ đang ở ô kết quả hoặc ghi chú, PayAI gửi nhiều nhất hai lần mỗi phút, và gửi ngay khi bạn rời ô hoặc rời trang.
- **Hai máy cùng sửa thì hỏi.** Trang Dữ liệu liệt kê từng kết quả và ghi chú khác nhau, đặt hai bản cạnh nhau, tô vàng chỗ khác và ghi trước kết quả nếu gộp. Chỉ một máy sửa thì lấy máy đó. Cả hai cùng sửa một ghi chú thì giữ cả hai đoạn. Ghép quá 4.000 ký tự thì PayAI dừng và nêu tên bài cần rút gọn.
- **Gộp không xóa.** Gộp hợp bài đã xong, kết quả và ghi chú của hai bên. Dấu tích, giờ và việc tự thêm lấy theo lần sửa mới hơn. Muốn truyền thao tác bỏ đánh dấu, chọn **Dùng bản máy này** hoặc **Dùng bản Supabase**.
- **Bản cũ.** Mỗi máy tự giữ tối đa 10 bản, tổng không quá 1 triệu ký tự: một bản trước thay đổi đầu tiên mỗi ngày và bản bị thay khi gộp, nhập hoặc chọn một phía. Mở ở **Dữ liệu → Sao lưu**. PayAI cũng giữ một bản trước khi nhận bản thiếu mục từ một máy chưa cập nhật. Khôi phục ở một máy được gửi sang máy kia như một lần sửa. Các bản này không lên Supabase, nên vẫn cần xuất tệp định kỳ.
- **Mất mạng.** Máy giữ tiến độ cục bộ và gửi khi có mạng. Ghi lên Supabase chỉ thành công khi số phiên bản còn khớp.
- **Không xóa dòng bằng tay** trong hai bảng. Nếu đã xóa, mở máy có bản đầy đủ nhất trước và chọn **Bắt đầu từ máy này**.
- **Safari trên iPhone xóa dữ liệu trang** sau 7 ngày bạn không chạm vào trang, trừ khi đã [thêm vào Màn hình chính](https://webkit.org/tracking-prevention/). Ứng dụng trên Màn hình chính có bộ nhớ riêng, nên đăng nhập lại ở đó.

Nếu báo thiếu quyền, kiểm tra đúng dự án, đúng email, kết quả truy vấn kiểm tra và quyền Data API. Không tắt RLS để xử lý lỗi. Nếu tiện ích gặp lỗi mạng, thử đăng nhập trên web để phân biệt vấn đề cấu hình và mạng của Chrome.

## Thử hai thiết bị bằng dữ liệu thử

Chuẩn bị để không đụng tiến độ thật:

- Tạo hai người dùng thử trong **Authentication → Users**, tách khỏi tài khoản học.
- Máy tính: mở web trong **cửa sổ ẩn danh** của Chrome. iPhone: mở web trong **một thẻ riêng tư** của Safari và giữ thẻ đó tới khi xong. Hai nơi này bắt đầu với bộ nhớ trống. Tiến độ trong tiện ích và trong Safari thường không bị ảnh hưởng.

| Bước | Làm | Phải thấy |
|---|---|---|
| 1. Bản đầu tiên | Máy tính: tích một bước của C1.1, ghi `thử máy tính`, bấm **Xong bài này**. Mở **Dữ liệu**, đăng nhập tài khoản thử 1, chọn **Bắt đầu từ máy này** | `Đã đồng bộ` kèm giờ |
| 2. Nhận bản | iPhone: đăng nhập tài khoản thử 1, chọn **Dùng bản Supabase** | C1.1 đã xong, còn ô tích và `thử máy tính` |
| 3. Chiều ngược lại | iPhone: xong bài G1.1 rồi **Đồng bộ ngay**. Máy tính: **Đồng bộ ngay** | Máy tính có G1.1 đã xong |
| 4. Bỏ đánh dấu | Máy tính: mở C1.1, bấm **Bỏ đánh dấu xong**, rồi **Đồng bộ ngay**. iPhone: **Đồng bộ ngay** | iPhone không còn C1.1 trong bài đã xong, chữ đã ghi vẫn còn |
| 5. Tải lại | Tải lại trang ở cả hai máy | Không mất dữ liệu, không hỏi đăng nhập lại |
| 6. Mất mạng | iPhone: bật chế độ máy bay, ghi thêm `ngoại tuyến` vào một bài, tắt chế độ máy bay. Đợi tối đa 90 giây. Máy tính: **Đồng bộ ngay** | Máy tính có ghi chú mới mà iPhone không cần bấm gì |
| 7. Xung đột | iPhone bật chế độ máy bay. Sửa cùng một ghi chú ở hai máy, máy tính **Đồng bộ ngay** trước, rồi tắt chế độ máy bay | iPhone báo có hai bản. Mở **Dữ liệu** thấy hai đoạn cạnh nhau, phần khác tô vàng. Bấm **Gộp cả hai** thì còn đủ hai đoạn |
| 8. Khôi phục | Máy tính: **Xuất tệp**, bỏ đánh dấu một bài, rồi **Nhập tệp → Thay bằng bản kia** | Bài đã xong trở lại, bản vừa bị thay nằm trong **bản cũ trên máy này** |
| 9. Cách ly | Mở trình duyệt khác, đăng nhập tài khoản thử 2 | `Supabase chưa có bản nào`, không thấy dữ liệu của tài khoản 1 |

Xong thì xóa hai người dùng thử trong Authentication. Dữ liệu của họ tự xóa theo.

## Dung lượng và chi phí

Gói Free hiện gồm 500 MB database và 5 GB egress mỗi tháng. Vượt mức thì bị thông báo rồi hạn chế, không tự tính tiền. Dự án Free có thể bị tạm dừng sau một tuần ít hoạt động. Xem [giá Supabase](https://supabase.com/pricing), [egress](https://supabase.com/docs/guides/platform/manage-your-usage/egress), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) và [khóa API](https://supabase.com/docs/guides/getting-started/api-keys).

Ước tính với bản lưu 100 KB, học 4 giờ mỗi ngày, sửa 100 lần: khoảng 40 MB egress mỗi tháng, so với khoảng 780 MB khi lần nào cũng tải cả bản lưu. Đây là phép tính, chưa đo trên dự án thật. Bộ ảnh khoảng 5 MB, chỉ chuyển khi bạn bấm.

**Chưa làm: lưu lịch sử ngay trên Supabase.** Việc này phải sửa cơ sở dữ liệu nên chờ bạn quyết định.

- Lợi ích: còn bản cũ khi mất cả hai máy, hoặc khi Safari đã xóa dữ liệu trang.
- Rủi ro: thêm bảng, chính sách và trigger. Trigger lỗi có thể chặn mọi lần đồng bộ. Phải chạy migration bằng tay.
- Chi phí: 10 bản khoảng 2 MB mỗi người, nằm trong 500 MB của gói Free, không phát sinh tiền.
- Cách thay thế không cần sửa: xuất JSON mỗi tuần và cất ở nơi riêng.

## Kiểm thử độc lập

- `node --test` kiểm tra logic. `node tools/check-roadmap-ui.mjs` dùng Playwright với hai trình duyệt cô lập và API giả. Đây là giả lập, không thay cho iPhone thật.
- `node tools/check-supabase.cjs` dùng PGlite 0.3.15 khi có sẵn qua NODE_PATH. Tệp thử khởi tạo PostgreSQL trong bộ nhớ với hai tài khoản giả và mô phỏng auth.uid(). Không kết nối dự án thật, nên chưa thay được bước 9 ở trên.
- `payai/vendor/auth.js` là bản đóng gói trình duyệt của AuthClient từ @supabase/auth-js 2.120.1 và tslib 2.8.1 bằng esbuild 0.25.12 theo giấy phép đính kèm. Không tải mã thực thi từ bên ngoài khi chạy tiện ích.

## Prompt bàn giao

Dùng [PROMPT-PayAI.md](PROMPT-PayAI.md) cho phiên làm việc tiếp theo.
