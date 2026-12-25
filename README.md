# PayAI

[![Tests](https://github.com/HoangDuc1003/what_sup_today/actions/workflows/tests.yml/badge.svg)](https://github.com/HoangDuc1003/what_sup_today/actions/workflows/tests.yml)

Mở tab mới là thấy đúng bài đang học. Làm từng bước, ghi kết quả thật, rồi sang bài sau.

[Mở trên web](https://what-sup-today.vercel.app/) · [Cài làm tab mới](#install) · [Nội dung 72 bài](reports/payai-roadmap.md)

## Một bài trông thế nào

| Bên trái: Làm | Bên phải: Phải thấy |
|---|---|
| Các bước, làm xong bước nào tích bước đó | Khi nào được tính là xong, kèm bảng kết quả mong đợi |
| Đề bài, lệnh chạy, gợi ý và mã mẫu, mở khi cần | Ô ghi kết quả bạn thấy |

- Tích đủ bước và ghi kết quả thì thanh ngang đầy cả hai bên.
- Bài đã xong được hỏi lại sau 1, 3, 7 và 21 ngày, mỗi lần một câu ở đầu trang.
- **Các bài** là lịch từ 28/12/2026 đến 9/5/2027: 29 bài backend (C) và 12 bài đưa mô hình AI ra chạy trên GPU (G). Những bài chưa xếp ngày nằm cuối trang.
- **Dữ liệu** là nơi sao lưu, xem bản cũ và đồng bộ hai máy.

<a id="install"></a>

## Cài làm tab mới của Chrome

Cần Node.js 22 và Chrome 120 trở lên. Không phải cài gói nào.

```powershell
git clone https://github.com/HoangDuc1003/what_sup_today.git
cd what_sup_today
node tools/build-extension.cjs
```

1. Mở `chrome://extensions`, bật **Developer mode**.
2. Chọn **Load unpacked**, trỏ tới thư mục `extension-dist`.

**Đang dùng bản 1.x:** xuất tệp tiến độ trước, chạy lại lệnh đóng gói, rồi bấm **Reload** trên đúng thẻ cũ. Không gỡ tiện ích và không đổi thư mục, vì Chrome gắn tiến độ với thư mục đó.

## Dữ liệu

- Tiến độ nằm trong trình duyệt. PayAI tự giữ tối đa 10 bản cũ trên máy.
- Dùng hai máy thì [đồng bộ bằng dự án Supabase của riêng bạn](docs/payai-supabase.md), hoặc **Xuất tệp** ở máy này rồi **Nhập tệp** ở máy kia.
- Cập nhật mọi máy cùng lúc. Bản 1.x không biết các bài G và ô tích từng bước, nên máy cũ lưu là mất các phần này.
- Bản 2.0 đọc được bản lưu và tệp JSON của bản 1.x. Dữ liệu trò chơi cũ không hiện nữa nhưng vẫn nằm nguyên trong bản lưu.
- Tệp xuất ra có ghi chép cá nhân. Đừng đưa lên nơi công khai.

## Cấu trúc

| Tệp | Việc |
|---|---|
| `payai/play.html`, `app.js`, `app.css` | Màn hình |
| `payai/plan.js` | Lịch: ngày nào học bài nào |
| `payai/course.js`, `learn/`, `model.js` | Nội dung 72 bài C và 12 bài G |
| `payai/store.js`, `study.js`, `sync.js` | Bản lưu, so và gộp, đồng bộ |
| `tools/build-extension.cjs` | Đóng gói tab mới |
| `tools/check-payai-ledger.cjs` | [Đối soát sổ cái ở chương 6](reports/payai-ledger.md) |

Các tệp `hr-*`, `skill-*`, `learning-resources.js` và `device-sync.js` là lịch học cũ. Chúng không lên web, chỉ còn để kiểm thử việc đọc tiến độ cũ.

## Kiểm thử

```powershell
node --test
```

Kiểm tra trên trình duyệt cần thêm Playwright:

```powershell
npm install --no-save --no-package-lock playwright@1.66.0
npx playwright install chromium
node tools/check-roadmap-ui.mjs
node tools/check-extension.cjs
```

Phông chữ [Inter](payai/inter-license.txt). Phần đăng nhập dùng [auth-js của Supabase](payai/vendor/auth-license.txt).
