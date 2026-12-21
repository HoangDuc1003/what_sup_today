# 🎮 What's Up Today — PayAI

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-172237?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![Chrome](https://img.shields.io/badge/Chrome_MV3-186750?style=for-the-badge&logo=googlechrome&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=nodedotjs&logoColor=white)
[![Tests](https://github.com/HoangDuc1003/what_sup_today/actions/workflows/tests.yml/badge.svg)](https://github.com/HoangDuc1003/what_sup_today/actions/workflows/tests.yml)

**Mở tab mới, nhận một nhiệm vụ kỹ thuật và lưu bằng chứng bạn đã giải được nó.**

[🎮 Mở PayAI trên web](https://what-sup-today.vercel.app/) · [🚀 Cài đặt](#install) · [📚 72 nhiệm vụ](reports/payai-roadmap.md) · [🧪 Tiêu chí nghiệm thu](reports/payai-production.md) · [📆 Lịch NVIDIA](reports/legacy-planner.md)

</div>

## 📸 Giao diện

| Nhiệm vụ hiện tại | Lịch thi và sự kiện |
|:---:|:---:|
| [![Bắt đầu ở Cảng Java](reports/images/payai-start.png)](reports/images/payai-start.png) | [![Lọc sự kiện AI, Systems và thuật toán](reports/images/payai-events.png)](reports/images/payai-events.png) |

Ảnh chụp từ bản Chrome New Tab có thể dựng trực tiếp từ repo. Bản đồ nhập vai dùng gói hình riêng trên máy người chơi.

## ✨ Tính năng

- **Tab mới của Chrome** · Vào thẳng PayAI. Bảy lối tắt nằm bên trái. Thư, Sự kiện và Google nằm bên phải. Nhấn `/` hoặc bấm Google để tìm kiếm.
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

[Mở PayAI](https://what-sup-today.vercel.app/) để học bằng cùng giao diện với tab mới. Chưa có bộ ảnh thì dùng bàn học với sáu vùng, lịch 10 tuần, bài thực hành, sổ tay và các mốc nghiệm thu.

1. Để chơi với hình trên máy, chọn **Bật bản đồ** và mở `extension-dist/media.js` của bản đã đóng gói đủ 25 ảnh. Web kiểm tra từng ảnh rồi lưu vào bộ nhớ đệm trên trình duyệt. Dữ liệu ảnh không được tải lên. Khi đổi trình duyệt hoặc xóa dữ liệu trang, chọn lại tệp. Nhấn **M → Quản lý bản đồ** để gỡ ảnh và giữ tiến độ.
2. Lần đầu vào giao diện mới, web đọc các bài PayAI đã hoàn thành và minh chứng trong lịch v2 trên cùng trang. Lịch cũ được giữ nguyên. Web và tiện ích lưu riêng. Chọn **Sao lưu** hoặc **M → Xuất tiến độ** rồi nhập JSON ở bản kia. Khi nhập bản lưu game, hãy xuất bản hiện tại trước khi xác nhận thay thế.
3. Web mở hộp thư qua Gmail và tải lịch công khai khi mở **Sự kiện**. Nếu nguồn hạn chế truy cập từ trình duyệt, dùng liên kết đến ban tổ chức. Tiện ích Chrome có thêm xem trước thư khi được cấp quyền và cập nhật nền.

[Lịch PayAI cũ](https://what-sup-today.vercel.app/#payai) và [lịch NVIDIA](https://what-sup-today.vercel.app/#nvidia) vẫn hoạt động. Để dùng bản đồ cũ cục bộ, chạy `node tools/prepare-payai-assets.cjs "D:\Assets\FireRed"` rồi mở `index.html`. Xem [hướng dẫn lịch, đồng bộ và lịch sử NAB](reports/legacy-planner.md).

</details>

## 🧭 Lộ trình thực hành

**[10 tuần · 270 giờ](reports/payai-roadmap.md)** từ 28/12/2026 đến 07/03/2027. Tám tuần 30 giờ và hai tuần 15 giờ quanh Tết. Mở **Sổ nhiệm vụ → Lịch 10 tuần** trong tiện ích hoặc `index.html#payai` trên web. Giữ 18 chương, 72 mã bài, 90 buổi bổ trợ và sáu mốc tự kiểm.

| Ngày | Bài dự án | Ôn tập | Tổng |
|---|---|---|---|
| T2, T5 | 2 bài × 3 giờ | DSA C++17 45 phút và tiếng Anh 30 phút | 7 giờ 15 phút |
| T3, T6 | Nghỉ dự án | DSA C++17 45 phút và tiếng Anh 30 phút | 1 giờ 15 phút |
| T4, T7 | 2 bài × 3 giờ | Tiếng Anh 30 phút | 6 giờ 30 phút |
| Chủ nhật | Nghỉ | Riêng 03/01 ôn bù ngày 01/01 | 0 giờ, riêng 03/01 là 75 phút |

Nghỉ từ 04 đến hết 10/02. Ngày làm dự án nên tách thành hai buổi. Lịch cuộn trên web chỉ dời bài trễ sang T2, T4, T5 hoặc T7. Có thể xem trước bài sau. Khi ghi tiến độ, hoàn tất giai đoạn hiện tại trước khi sang giai đoạn tiếp theo.

### 1. Payment Core · C1–C6

Dành **90 giờ đầu** cho Java, Spring Boot và PostgreSQL (45 giờ), kiểm chứng hệ thống (27 giờ), DSA C++17 (9 giờ) và tiếng Anh (9 giờ). Tập trung một câu hỏi trong mỗi bài. Trước khi sang Python, kiểm tra ba việc sau.

1. [C5.3 · Kiểm thử ví nóng](reports/payai-roadmap.md#pay-w05-3). Hai lệnh khác khóa cùng chuyển 80.000 VND từ 100.000 VND. Một thành công, một bị từ chối. Lặp lại với cùng khóa để kiểm một ID duy nhất. Cả hai ca phải còn 20.000 VND và một cặp bút toán.
2. [C5.4 · Đo hai cách khóa](reports/payai-roadmap.md#pay-w05-4). So sánh khóa hàng với kiểm tra phiên bản trên cùng tải. Báo số giao dịch thành công mỗi giây, p95, p99, số lượt thử lại, lỗi và đối soát.
3. [C6.4 · Nghiệm thu](reports/payai-roadmap.md#pay-w06-4). Kiểm rollback, mất phản hồi sau commit, gửi lại, outbox và đối soát từ DB sạch. Nếu đã qua C6 theo bản cũ, giữ nguyên minh chứng và tự bổ sung phần đo còn thiếu.

### 2. Machine Learning · C7–C8

Chỉ đọc phần cần dùng của CS50P để xử lý CSV và phần Learning của CS50 AI để phân loại. So sánh quy tắc, logistic và XGBoost trên dữ liệu AML mô phỏng. Kiểm tra lệch lớp, precision, recall, AP, PR-AUC và ngân sách tối đa 20 cảnh báo/ngày. Khóa tập test trước khi chọn mô hình.

### 3. Deep Learning và AI Systems · C9–C18

Dùng micrograd của Karpathy để hiểu gradient rồi thử PyTorch. So điểm Python và Java qua ONNX, đo chi phí chấm điểm, kiểm tra phục hồi và trình bày kết quả. Tham khảo Stanford CS336 ở C14 khi cần phân tích hiệu năng tính toán. Chỉ thử GPU khi profiler chỉ ra lý do. Các khóa học là tài liệu chọn lọc trong giờ dự án.

[Sổ tay thực hành](payai/learn/index.html) có 162 bài và buổi ôn kèm hình. Các bài thuật toán có mã C++17 và Java để đối chiếu. [Bảy phần tự kiểm](docs/payai-80-20.md) nằm trong 270 giờ. [Bảng đối chiếu cũ](docs/minipay-payai.md) giữ mối liên hệ với tiến độ trước đây.

Bấm **Mở bài học** trên thẻ nhiệm vụ hoặc **Học qua hình** trong lịch để xem sổ tay bên cạnh. Trên màn hình hẹp, bấm × hoặc Esc để quay về nhiệm vụ. Đóng sổ tay vẫn giữ phần minh chứng đang nhập. [Báo cáo đánh giá lộ trình](https://what-sup-today.vercel.app/docs/payai-review) có phân tích từng tuần, tám góc nhìn và sáu mốc nghiệm thu. Có thể mở [tệp HTML cục bộ](docs/payai-review.html) để xem lịch tương tác.

Dịch vụ Java và mô hình Python là sản phẩm người học tự xây trong quá trình thực hành. Repo này cung cấp ứng dụng học tập, câu hỏi và tiêu chí kiểm chứng.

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
node tools/check-learn.cjs
node tools/check-roadmap-ui.mjs
```

Khi có bộ hình, truyền thư mục PNG vào `tools/check-extension.cjs` để kiểm tra cả hai giao diện. Chạy `node tools/check-payai-ui.cjs` sau khi đã tạo gói hình cho bản web.

## 🎧 Tài nguyên

Âm thanh từ [Ninja Adventure](https://github.com/sparklinlabs/superpowers-asset-packs/tree/master/ninja-adventure). Xem giấy phép [âm thanh](payai/audio-license.txt), [Inter](payai/inter-license.txt) và [phông pixel](payai/pixel-license.txt). Bộ hình trò chơi bên ngoài không được phân phối trong repo này.
