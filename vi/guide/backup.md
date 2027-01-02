---
title: "Sao lưu mã hóa và thử khôi phục khi đổi máy"
date: 2027-01-02 09:00:00
permalink: /vi/guide/backup
categories:
  - Sao lưu và đồng bộ
---

# Sao lưu mã hóa và thử khôi phục khi đổi máy

**Monica Android · 1.0.335**

## Tạo hai bản sao trên máy cũ

1. Dừng chỉnh sửa. Vào **Cài đặt → Cơ sở dữ liệu & Sao lưu** → Sao lưu vào thư mục, cấp quyền cho thư mục riêng và cất mật khẩu sao lưu riêng. Sao lưu ngay, kiểm tra giờ và tệp hoàn chỉnh. Hoặc dùng Xuất dữ liệu → Sao lưu đầy đủ (ZIP), bật mã hóa.
2. Xem mục lỗi hoặc bị bỏ qua, nhất là passkey, ảnh và tệp đính kèm. Cất thêm bản ngoài điện thoại. Xác nhận tệp đám mây từ thiết bị khác. Giữ riêng kho ngoài, tệp khóa và mã khôi phục.

## Thử hợp nhất trên máy mới

1. Khởi tạo Monica và tạm dừng đồng bộ. Lịch sử sao lưu thư mục chỉ thuộc về từng bản cài đặt. Chép ZIP sang máy mới, chọn Monica ZIP trong Nhập dữ liệu rồi kiểm tra tệp và tùy chọn. Với WebDAV, chọn bản sao trong danh sách rồi nhấn Khôi phục. Nhập mật khẩu đã dùng khi tạo bản sao.
2. Thư mục và WebDAV mặc định hợp nhất vào kho Monica cục bộ, giữ mục hiện có và chỉ lọc trùng trong kho này. Kiểm tra mọi nguồn có thể bỏ qua mục đã có ở KeePass hoặc Bitwarden. Giữ mặc định khi thử, xác nhận ghi đè cài đặt riêng.
3. **Thay thế kho Monica cục bộ** ghi đè dữ liệu cục bộ, không thay kho ngoài. Sao lưu máy đích trước. Bản thiếu chỉ dùng để hợp nhất. Nếu thiếu mục, lỗi ZIP cũ hoặc sai mật khẩu, dừng và giữ cả hai máy để thử bản đầy đủ đã kiểm tra.

## Khi nào có thể xóa máy cũ

Đối chiếu báo cáo và số mục. Khởi động lại, mở mật khẩu, thư mục và tệp, thử OTP và đăng nhập. Chuẩn bị cách đăng nhập dự phòng cho [Passkey, PRF và khóa phần cứng](/vi/guide/passkeys). Tạo và kiểm tra bản sao mới trước khi xóa máy cũ.

> **Phiên bản 1.0.336 (tại thời điểm viết bài, bản 336 chưa phát hành).** Trên bản tiêu chuẩn, khi sao lưu thủ công lên Google Drive hoặc OneDrive mà chỉ một số passkey xuất lỗi, hãy kiểm tra danh sách rồi thử lại hoặc xác nhận tạo bản sao một phần có mã hóa riêng. Bản này chỉ dùng để hợp nhất. Hãy giữ bản đầy đủ.

## Tham khảo

[Bản sao ZIP mã hóa V1 và V2 · English](/vi/reference/backup-zip)

[← Wiki người dùng Monica](/vi/reference/catalogue)
