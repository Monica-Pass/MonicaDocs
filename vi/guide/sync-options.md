---
title: "Sao lưu hay đồng bộ?"
date: 2027-01-02 09:00:00
permalink: /vi/guide/sync-options
categories:
  - Sao lưu và đồng bộ
---

# Sao lưu hay đồng bộ?

**Monica Android · 1.0.335**

## Chọn theo mục tiêu

Mở **Cài đặt → Cơ sở dữ liệu & Sao lưu** và chọn theo nhu cầu.

- Để quay lại, chống xóa nhầm hoặc đổi máy, dùng [Sao lưu mã hóa và thử khôi phục khi đổi máy](/vi/guide/backup). Giữ nhiều mốc. Bản thủ công trong thư mục được giữ lại, bản tự động luân phiên theo cài đặt.
- Để lưu định kỳ trên NAS, dùng [Sao lưu mã hóa và khôi phục WebDAV](/vi/reference/webdav-backup-specification). Máy kia cần khôi phục ZIP. Mở tệp KDBX/MDBX từ trình quản lý kho tương ứng.
- Khi hai máy cùng trực tuyến, dùng [Ghép nối gần và chọn chiều đồng bộ](/vi/guide/nearby) trong LAN hoặc [Đồng bộ khác mạng bằng WebRTC](/vi/guide/webrtc) qua mạng khác. **Phiên bản 1.0.336 (tại thời điểm viết bài, bản 336 chưa phát hành).** Nếu có tài khoản máy chủ, xem [Kho cá nhân Bitwarden và Vaultwarden](/vi/guide/bitwarden).

## Thử chiều truyền

Sao lưu cả hai bên. Bật một cách đồng bộ, tạo mục thử ở A và xem ở B. Nếu hai chiều, sửa ở B và kiểm tra A. Xóa nhầm cũng có thể lan sang máy kia. Khi xung đột, dừng sửa và giữ cả hai bản để so sánh.

[← Wiki người dùng Monica](/vi/reference/catalogue)
