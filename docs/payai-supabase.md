# Đồng bộ PayAI giữa điện thoại và máy tính

Dùng dự án Supabase riêng. Vùng West EU hiện tại dùng được. Cấu hình này dùng Auth và Data API. Không cần tạo Storage bucket, bật Realtime hay triển khai Edge Function.

## Cài đặt một lần

1. Ở mỗi thiết bị đã có dữ liệu, mở **Sao lưu → Xuất JSON** hoặc **M → Xuất tiến độ**. Cất tệp ở nơi riêng.
2. Trong Dashboard mở đúng dự án PayAI. Kiểm tra Data API bật và danh sách schema được công khai qua API có `public`. Giữ tùy chọn tự cấp quyền cho bảng mới ở trạng thái tắt. Giữ tự động bật RLS.
3. Mở **SQL Editor → New query**. Đọc rồi chạy nguyên [payai-supabase.sql](payai-supabase.sql) một lần. Tệp chạy trong một giao dịch. Nếu trùng tên bảng, dừng và kiểm tra cấu trúc hiện có. Không xóa bảng đang có dữ liệu. Nếu SQL Editor còn báo giao dịch lỗi, chạy `rollback;` trước truy vấn mới.
4. Mở một truy vấn mới, chạy [kiểm tra chỉ đọc](payai-supabase-verify.sql) rồi so với bảng ở mục [Đọc kết quả kiểm tra](#đọc-kết-quả-kiểm-tra).
5. Trong **Authentication → Providers**, kiểm tra Email đã bật. Trong **Authentication → Users → Add user → Create new user**, tạo một người dùng bằng email và mật khẩu riêng, xác nhận email theo cấu hình dự án. Với ứng dụng cá nhân, có thể tắt tự đăng ký công khai. Dùng cùng một tài khoản ứng dụng ở cả hai máy.
6. Trong **Connect** lấy Project URL dạng `https://…supabase.co`. Trong **Settings → API Keys** lấy khóa **Publishable** hiện có dạng `sb_publishable_…`. Nhập trực tiếp trong PayAI. Không nhập secret, service role, mật khẩu database hoặc mật khẩu đăng nhập Dashboard. Không lưu bất kỳ thông tin đăng nhập nào vào Git.
7. Cập nhật cả hai nơi trước khi ghép máy.
   - Web: đưa nhánh có đồng bộ vào `main`, chờ Vercel triển khai, rồi mở https://what-sup-today.vercel.app/extension/cloud.js. Thấy mã nguồn là bản mới. Thấy 404 là bản cũ, chưa có nút Đồng bộ. Mở https://what-sup-today.vercel.app/extension/branch.js theo cùng cách để biết web đã có nhánh bài học.
   - Tiện ích: đóng gói cùng thư mục ảnh cũ theo [README](../README.md#install) rồi nhấn **Reload** ở `chrome://extensions`. Thẻ tiện ích phải ghi phiên bản 1.6.0 trở lên. Bản 1.5.0 chưa biết phần dự đoán, giảng lại và lịch ôn, nên đồng bộ từ đó sẽ bỏ mất các phần này. Giữ nguyên đường dẫn thư mục, vì đổi đường dẫn là Chrome coi như tiện ích khác và tiến độ cũ không theo sang.
   - iPhone cần iOS 16 trở lên.
8. Trên máy giữ tiến độ chính, mở **Đồng bộ** trên bàn học hoặc **M → Đồng bộ** trong bản đồ. Nhập URL, publishable key, email và mật khẩu ứng dụng. Khi bảng trống, chọn **Bắt đầu đồng bộ từ máy này**. Trên điện thoại đăng nhập cùng tài khoản. Chọn **Dùng bản Supabase** nếu điện thoại chưa có thay đổi cần giữ. Chọn **Gộp học tập và điểm danh** khi có tiến độ riêng.
9. Muốn dùng bản đồ cũ trên điện thoại, chọn **Lưu bản đồ riêng lên Supabase** từ máy có đủ 25 ảnh và xác nhận nếu bạn có quyền lưu. Trong bản web trên điện thoại chọn **Nhận bản đồ riêng từ Supabase**. Dùng HTTPS, cho phép bộ nhớ trang. Web kiểm tra từng ảnh rồi lưu vào bộ nhớ đệm. Không cần chọn tệp trên điện thoại. Gỡ bản đồ trong trình duyệt chỉ xóa bản trên trình duyệt đó.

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
| `public.payai_maps` | Bộ ảnh riêng tùy chọn, tối đa 10 MiB JSON | `pack` |

Cả hai bảng có khóa chính `user_id` tham chiếu Auth. Xóa người dùng Auth cũng xóa dữ liệu gắn với người đó. Vai trò `authenticated` có USAGE trên schema public, SELECT và INSERT trên hai bảng và UPDATE theo cột. RLS so khớp `auth.uid()` với chủ sở hữu trong cả USING và WITH CHECK. Không cấp DELETE hoặc TRUNCATE. Quản trị viên dự án vẫn có thể truy cập. Không nhập thông tin tài chính thật hay khóa vào ghi chú, minh chứng.

Đồng bộ bao gồm bài học, ghi chú, minh chứng, điểm danh, đội hình, vật phẩm và thiết lập trò chơi. Vị trí đi bộ thuộc từng máy. Phiên đăng nhập do Supabase Auth quản lý tại trình duyệt. Thư Gmail, thông tin đăng nhập, ảnh tùy biến cá nhân và bộ 25 ảnh không nằm trong bản lưu tiến độ. Không dùng chung hồ sơ trình duyệt giữa nhiều người vì đăng xuất giữ tiến độ cục bộ.

## Đồng bộ hoạt động thế nào

- **Hỏi số phiên bản trước.** Tự đồng bộ chạy khi mở, khi có thay đổi, khi có mạng lại và khoảng 90 giây một lần lúc tab đang hiện. Mỗi lần chỉ hỏi `revision`. Bản lưu chỉ được tải về khi số trên Supabase mới hơn hoặc máy này chưa đồng bộ lần nào. Đang mở bài thì PayAI chờ bạn đóng bài rồi mới nhận.
- **Gõ ghi chú không gửi liên tục.** Khi con trỏ đang ở ô ghi chú, PayAI gửi nhiều nhất hai lần mỗi phút, và gửi ngay khi bạn đóng bài hoặc rời trang.
- **Hai máy cùng sửa thì hỏi.** Bảng Đồng bộ liệt kê từng ghi chú, nháp, minh chứng và nghiệm thu khác nhau, đặt hai bản cạnh nhau, tô vàng chỗ khác và ghi trước kết quả nếu gộp. Chỉ một máy sửa thì lấy máy đó. Cả hai cùng sửa một ghi chú thì giữ cả hai đoạn. Nghiệm thu chương không nối được nên giữ bản trên máy đang gộp. Ghép quá 4.000 ký tự thì PayAI dừng và nêu tên bài cần rút gọn.
- **Gộp không xóa.** Gộp hợp ngày điểm danh, dấu tích, ghi chú, bài đã xong và dấu ấn, giữ đội hình, vật phẩm, XP của máy đang gộp. Muốn truyền thao tác hoàn tác hoặc thay đội hình, chọn **Dùng bản máy này** hoặc **Dùng bản Supabase**.
- **Phiên bản cũ.** Mỗi máy tự giữ tối đa 10 bản, tổng không quá 1 triệu ký tự: một bản trước thay đổi đầu tiên mỗi ngày và bản bị thay khi gộp, nhập hoặc chọn một phía. Mở ở **Sao lưu → Phiên bản cũ** hoặc **M → Phiên bản cũ**. Khôi phục ở một máy được gửi sang máy kia như một lần sửa. Các bản này không lên Supabase, nên vẫn cần xuất JSON định kỳ.
- **Mất mạng.** Máy giữ tiến độ cục bộ và gửi khi có mạng. Ghi lên Supabase chỉ thành công khi số phiên bản còn khớp.
- **Không xóa dòng bằng tay** trong hai bảng. Nếu đã xóa, mở máy có bản đầy đủ nhất trước và chọn **Bắt đầu đồng bộ từ máy này**.
- **Safari trên iPhone xóa dữ liệu trang** sau 7 ngày bạn không chạm vào trang, trừ khi đã [thêm vào Màn hình chính](https://webkit.org/tracking-prevention/). Ứng dụng trên Màn hình chính có bộ nhớ riêng, nên đăng nhập và nhận bản đồ lại ở đó.

Nếu báo thiếu quyền, kiểm tra đúng dự án, đúng email, kết quả truy vấn kiểm tra và quyền Data API. Không tắt RLS để xử lý lỗi. Nếu tiện ích gặp lỗi mạng, thử đăng nhập trên web để phân biệt vấn đề cấu hình và mạng của Chrome.

## Thử hai thiết bị bằng dữ liệu thử

Chuẩn bị để không đụng tiến độ thật:

- Tạo hai người dùng thử trong **Authentication → Users**, tách khỏi tài khoản học.
- Máy tính: mở web trong **cửa sổ ẩn danh** của Chrome. iPhone: mở web trong **một thẻ riêng tư** của Safari và giữ thẻ đó tới khi xong. Hai nơi này bắt đầu với bộ nhớ trống. Tiến độ trong tiện ích và trong Safari thường không bị ảnh hưởng.

| Bước | Làm | Phải thấy |
|---|---|---|
| 1. Bản đầu tiên | Máy tính: điểm danh, mở một bài, ghi `thử máy tính`, bấm **Đã xong**. Mở **Đồng bộ**, đăng nhập tài khoản thử 1, chọn **Bắt đầu đồng bộ từ máy này** | `Đã đồng bộ` kèm giờ |
| 2. Nhận bản | iPhone: đăng nhập tài khoản thử 1, chọn **Dùng bản Supabase** | Có bài đã xong và ghi chú. Mở điểm danh thấy nút **Đã điểm danh hôm nay** bị khóa |
| 3. Đội hình | iPhone: mở **Charcadet**, chọn đi cùng, xem xong một bài trong **Xem một khóa học**, rồi **Đồng bộ ngay**. Máy tính: **Đồng bộ ngay** | Máy tính có Charcadet, bài mới đã xem, cùng XP và xu |
| 4. Thưởng | Máy tính: mở lại bài ở bước 1, bấm **Nhận thưởng**, rồi **Đồng bộ ngay**. iPhone: **Đồng bộ ngay** rồi mở bài đó | iPhone không còn nút **Nhận thưởng**, XP và xu bằng máy tính |
| 5. Tải lại | Tải lại trang ở cả hai máy | Không mất dữ liệu, không hỏi đăng nhập lại |
| 6. Mất mạng | iPhone: bật chế độ máy bay, ghi thêm `ngoại tuyến`, tắt chế độ máy bay. Đợi tối đa 90 giây. Máy tính: **Đồng bộ ngay** | Máy tính có ghi chú mới mà iPhone không cần bấm gì |
| 7. Xung đột | iPhone bật chế độ máy bay. Sửa cùng một ghi chú ở hai máy, máy tính **Đồng bộ ngay** trước, rồi tắt chế độ máy bay | iPhone báo có hai bản. Mở **Đồng bộ** thấy hai đoạn cạnh nhau, phần khác tô vàng. Bấm **Gộp học tập và điểm danh** thì ghi chú còn đủ hai đoạn |
| 8. Khôi phục | Máy tính: **Sao lưu → Xuất JSON**, bấm **Hoàn tác** một bài, rồi **Nhập JSON → Thay bằng tệp** | Bài đã xong trở lại, bản vừa bị thay nằm trong **Phiên bản cũ** |
| 9. Cách ly | Mở trình duyệt khác, đăng nhập tài khoản thử 2 | `Chưa có bản trên Supabase`, không thấy dữ liệu của tài khoản 1 |

Riêng bản đồ 25 ảnh thử bằng tài khoản học và thẻ Safari thường, vì thẻ riêng tư không giữ ảnh. Tiện ích: **Đồng bộ → Lưu bản đồ riêng lên Supabase**. iPhone: **Đồng bộ → Nhận bản đồ riêng từ Supabase**, chờ trang tải lại, đóng hẳn Safari rồi mở lại. Bản đồ vẫn còn là đạt. Nếu nút **Bật bản đồ** hiện lại, Safari đã không giữ ảnh.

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

- `node --test` kiểm tra logic. `node tools/check-roadmap-ui.mjs` dùng Playwright với hai trình duyệt cô lập và API giả. Đặt `PAYAI_TEST_MEDIA` trỏ tới media.js cục bộ để thử chuyển ảnh và kiểm mọi NPC chạm tới được ở cỡ iPhone. Đây là giả lập, không thay cho iPhone thật.
- `node tools/check-supabase.cjs` dùng PGlite 0.3.15 khi có sẵn qua NODE_PATH. Tệp thử khởi tạo PostgreSQL trong bộ nhớ với hai tài khoản giả và mô phỏng auth.uid(). Không kết nối dự án thật, nên chưa thay được bước 9 ở trên.
- `payai/vendor/auth.js` là bản đóng gói trình duyệt của AuthClient từ @supabase/auth-js 2.120.1 và tslib 2.8.1 bằng esbuild 0.25.12 theo giấy phép đính kèm. Không tải mã thực thi từ bên ngoài khi chạy tiện ích.

## Prompt bàn giao

Dùng [PROMPT-PayAI.md](PROMPT-PayAI.md) cho phiên làm việc tiếp theo.
