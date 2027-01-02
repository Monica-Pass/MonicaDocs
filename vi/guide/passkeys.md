---
title: "Passkey, PRF và khóa phần cứng"
date: 2027-01-02 09:00:00
permalink: /vi/guide/passkeys
categories:
  - Bảo mật và quyền riêng tư
---

# Passkey, PRF và khóa phần cứng

**Monica Android · 1.0.335**

## Giữ một cách đăng nhập dự phòng

1. Trên Android 14+, bật Monica trong Credential Manager. Thêm passkey ở cài đặt bảo mật trang web, kiểm tra tên miền, chọn Monica và kho. Thử đăng nhập phiên khác trước khi bỏ cách cũ.
2. PRF cho phép trang web dẫn xuất giá trị bảo vệ dữ liệu. Trong **Cài đặt → Tự động điền và khóa truy cập**, bật PRF cho passkey mới trước khi đăng ký (mặc định tắt). Trang phải yêu cầu PRF và kho cục bộ, KeePass hoặc MDBX phải hỗ trợ. Công tắc không đổi khóa cũ.
3. Khóa phần cứng mặc định tắt. Bật khi cần, chọn USB hoặc NFC khi đăng ký, chạm hoặc nhập PIN. Khóa riêng nằm trong thiết bị. Kiểm tra trình duyệt và chữ ký trước khi tin cậy.

## Vì sao thấy mục nhưng không đăng nhập được

- Bản mã hóa có thể giữ khóa phần mềm xuất được và dữ liệu PRF. Sao chép mục không chuyển khóa gắn thiết bị hoặc phần cứng. Giữ máy cũ, đăng ký khóa mới và kiểm tra riêng dữ liệu dùng PRF.
- Bitwarden không nhận passkey PRF. Khi chuyển qua Android sang trình quản lý khác, bản thường bỏ qua toàn bộ mục PRF. Hỗ trợ CXF không bảo đảm bên nhận giữ phần mở rộng. Cần dịch vụ và ứng dụng tương thích.

## Tham khảo

[Trao đổi thông tin xác thực Android và CXF · 中文](/vi/reference/credential-exchange)

[← Wiki người dùng Monica](/vi/reference/catalogue)
