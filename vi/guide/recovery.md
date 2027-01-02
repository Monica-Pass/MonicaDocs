---
title: "Flash ROM, Root và lỗi Keystore"
date: 2027-01-02 09:00:00
permalink: /vi/guide/recovery
categories:
  - Khắc phục sự cố
---

# Flash ROM, Root và lỗi Keystore

**Monica Android · 1.0.335**

> Giữ ứng dụng, dữ liệu mã hóa, cấu hình, tài liệu khôi phục và cài đặt mô-đun. Không xóa dữ liệu, gỡ ứng dụng, đổi keybox hay đặt lại seed. Nếu còn đăng nhập được hãy làm [Mật khẩu chính, bảo vệ khôi phục và mã hóa](/vi/reference/android-storage-security) và [Sao lưu mã hóa và thử khôi phục khi đổi máy](/vi/guide/backup).

## Kiểm tra môi trường gốc

1. Khởi động lại, mở khóa bằng mã khóa màn hình rồi kiểm tra lại trong Monica. MISSING_MASTER_KEY / PREFLIGHT cho biết hiện không tìm thấy khóa, chưa đủ kết luận khóa đã mất vĩnh viễn.
2. Nếu đã đổi mô-đun như OMK, khôi phục phạm vi áp dụng lúc tạo kho theo cấu hình đã lưu. Đóng hẳn và mở lại Monica trong đúng hồ sơ Android hoặc bản sao ứng dụng gốc.

## Xử lý theo màn hình bảo vệ

- Nếu có nút khôi phục, nhập mật khẩu gốc, đọc và xác nhận. Đăng nhập lại, đọc mục cũ, lưu mục thử và mở lại sau khi khởi động. Chế độ phục hồi bằng mật khẩu chính yêu cầu mật khẩu khi khởi động nguội và tắt vân tay cùng tự đồng bộ Bitwarden. Sao lưu lại ngay.
- Nếu dữ liệu thiếu, bị thu hồi hoặc hỏng, giữ tệp gốc và thử bản sao ở nơi khác. Dùng bản tương thích nếu sai định dạng. Khi mất cả khóa thiết bị lẫn dữ liệu phục hồi hợp lệ, mật khẩu không thể tái tạo khóa ngẫu nhiên. Có thể cần đăng ký lại thông tin gắn với phần cứng.

Chỉ chia sẻ phiên bản, Android API, Code, Phase, Attempts và trạng thái khôi phục. Xóa tài khoản, đường dẫn và bí mật.

## Tham khảo

[Môi trường khóa Android và khôi phục dữ liệu · 中文 / English](/vi/reference/keystore-environment)

[← Wiki người dùng Monica](/vi/reference/catalogue)
