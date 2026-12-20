# Chương 6 · Tuần 3 · Đối soát hai ca retry

[Trở lại bài đối soát](payai-roadmap.md#pay-w06-4)

Mục đích là phân biệt hai tình huống cùng có triệu chứng phía client. Mỗi ca dùng một DB thử độc lập với A = 100 và B = 20 VND, chưa có giao dịch. Mỗi lần thử đều chuyển 30 từ A sang B. Dùng khóa giả lập, không dùng thông tin thật. Dành phần tự kiểm v0.1 để xuất kết quả.

1. Trong test tích hợp, ghi lại khóa của lần gọi đầu. Với ca `rollback`, phát sinh lỗi sau ghi nợ nhưng trước commit. Với ca `lostReply`, để transaction commit thành công rồi làm mất phản hồi ở lớp HTTP.
2. Đọc DB bằng kết nối khác sau khi transaction kết thúc. Lưu `beforeRetry` trước khi gọi lại. Thử lại cùng khóa và payload, lưu ID trả về và đọc `afterRetry`. Giữ worker ở trạng thái dừng để outbox vẫn còn bản ghi.
3. Lấy toàn bộ bút toán và outbox của mỗi DB, kể cả dòng ngoài dự kiến. Không dùng DISTINCT hay lọc theo ID vừa trả về. Xuất dữ liệu do test đọc được. Giữ log và commit của test cạnh tệp JSON.

## Hợp đồng JSON

Tệp có hai khóa bắt buộc `rollback` và `lostReply`. Mỗi khóa chứa một đối tượng như mẫu cấu trúc dưới đây. Các giá trị null là chỗ cần điền bằng dữ liệu đo. Mẫu này cố ý không đạt kiểm tra.

```json
{
  "firstKey": null,
  "retryKey": null,
  "returnedId": null,
  "beforeRetry": {"A": null, "B": null, "transferId": null, "entries": [], "outbox": []},
  "afterRetry": {
    "A": null,
    "B": null,
    "transferId": null,
    "entries": [{"wallet": "A", "delta": null, "transferId": null}],
    "outbox": [{"eventId": null, "type": "TransferPosted", "transferId": null}]
  }
}
```

ID và khóa là chuỗi. Số dư và biến động là số nguyên. Mảng chứa một phần tử cho mỗi dòng đọc được từ DB, không gộp dòng. Ca rollback trước retry được phép có mã lệnh chờ, phải còn 100/20 và không có bút toán hay sự kiện. Ca mất phản hồi phải có 70/50 ngay trước retry và giữ nguyên ID giao dịch, ID sự kiện sau retry. Cuối mỗi ca phải có hai bút toán cân bằng và một sự kiện.

## Chạy từ thư mục repo học tập

```powershell
node tools/check-payai-ledger.cjs "C:\path\to\week6.json"
```

Mã thoát 0 khi cả hai ca khớp, 1 khi sai bất biến và 2 khi không đọc được JSON. Thử làm hỏng bản sao bằng cách thêm một sự kiện trùng. Công cụ phải báo lỗi. Đây là phép kiểm dữ liệu xuất ra. Muốn đánh giá dịch vụ, người duyệt cần chạy lại integration test từ commit đã ghi, kiểm tra thời điểm phát sinh lỗi và xác nhận dữ liệu đến từ DB. Đừng đưa tệp có thông tin riêng lên GitHub.
