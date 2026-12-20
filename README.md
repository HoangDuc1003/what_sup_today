# 🎮 What's Up Today — PayAI

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-172237?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![Chrome](https://img.shields.io/badge/Chrome_MV3-186750?style=for-the-badge&logo=googlechrome&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=nodedotjs&logoColor=white)
[![Tests](https://github.com/HoangDuc1003/what_sup_today/actions/workflows/tests.yml/badge.svg)](https://github.com/HoangDuc1003/what_sup_today/actions/workflows/tests.yml)

**Mở tab mới, nhận một nhiệm vụ kỹ thuật và lưu bằng chứng bạn đã giải được nó.**

[🚀 Cài đặt](#install) · [📚 72 nhiệm vụ](reports/payai-roadmap.md) · [🧪 Tiêu chí nghiệm thu](reports/payai-production.md) · [📆 Lịch NVIDIA](reports/legacy-planner.md)

</div>

## 📸 Giao diện

| Nhiệm vụ hiện tại | Lịch thi và sự kiện |
|:---:|:---:|
| [![Bắt đầu ở Cảng Java](reports/images/payai-start.png)](reports/images/payai-start.png) | [![Lọc sự kiện AI, Systems và thuật toán](reports/images/payai-events.png)](reports/images/payai-events.png) |

Ảnh chụp từ bản Chrome New Tab có thể dựng trực tiếp từ repo. Bản đồ nhập vai dùng gói hình riêng trên máy người chơi.

## ✨ Tính năng

- **Tab mới của Chrome** · Mở nhanh Facebook, YouTube, ChatGPT, Gemini, Codeforces, LeetCode và Google Dịch. Gõ trực tiếp vào ô Google giữa sảnh rồi nhấn Enter. Bảy ứng dụng, Thư và Sự kiện nằm chung một hàng. Khi nhân vật di chuyển, hàng này thu gọn. Nhấn `/` hoặc bấm Google để tìm tiếp.
- **Học qua dự án** · Đọc yêu cầu, làm bài trong repo thực hành của bạn, ghi commit và kết quả test, trả lời câu hỏi rồi nhận thưởng. Mỗi chương có một bài vận dụng để tự đánh giá.
- **Sáu vùng nhập vai** · Với gói hình cục bộ, bắt đầu tại nhà, gặp giáo sư, chọn bạn đồng hành, khám phá bản đồ, đi vào cỏ để ôn tập và nhận vật phẩm. Trong sảnh, bấm biển tên để tự đi đến một trong sáu khu. Dùng WASD hoặc phím mũi tên để di chuyển, E để vào cửa và G để về sảnh.
- **[Lịch sự kiện](reports/payai-events.md)** · Kiểm tra Devpost, CNCF, Codeforces theo chu kỳ 60 phút khi Chrome hoạt động. Có bộ lọc, thời điểm cập nhật và dữ liệu lưu tạm khi mất kết nối.
- **[Gmail tùy chọn](reports/payai-mail.md)** · Mặc định mở thư chưa đọc. Sau khi cấu hình OAuth và cấp quyền, tiện ích kiểm tra hằng ngày và hiển thị tối đa 8 thư để mở trực tiếp trong Gmail.
- **Sao lưu** · Xuất và nhập tiến độ JSON. Bản tab mới có thể nhập minh chứng học từ bản web v2. Hãy xuất dữ liệu trước khi gỡ tiện ích, đổi đường dẫn hoặc chuyển máy.

<a id="install"></a>

## 🚀 Cài đặt

Dùng Node.js 22 hoặc 24 và Chrome 120 trở lên. Bản cơ bản không cần cài gói npm.

```powershell
git clone https://github.com/HoangDuc1003/what_sup_today.git
cd what_sup_today
node tools/build-extension.cjs
```

1. Mở `chrome://extensions` và bật **Developer mode**.
2. Chọn **Load unpacked**, trỏ tới thư mục **extension-dist** vừa tạo.
3. Mở tab mới và chọn **Mở bài thực hành** tại Cảng Java. Khi cập nhật mã, chạy lại lệnh đóng gói và chọn **Reload** trên thẻ tiện ích.

<details>
<summary><b>Chạy bản đồ với bộ ảnh cục bộ tương thích</b></summary>

Dùng thư mục chứa ảnh bạn có quyền sử dụng. Tên và SHA-256 phải khớp [21 ảnh nền tảng](payai/pictures.json) và [4 ảnh bổ sung cho tiện ích](extension/assets.json). Thay đường dẫn ví dụ bằng đường dẫn trên máy của bạn.

```powershell
node tools/build-extension.cjs "D:\Assets\FireRed"
```

Công cụ đọc và kiểm tra ảnh gốc khi đóng gói. Các ảnh này và bản đóng gói cá nhân được loại khỏi Git. Lệnh dựng cơ bản không có tham số sẽ đưa tiện ích trở lại giao diện trong ảnh chụp.

</details>

<details>
<summary><b>Bản web và lịch NVIDIA</b></summary>

Mở `index.html#nvidia` để dùng lịch NVIDIA. Khi có bộ ảnh phù hợp, chạy `node tools/prepare-payai-assets.cjs "D:\Assets\FireRed"` rồi mở `index.html` để chơi bản web. Bản này có bản đồ riêng, trận phản biện cuối chặng và bài minh họa huấn luyện trên dữ liệu tổng hợp. Bản web và tab mới dùng chung nội dung học, mỗi bản có kho lưu riêng. Xem [hướng dẫn lịch, đồng bộ và lịch sử NAB](reports/legacy-planner.md).

</details>

## 🧭 Lộ trình thực hành

**[10 tuần · 270 giờ](reports/payai-roadmap.md)** từ 28/12/2026 đến 07/03/2027. Tám tuần 30 giờ và hai tuần 15 giờ quanh Tết, gồm 216 giờ dự án, 27 giờ thuật toán và 27 giờ tiếng Anh. Vào **Sổ nhiệm vụ → Lịch 10 tuần** trong tab mới hoặc **Nhiệm vụ** trên web để mở từng ngày.

18 tuần gốc trở thành 18 chương, giữ nguyên mã, thứ tự 72 bài và sáu mốc nghiệm thu. [Sổ tay thực hành PayAI](payai/learn/index.html) có 72 bài và 90 buổi bổ trợ kèm hình. Mở từ thẻ nhiệm vụ hoặc lịch 10 tuần trong ứng dụng. [Bảng đối chiếu phiên bản PayAI cũ](docs/minipay-payai.md) tách phần ôn tùy chọn khỏi lịch chính. Tiến độ cũ được giữ theo mã bài. Bài cùng chủ đề không tự động được đánh dấu hoàn tất.

[Bảy phần tự kiểm 80/20](docs/payai-80-20.md) nằm trong 270 giờ.

Dịch vụ Java và mô hình Python là sản phẩm người học tự xây trong quá trình thực hành. Repo này cung cấp ứng dụng học tập, câu hỏi và tiêu chí kiểm chứng.

| Tuần học | Chương | Trọng tâm | Minh chứng cần tạo |
|---|---|---|---|
| 01–02 | 01–03 | Java, Spring Boot, PostgreSQL | CI thực thi test tích hợp, nâng cấp schema và kiểm tra quyền |
| 02–03 | 04–06 | Giao dịch và outbox | Retry sau khi mất phản hồi chỉ ghi tiền một lần |
| 04–05 | 07–09 | Python và ML | So sánh mô hình trên cùng ngân sách 20 cảnh báo mỗi ngày |
| 05–07 | 10–12 | ONNX và vận hành | So điểm Python với Java, khôi phục worker, đối soát |
| 08–09 | 13–15 | Hiệu năng và làm việc nhóm | Báo cáo k6, một PR sửa ticket mới và phản hồi review |
| 09–10 | 16–18 | Phát hành và phỏng vấn | Nhật ký phục hồi, bản chạy từ máy sạch và demo có số đo |

Vào **Sổ nhiệm vụ → Nghiệm thu** để lưu commit, lệnh chạy, số đo, lỗi cần sửa và link review cho từng chặng. Có thể xuất báo cáo văn bản và sao lưu JSON. Dữ liệu tự khai được tách khỏi XP. Xem [đối chiếu yêu cầu tuyển dụng và sáu mốc kiểm tra](reports/payai-production.md) trước khi ghi kết quả lên CV.

Chương 6 (tuần 3) có [công cụ đối soát bản xuất JSON](reports/payai-ledger.md) cho lỗi trước commit và mất phản hồi sau commit. Chạy `node tools/check-payai-ledger.cjs week6.json` từ repo học tập. Công cụ chỉ đọc tệp trên máy.

## 🧩 Cấu trúc và dữ liệu

| Thành phần | Trách nhiệm |
|---|---|
| [extension/](extension/) | Giao diện tab mới, bản đồ, tiến độ, service worker, lịch và Gmail |
| [payai/](payai/) | Lộ trình, ngân hàng câu hỏi, bản web, âm thanh và phông chữ |
| [index.html](index.html) | Điểm vào bản web và lịch NVIDIA |
| [tools/](tools/) | Đóng gói tài nguyên, dựng tiện ích và kiểm tra trình duyệt |
| [tests/](tests/) | Kiểm thử hồi quy và dữ liệu mô phỏng |
| [reports/](reports/) | Lộ trình, tiêu chí nghiệm thu và hướng dẫn vận hành |

Tab mới lưu tiến độ trên máy. Lịch dùng bộ nhớ cục bộ của tiện ích. Gmail chỉ lưu dữ liệu xem trước trong phiên Chrome và không đưa thư vào JSON tiến độ. Không commit cấu hình OAuth cục bộ hoặc khóa riêng. Chi tiết quyền truy cập nằm trong [hướng dẫn Gmail](reports/payai-mail.md).

## 🧪 Kiểm thử

```powershell
node --test
```

Kiểm tra giao diện tùy chọn với Playwright và Chromium. Lệnh kiểm tra tiện ích sử dụng hồ sơ tạm, mở tab mới thật và mô phỏng hộp thư. Số sự kiện trực tuyến phụ thuộc thời điểm chạy.

```powershell
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node tools/check-extension.cjs
node tools/check-roadmap-ui.mjs
```

Khi có bộ hình, truyền thư mục PNG vào `tools/check-extension.cjs` để kiểm tra cả hai giao diện. Chạy `node tools/check-payai-ui.cjs` sau khi đã tạo gói hình cho bản web.

## 🎧 Tài nguyên

Âm thanh từ [Ninja Adventure](https://github.com/sparklinlabs/superpowers-asset-packs/tree/master/ninja-adventure). Xem giấy phép [âm thanh](payai/audio-license.txt), [Inter](payai/inter-license.txt) và [phông pixel](payai/pixel-license.txt). Bộ hình trò chơi bên ngoài không được phân phối trong repo này.
