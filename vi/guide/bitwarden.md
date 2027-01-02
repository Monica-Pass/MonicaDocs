---
title: "Kho cá nhân Bitwarden và Vaultwarden"
date: 2027-01-02 09:00:00
permalink: /vi/guide/bitwarden
categories:
  - Quản lý cơ sở dữ liệu
---

# Kho cá nhân Bitwarden và Vaultwarden

**Monica Android · 1.0.335**

## Chọn đúng máy chủ

1. Mở **Cài đặt → Cơ sở dữ liệu & Sao lưu** → Đồng bộ Bitwarden. Kích hoạt Plus nếu có nhãn Plus. Chọn vùng Mỹ hoặc EU đã đăng ký. Với Vaultwarden, chọn tự lưu trữ, nhập URL HTTPS gốc. Chỉ đổi API và Identity khi quản trị viên yêu cầu.
2. Dùng tài khoản máy chủ, mật khẩu kho và xác minh hai bước. Nếu tài khoản mới lỗi, kiểm tra gói bổ sung trong [Cài đặt và lưu tài khoản đầu tiên](/vi/guide/quickstart). Vào Tài khoản và đồng bộ, đồng bộ thủ công rồi kiểm tra mục thử từ ứng dụng khác.

## Xung đột và yêu cầu đăng nhập

So sánh từng bản trong hàng đợi hoặc lỗi đồng bộ, hoãn nếu chưa rõ. Xem số thành công, xung đột và thất bại. Chỉ duyệt yêu cầu của mình sau khi đối chiếu tài khoản, máy, IP và cụm từ vân tay bằng mật khẩu chính Monica. Từ chối yêu cầu lạ.

Hướng dẫn áp dụng cho kho cá nhân. Tính năng tự lưu trữ phụ thuộc phiên bản máy chủ. Kiểm tra tổ chức, bộ sưu tập, SSO và tin cậy thiết bị trên máy chủ và ứng dụng chính thức. Xem [Passkey, PRF và khóa phần cứng](/vi/guide/passkeys) về PRF.

> **Phiên bản 1.0.336 (tại thời điểm viết bài, bản 336 chưa phát hành).** Khi Monica nhận diện bản Vaultwarden ổn định từ 1.38.0 trở lên, tài khoản mới sẽ đăng ký bằng Bitwarden V2. Tài khoản cũ không cần chuyển đổi.

[← Wiki người dùng Monica](/vi/reference/catalogue)
