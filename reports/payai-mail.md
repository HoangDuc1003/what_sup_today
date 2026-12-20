# Kết nối Gmail trên máy cá nhân

Bản mặc định chỉ mở tìm kiếm thư chưa đọc ở tài khoản Gmail đầu tiên. Để xem trước thư, bạn cần dùng tài khoản Chrome của chính mình và tạo OAuth Client cho ID của tiện ích đã tải. [Hướng dẫn Chrome Identity](https://developer.chrome.com/docs/extensions/how-to/integrate/oauth) giải thích cách liên kết ID.

1. Trong Chrome, mở `chrome://extensions`, bật Developer mode và nhấn Load unpacked. Chọn thư mục `extension-dist` trong repo. Sao chép ID trên thẻ PayAI hoặc trong **Thư → Thiết lập Gmail**. Giữ nguyên đường dẫn này.
2. Vào [Google Cloud Console](https://console.cloud.google.com/), tạo hoặc chọn dự án và bật Gmail API. Trong Google Auth Platform, thiết lập Branding và Audience. Nếu ứng dụng External ở chế độ Testing, thêm tài khoản của bạn vào Test users. Trong Data Access khai báo `https://www.googleapis.com/auth/gmail.metadata`. Đây là [phạm vi hạn chế](https://developers.google.com/workspace/gmail/api/auth/scopes). Cân nhắc quy định xác minh của Google trước khi phân phối.
3. Trong Clients, tạo OAuth Client loại **Chrome Extension** với ID ở bước 1. Tạo tệp `extension/oauth.local.json` trong mã nguồn. Chỉ nhập Client ID công khai, giữ mọi khóa riêng ngoài repo.

```json
{"client_id":"YOUR_ID.apps.googleusercontent.com"}
```

4. Mở PowerShell tại thư mục repo. Chạy lại đúng lệnh đã dùng để tạo tiện ích. Bản có hình cần truyền lại thư mục PNG. Bản cơ bản dùng `node tools/build-extension.cjs`.

```powershell
node tools/build-extension.cjs "E:\Pokemon FireRed LeafGreen Assets"
```

5. Kiểm tra kết quả có `mail: true`. Nhấn Reload tại thẻ tiện ích, mở tab mới, chọn **Thư → Kết nối Gmail** rồi đọc và xác nhận quyền nếu đồng ý. Kiểm tra một tiêu đề và nhấn vào để đối chiếu đúng chuỗi thư và tài khoản. Nếu lỗi, kiểm tra ID, người dùng thử và Gmail API.

Tiện ích dùng Chrome Identity. Khi bật kết nối, ứng dụng kiểm tra mỗi ngày khi Chrome hoạt động, có thể kiểm tra lại sau khi phiên bị xóa và có nút kiểm tra ngay. Ứng dụng yêu cầu tối đa 8 thư INBOX có nhãn UNREAD, lấy tiêu đề, người gửi, thời gian, ID và địa chỉ tài khoản để tạo liên kết. Số hiện ra là số thư trong danh sách xem trước. Tiện ích không yêu cầu nội dung thư hay quyền gửi thư. Dữ liệu xem trước nằm ở chrome.storage.session, trạng thái bật nằm trong bộ nhớ cục bộ. JSON tiến độ không chứa thư.

Chọn **Ngắt kết nối** để dừng kiểm tra và xóa dữ liệu phiên cùng token đã lưu trong bộ nhớ đệm của tiện ích. Để thu hồi quyền ở phía Google, vào [Kết nối tài khoản](https://myaccount.google.com/connections). Muốn gỡ quyền khỏi bản cài, bỏ cấu hình OAuth cục bộ và biến PAYAI_GMAIL_CLIENT_ID nếu có, đóng gói lại và tải lại tiện ích. Xuất tiến độ trước khi gỡ tiện ích hoặc đổi thư mục cài.
