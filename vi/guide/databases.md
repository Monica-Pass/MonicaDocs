---
title: "Chọn phiên bản và cơ sở dữ liệu"
date: 2027-01-02 09:00:00
permalink: /vi/guide/databases
categories:
  - Quản lý cơ sở dữ liệu
---

# Chọn phiên bản và cơ sở dữ liệu

**Monica Android · 1.0.335**

## Bắt đầu từ nơi lưu dữ liệu

- **Kho cục bộ** phù hợp với một máy. Dùng mật khẩu chính để mở Monica. Trước khi đổi máy, xem [Sao lưu mã hóa và thử khôi phục khi đổi máy](/vi/guide/backup).
- **MDBX** dành cho các kho Monica riêng. Vào **Cài đặt → Cơ sở dữ liệu & Sao lưu** → Quản lý MDBX để tạo hoặc mở .mdbx. Thử bản sao bằng mật khẩu kho trên máy đích. Giữ tệp gốc và thư mục đính kèm.
- Với **KeePass**, mở .kdbx trong Cơ sở dữ liệu KeePass cục bộ bằng mật khẩu và/hoặc tệp khóa gốc. Khi sửa sẽ ghi vào kho đã chọn. Thử trên bản sao, xem [So sánh và hợp nhất chọn lọc KDBX ngoại tuyến](/vi/guide/kdbx).
- Nếu đã có tài khoản máy chủ, xem [Kho cá nhân Bitwarden và Vaultwarden](/vi/guide/bitwarden). Cả hai bản hỗ trợ thư mục và WebDAV. Chỉ bản thường có kết nối Google Drive và OneDrive tích hợp.

## Tạo MDBX cục bộ

Mặc định chọn **Multi**. Dưới đây là bộ nhớ dành cho Argon2id, mở khóa còn cần thêm RAM. Thử khóa, mở lại và đọc tệp trên máy yếu nhất.

- **Sky · 8 MB** — mở nhanh trên máy ít RAM, chi phí bộ nhớ thấp nhất.
- **Multi · 64 MB** — khuyên dùng hằng ngày.
- **Power · 256 MB** — cần nhiều RAM, mở khóa chậm hơn.

Android chưa hỗ trợ Glitter. Giữ kho gốc và mở bằng ứng dụng tương thích. Android không tự hạ mức hay chuyển đổi.

## Tham khảo

[Quy ước lưu trữ MDBX giữa các ứng dụng · 中文](/vi/reference/mdbx-contract)

[Chẩn đoán, ảnh chụp và xung đột MDBX](/vi/guide/mdbx)

[← Wiki người dùng Monica](/vi/reference/catalogue)
