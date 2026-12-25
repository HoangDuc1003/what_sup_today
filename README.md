# PayAI

[![Tests](https://github.com/HoangDuc1003/what_sup_today/actions/workflows/tests.yml/badge.svg)](https://github.com/HoangDuc1003/what_sup_today/actions/workflows/tests.yml)

Todo app cho lịch học của mình, từ 25/12/2026 đến ngày vào OJT. Mở tab mới là thấy việc của hôm nay, việc nào từ mấy giờ đến mấy giờ.

[Mở trên web](https://what-sup-today.vercel.app/) · [Cài làm tab mới](#install) · [Nội dung 72 bài backend](reports/payai-roadmap.md)

## Dùng thế nào

- **Hôm nay** là danh sách việc theo giờ. Khối càng cao thì việc càng dài. Khối của giờ này có vạch đỏ và số phút còn lại. Tích xong thì khối mất màu.
- Bấm vào một việc để xem các bước, kết quả phải thấy, lệnh chạy và ô ghi kết quả.
- **Cả tuần** là thời khóa biểu bảy ngày: sáng, chiều, tối. Giờ học ở trường hiện sẵn, không việc nào xếp vào đó.
- **Thêm việc** của riêng bạn, có giờ hoặc không. Việc nào cũng đổi được giờ.
- Lỡ giờ thì bấm **Xếp lại từ bây giờ**. Bài chưa xong tự sang buổi kế, không có danh sách nợ.
- Bài đã xong được hỏi lại một câu sau 1, 3, 7 và 21 ngày.
- **Dữ liệu** là nơi sao lưu, xem bản cũ và đồng bộ hai máy.

Mỗi tuần nhiều nhất 27 giờ: 29 bài backend (C), 12 bài đưa mô hình AI ra chạy trên GPU (G), luyện C++, tiếng Anh, hồ sơ OJT và giờ dự phòng.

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
- Cập nhật mọi máy cùng lúc. Bản 1.x không biết danh sách việc và các bài G, nên máy cũ lưu là mất các phần này.
- Bản 2.0 đọc được bản lưu và tệp JSON của bản 1.x. Dữ liệu trò chơi cũ không hiện nữa nhưng vẫn nằm nguyên trong bản lưu.
- Tệp xuất ra có ghi chép cá nhân. Đừng đưa lên nơi công khai.

## Cấu trúc

| Tệp | Việc |
|---|---|
| `payai/play.html`, `app.js`, `app.css` | Màn hình |
| `payai/plan.js` | Lịch: giờ của từng ngày, thứ tự bài, nội dung từng việc |
| `payai/todo.js` | Luật của danh sách: việc nào vào giờ nào, chưa xong thì đi đâu |
| `payai/course.js`, `learn/`, `model.js` | Nội dung 72 bài C và 12 bài G |
| `payai/store.js`, `study.js`, `sync.js` | Bản lưu, so và gộp, đồng bộ |
| `tools/build-extension.cjs` | Đóng gói tab mới |
| `tools/check-payai-ledger.cjs` | [Đối soát sổ cái ở chương 6](reports/payai-ledger.md) |

Đổi giờ học của cả lịch thì sửa `payai/plan.js`, mỗi ngày là một dòng như `13:45 C 180, 19:15 OA 90`. Giờ học ở trường nằm ở `PaySchool` trong tệp này: thứ Ba và thứ Sáu, 7:00–17:00, từ 4/1 đến 18/4.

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
