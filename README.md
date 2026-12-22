# 🎮 What's Up Today — PayAI

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-172237?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![Chrome](https://img.shields.io/badge/Chrome_MV3-186750?style=for-the-badge&logo=googlechrome&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=nodedotjs&logoColor=white)
[![Tests](https://github.com/HoangDuc1003/what_sup_today/actions/workflows/tests.yml/badge.svg)](https://github.com/HoangDuc1003/what_sup_today/actions/workflows/tests.yml)

**Mở một vấn đề của PayAI, dự đoán kết quả rồi tự tay kiểm chứng.**

[🎮 Mở PayAI trên web](https://what-sup-today.vercel.app/) · [🚀 Cài đặt](#install) · [📚 72 nhiệm vụ](reports/payai-roadmap.md) · [🧪 Tiêu chí nghiệm thu](reports/payai-production.md)

</div>

## Hôm nay muốn khám phá gì?

Bạn tự chọn nhánh muốn học, không học theo ngày. Mọi khu, nhánh và bài đều mở. Bạn có thể dành cả tuần cho Python rồi quay lại Java bất cứ lúc nào.

| Bấm vào | Bung ra |
|---|---|
| Một tòa nhà ở sảnh | Khu đó, có ba nhà chương. Mỗi nhà là gốc của một nhánh |
| Một nhà chương | Bốn bài của nhánh, là bốn đồng xu nằm dọc đường |
| Một đồng xu | Sáu bước từ dễ đến khó: **Đoán thử, Xem mẫu, Tự làm, Kiểm chứng, Giảng lại, Đào sâu** |

- **Đồng xu cho biết bạn đi tới đâu.** Vòng quanh đồng xu đầy thêm 25% khi ghi dự đoán, 50% khi lưu kết quả chạy, 25% khi nhớ lại được. Đánh dấu xong thì đầy ngay. Khung vàng kèm mũi tên là bài được gợi ý, khung đỏ là bài tới hạn nhớ lại, mặt vàng là bài có kết quả chạy và đã nhớ lại được. Chọn bài khác vẫn được.
- **Ôn theo lời mời.** PayAI hẹn nhớ lại sau 1, 3, 7 rồi 21 ngày. Chưa nhớ thì hẹn lại hôm sau. Không có nhãn trễ hay nợ bài.
- **Trên điện thoại**, vào **Xem một khóa học → Harvard CS50P → File I/O**. Mở video, ghi mốc đang xem, bật **Đã xem** và **Để về máy làm**. Thời lượng gần đúng lấy theo mốc cuối phụ đề Harvard. Trình phát ngoài tự quản lý vị trí video.
- **Trên máy tính**, nhập JSON, mở **Để về máy làm** và chuyển từ File I/O đến C7.1. Thử đọc CSV, đối chiếu với SQL rồi tự đánh dấu thực hành. Xem khóa học không tự hoàn tất bài dự án.
- **Muốn đào sâu**, vào Ngân hàng rồi bấm đồng xu C5.3. Đoán trước chuyện gì xảy ra khi hai lệnh cùng rút 80.000 VND từ 100.000 VND. Đi từ sổ kép tới khóa DB hoặc bộ nhớ CPU, sau đó so hai phương án ở C5.4.
- **Tìm nhanh.** Trong **Bản đồ nhánh**, gõ một từ như `deadlock` để tới thẳng bài liên quan. **Sổ manh mối** giữ điều bạn đã đoán và kết quả bạn thấy. Nhấn L để mở thư viện khóa học.

![Sảnh trung tâm PayAI](docs/images/payai-lobby.jpg)

| 1 · Xưởng Java | 2 · Ngân hàng |
|---|---|
| ![Bản đồ Xưởng Java](docs/images/payai-map-1.jpg) | ![Bản đồ Ngân hàng](docs/images/payai-map-2.jpg) |
| **3 · Phòng AI** | **4 · Xưởng ONNX** |
| ![Bản đồ Phòng AI](docs/images/payai-map-3.jpg) | ![Bản đồ Xưởng ONNX](docs/images/payai-map-4.jpg) |
| **5 · Trạm hiệu năng** | **6 · Học viện** |
| ![Bản đồ Trạm hiệu năng](docs/images/payai-map-5.jpg) | ![Bản đồ Học viện](docs/images/payai-map-6.jpg) |

Ảnh chụp khi đã bật bản đồ, trước khi có đồng xu bài học. Repo không kèm bộ ảnh gốc. Khi chưa bật bản đồ, PayAI vẽ sáu tòa nhà thay thế và mở nhánh dạng cây:

| Màn hình chính | Nhánh bài học | Khóa học trên điện thoại |
|---|---|---|
| ![Sáu tòa nhà vẽ thay thế](docs/images/payai-journey.png) | ![Nhánh C5.3 với sáu bước](docs/images/payai-branch.png) | ![CS50P trên điện thoại](docs/images/payai-mobile.png) |

## Bạn đồng hành và kỹ năng

Từ bàn học, chọn **Bạn đồng hành → Đốm**. Trên bản đồ, vào **Đội hình → Đốm · Tiến hóa và ảnh riêng** hoặc chọn Đốm ở nhà giáo sư. Đốm là nhân vật pixel nguyên bản đi cùng bạn trên bản đồ và trong các trận ôn tập.

- Khi đang đi cùng Đốm, hoàn thành một nhiệm vụ chính để mở **Lam Tinh**. Lá chắn đỡ lần mất HP đầu tiên trong mỗi trận.
- Đánh dấu đã xem hoặc hoàn thành hai bài khác nhau trong thư viện để mở **Tử Tinh**. Nút **Soi sáng** loại hai đáp án sai một lần mỗi trận.
- Chạm thẻ đồng hành trong bài để đổi dạng. Dấu ấn là duy nhất theo mã bài, không tăng khi hoàn tác và làm lại. Các dạng dùng chung EXP. Kỹ năng không thay đổi kết quả nghiệm thu.
- Chọn **Dùng ảnh PNG riêng** để thay ảnh trước, sau hoặc ảnh nhỏ trên bản đồ cho từng dạng. Dùng ảnh tĩnh có quyền sử dụng, tối đa 512 × 512 px và 128 KB mỗi ảnh. Ảnh lưu cục bộ ở từng trình duyệt, tách khỏi JSON và bộ ảnh bản đồ.

![Ba dạng của Đốm](docs/images/payai-companion.png)

### Pokémon trong từng khu

Mỗi khu có một hệ riêng và được rút lại mỗi lần bạn vào. Sảnh trộn cả 151 loài, con đứng cạnh mỗi cửa thuộc khu phía sau cửa đó. Khu hạng càng cao càng dễ gặp con hiếm: mỗi lượt rút ra Huyền thoại với tỷ lệ 2% ở hạng E, tăng dần tới 17% ở hạng S. Vòng sáng xanh là Hiếm, tím là Sử thi, tia sáng vàng là Huyền thoại. Chạm vào Pokémon để đấu luyện.

| Khu | Hạng | Hệ | Huyền thoại |
|---|---|---|---|
| Xưởng Java | E | Nước | Gyarados |
| Ngân hàng | D | Điện | Zapdos |
| Phòng AI | C | Băng | Articuno |
| Xưởng ONNX | B | Siêu linh | Mewtwo |
| Trạm hiệu năng | A | Lửa | Moltres |
| Học viện | S | Rồng, hóa thạch | Mew |

### Lò giáp và câu chuyện trong vùng

Chọn **Đội hình → Charcadet**. Khi đi cùng nhau, xong một nhiệm vụ sẽ mở Armarouge, xem hai bài thư viện khác nhau mở Ceruledge. Xong một nhiệm vụ và xem một bài mở Caverdant. Đúng một quiz nhiệm vụ mở Cung Hồng. Hai dạng fan dùng huy hiệu. [Nguồn sprite đi bộ của DarkusShadow](payai/town/CREDITS.md).

Chạm NPC hoặc đứng cạnh và nhấn **E**. Mỗi lời nhờ liên kết với một bài PayAI. Làm bài xong có thể đọc hồi âm ngay trong bài. Bật **Giảm chuyển động** để NPC đứng yên. Trên web không có bản đồ, vào **Chuyện trong vùng**. **Điểm danh** ở bàn học, hồ sơ và cài đặt ghi nhận mỗi ngày một lần theo giờ Việt Nam.

## ✨ Tính năng

- **Tab mới của Chrome** · Vào thẳng PayAI. Bảy lối tắt nằm bên trái. Thư, Sự kiện và Google nằm bên phải. Nhấn `/` hoặc bấm Google để tìm kiếm.
- **Học qua dự án** · Mỗi bài có sáu bước từ dễ đến khó. **Xem đầy đủ** mở trang bài 12 phần. Chọn **Đánh dấu xong** để hoàn thành ngay, kể cả khi chưa làm bài trước, chưa làm quiz hoặc chưa lưu minh chứng. Nhận thưởng một lần, kể cả khi hoàn tác và làm lại.
- **Sáu vùng nhập vai** · Với gói hình cục bộ, bắt đầu tại nhà, gặp giáo sư, chọn bạn đồng hành, khám phá bản đồ, đi vào cỏ để ôn tập và nhận vật phẩm. Trong sảnh, bấm tòa nhà hoặc biển tên để vào thẳng khu đó. Dùng WASD hoặc phím mũi tên để di chuyển, E để vào cửa và G để về sảnh.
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
3. Mở tab mới và chọn **Xây dựng PayAI** hoặc **Xem một khóa học**. Khi cập nhật mã, chạy lại lệnh đóng gói và chọn **Reload** trên thẻ tiện ích.

<details>
<summary><b>Chạy bản đồ với bộ ảnh cục bộ tương thích</b></summary>

Dùng thư mục chứa ảnh bạn có quyền sử dụng. Tên và SHA-256 phải khớp [21 ảnh nền tảng](payai/pictures.json) và [4 ảnh bổ sung cho tiện ích](extension/assets.json). Thay đường dẫn ví dụ bằng đường dẫn trên máy của bạn.

```powershell
node tools/build-extension.cjs "D:\Assets\FireRed"
```

Công cụ đọc và kiểm tra ảnh gốc khi đóng gói. Các ảnh này và bản đóng gói cá nhân được loại khỏi Git. Lệnh dựng cơ bản không có tham số sẽ đưa tiện ích trở lại giao diện trong ảnh chụp.

</details>

<details>
<summary><b>Bản web và dữ liệu trên máy</b></summary>

[Mở PayAI](https://what-sup-today.vercel.app/) với cùng giao diện học như tab mới. Không cần ảnh game. Nếu có gói hợp lệ, chọn **Bật bản đồ** và mở `extension-dist/media.js` của bản đã đóng gói đủ 25 ảnh. Web kiểm tra rồi lưu ảnh cục bộ. Chọn **M → Quản lý bản đồ** để gỡ ảnh.

Web mở thư qua Gmail và tải lịch công khai khi mở **Sự kiện**. Tiện ích Chrome có thêm xem trước thư khi được cấp quyền và cập nhật nền.

</details>

## Chuyển tiến độ giữa điện thoại và PC

Dữ liệu lưu cục bộ theo từng trình duyệt. Để đồng bộ qua Internet, xem [thiết lập Supabase](docs/payai-supabase.md). Khi chưa cấu hình, bạn có thể dùng JSON. Chọn **Sao lưu → Xuất JSON**, chuyển tệp qua kênh riêng và chọn **Nhập JSON** ở máy còn lại. Xuất một bản ở máy đích trước khi thay thế. Tệp có ghi chú và minh chứng cá nhân, không nên chia sẻ công khai.

- **Thay bằng tệp** khôi phục toàn bộ trạng thái trò chơi, nhiệm vụ, lịch sử nhận thưởng, đội hình, minh chứng, Boss, sở thích, ghi chú và bài đang học. Mọi thay đổi chỉ có trên máy đích sẽ bị thay thế.
- **Chỉ gộp học tập** hợp các bài hoàn thành, dấu lưu và trạng thái. Trước khi gộp, PayAI đặt từng ghi chú khác nhau cạnh nhau, tô vàng chỗ khác và ghi trước kết quả. Hai bên cùng sửa một ghi chú thì giữ cả hai đoạn. Hoạt động từ tệp được ưu tiên để tiếp tục. Giữ đội hình, túi đồ, XP, thiết lập và kết quả tự kiểm trùng trên máy đích. Nhiệm vụ mới có thể nhận thưởng một lần tại máy đích. Gộp không truyền thao tác bỏ dấu hoặc hoàn tác. Ghi chú ghép vượt 4.000 ký tự thì ứng dụng dừng gộp và nêu tên bài.
- **Phiên bản cũ** giữ trên từng máy tối đa 10 bản, tổng không quá 1 triệu ký tự: một bản trước thay đổi đầu tiên mỗi ngày và bản bị thay khi gộp, nhập hoặc chọn một phía. Mở ở **Sao lưu → Phiên bản cũ**.
- **JSON v2 của lịch cũ** chỉ gộp các mã nhiệm vụ PayAI và minh chứng tương ứng. Lần đầu trên web cũng đọc dữ liệu cũ cùng nguồn mà không ghi ngược. Không tạo minh chứng cho bài thiếu ghi chú.
- **Cập nhật mọi máy cùng lúc.** Bản trước 1.6.0 chưa biết phần dự đoán, giảng lại và lịch ôn, nên lưu hay đồng bộ từ máy cũ sẽ bỏ mất các phần này. Máy đã cập nhật tự cất bản đầy đủ hơn vào **Phiên bản cũ** trước khi nhận.
- **Hai tab cùng nguồn** dùng Web Locks khi có và kiểm tra bản lưu trước khi ghi. Khi có thay đổi trong lúc xem trước JSON, chọn lại tệp. Trình duyệt không hỗ trợ Web Locks chỉ có bước kiểm tra phiên bản, nên dùng một tab khi chỉnh sửa.

Bộ kết nối `PayStudy.transfer` dành cho kho PayAI riêng đã xác thực. Nhà cung cấp cần triển khai `get()` trả về `{revision, backup}` hoặc `null` và `put(revision, backup)` chỉ ghi khi phiên bản còn khớp, rồi trả về số phiên bản mới. Ứng dụng không dùng bảng lịch cũ hoặc tải thư viện từ xa trong tiện ích.

## 🧭 Lộ trình thực hành

**[10 tuần · 270 giờ](reports/payai-roadmap.md)** từ 28/12/2026 đến 07/03/2027 là kế hoạch tham khảo, ứng dụng không nhắc bài theo ngày. Có 216 giờ cho 72 nhiệm vụ và 54 giờ cho 90 buổi phân tích và thử nghiệm PayAI. T2, T4, T5, T7 có hai bài dự án. T3, T6 có 75 phút đọc mã và đối chiếu. Nghỉ 01/01, chuyển phần ôn sang 03/01, nghỉ 04–10/02. Không trừ điểm khi nghỉ. Xem video không cộng giờ thực hành.

Thư viện có chế độ toàn bộ và PayAI Essentials. [CS50P](https://cs50.harvard.edu/python/) và [CS50 AI](https://cs50.harvard.edu/ai/) theo danh sách bài giảng chính thức. Các nhánh còn lại là lộ trình đọc và thử nghiệm do PayAI biên soạn, liên kết tới tài liệu gốc. Phần mở rộng tính ngoài 270 giờ. Gợi ý dùng quy tắc cục bộ theo thiết bị, thời gian, năng lượng, mục tiêu, bài gần đây và khoảng trống kiến thức.

### 1. Payment Core · C1–C6

Nếu đi theo thứ tự gợi ý, 90 giờ đầu gồm Java, Spring Boot và PostgreSQL (45 giờ), kiểm chứng hệ thống (27 giờ) và các buổi thử nghiệm PayAI (18 giờ). Ba bài sau giúp tự kiểm phần ghi sổ.

1. [C5.3 · Kiểm thử ví nóng](reports/payai-roadmap.md#pay-w05-3). Chạy bản chưa khóa ví trước để thấy test đỏ. Sau khi sửa, cho hai lệnh khác khóa cùng chuyển 80.000 VND từ 100.000 VND. Một thành công, một bị từ chối. Lặp lại với cùng khóa để kiểm một ID duy nhất. Cả hai ca phải còn 20.000 VND và một cặp bút toán.
2. [C5.4 · Đo hai cách khóa](reports/payai-roadmap.md#pay-w05-4). So sánh khóa hàng với kiểm tra phiên bản trên cùng tải, ít nhất sáu cặp A/B. Báo số giao dịch thành công mỗi giây, p95, p99, số lượt thử lại, lỗi và đối soát.
3. [C6.4 · Nghiệm thu](reports/payai-roadmap.md#pay-w06-4). Kiểm rollback, mất phản hồi sau commit, gửi lại, outbox và đối soát từ DB sạch. Nếu đã qua C6 theo bản cũ, giữ nguyên minh chứng và tự bổ sung phần đo còn thiếu.

### 2. Machine Learning · C7–C8

Có thể chọn phần cần dùng của CS50P để xử lý CSV và phần Learning của CS50 AI để phân loại. So sánh quy tắc, logistic và XGBoost trên dữ liệu AML mô phỏng. Kiểm tra lệch lớp, precision, recall, AP, PR-AUC và ngân sách tối đa 20 cảnh báo/ngày. Khóa tập test trước khi chọn mô hình.

### 3. Deep Learning và AI Systems · C9–C18

Dùng micrograd của Karpathy để hiểu gradient rồi thử PyTorch. So điểm Python và Java qua ONNX, đo chi phí chấm điểm, kiểm tra phục hồi và trình bày kết quả. Tham khảo Stanford CS336 ở C14 khi cần phân tích hiệu năng tính toán. Chỉ thử GPU khi profiler chỉ ra lý do. Các khóa học là tài liệu chọn lọc trong giờ dự án.

[Sổ tay thực hành](payai/learn/index.html) có 162 bài và buổi ôn kèm hình. [Bảy phần tự kiểm](docs/payai-80-20.md) nằm trong 270 giờ. [Bảng đối chiếu cũ](docs/minipay-payai.md) giữ mối liên hệ với tiến độ trước đây.

Bấm **Mở bài học** trên thẻ nhiệm vụ hoặc **Học qua hình** trong lịch để xem sổ tay bên cạnh. Trên màn hình hẹp, bấm × hoặc Esc để quay về nhiệm vụ. Đóng sổ tay vẫn giữ phần minh chứng đang nhập. [Báo cáo đánh giá lộ trình](https://what-sup-today.vercel.app/docs/payai-review) có phân tích từng tuần, tám góc nhìn và sáu mốc nghiệm thu. Có thể mở [tệp HTML cục bộ](docs/payai-review.html) để xem lịch tương tác.

Dịch vụ Java và mô hình Python là sản phẩm người học tự xây trong quá trình thực hành. Repo này cung cấp ứng dụng học tập, câu hỏi và tiêu chí kiểm chứng.

Vào **Sổ nhiệm vụ → Nghiệm thu** để lưu commit, lệnh chạy, số đo, lỗi cần sửa và link review cho từng chặng. Có thể xuất báo cáo văn bản và sao lưu JSON. Dữ liệu tự khai được tách khỏi XP. Xem [đối chiếu yêu cầu tuyển dụng và sáu mốc kiểm tra](reports/payai-production.md) trước khi ghi kết quả lên CV.

Chương 6 (tuần 3) có [công cụ đối soát bản xuất JSON](reports/payai-ledger.md) cho lỗi trước commit và mất phản hồi sau commit. Chạy `node tools/check-payai-ledger.cjs week6.json` từ repo học tập. Công cụ chỉ đọc tệp trên máy.

## 🧩 Cấu trúc và dữ liệu

| Thành phần | Trách nhiệm |
|---|---|
| [extension/](extension/) | Giao diện tab mới, bản đồ, tiến độ, service worker, lịch và Gmail |
| [payai/](payai/) | Lộ trình, ngân hàng câu hỏi, bản web, âm thanh và phông chữ |
| [index.html](index.html) | Điểm vào PayAI, kể cả từ các liên kết lịch cũ |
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
npm install --no-save --no-package-lock playwright@1.66.0
npx playwright install chromium
node tools/check-extension.cjs
node tools/check-learn.cjs
node tools/check-roadmap-ui.mjs
```

Khi có bộ hình, truyền thư mục PNG vào `tools/check-extension.cjs` để kiểm tra cả hai giao diện. Đặt `PAYAI_TEST_MEDIA` trỏ đến tệp `media.js` có đủ ảnh để kiểm tra thêm việc nạp và gỡ bản đồ trên web. Kiểm tra giao diện lịch cũ chạy trên bản lưu riêng trong `tests/fixtures`, tách khỏi trang chính.

## 🎧 Tài nguyên

Âm thanh từ [Ninja Adventure](https://github.com/sparklinlabs/superpowers-asset-packs/tree/master/ninja-adventure). Xem giấy phép [âm thanh](payai/audio-license.txt), [Inter](payai/inter-license.txt) và [phông pixel](payai/pixel-license.txt). Bộ hình trò chơi bên ngoài không được phân phối trong repo này.
