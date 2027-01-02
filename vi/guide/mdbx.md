---
title: "Chẩn đoán, ảnh chụp và xung đột MDBX"
permalink: /vi/guide/mdbx
article: false
---

# Chẩn đoán, ảnh chụp và xung đột MDBX

**Monica Android · 1.0.335**

## Chọn đúng kho

Vào **Cài đặt → Cơ sở dữ liệu và sao lưu → Quản lý cơ sở dữ liệu MDBX**. Kiểm tra tên, nguồn và lần đồng bộ cuối, nhất là khi bản cục bộ và bản WebDAV trùng tên. Làm mới màn hình chẩn đoán rồi xem số thay đổi đang chờ, xung đột, lần ghi, ảnh chụp, số lượng và kích thước tệp đính kèm.

## Đọc trạng thái

**Đang chờ kiểm tra bảo mật.** Mở khóa Monica, giữ kho mở và kiểm tra lại. Chờ lập chỉ mục toàn vẹn lần đầu xong rồi làm mới.

**Đang chờ tải lên.** Kiểm tra tài khoản và đường dẫn đích. Khi có mạng, dùng thao tác đồng bộ hoặc tải lên nếu kho hỗ trợ. Làm mới rồi kiểm tra mục đã sửa trên thiết bị kia.

**Lỗi phân mảnh tệp, liên kết lịch sử bị thiếu hoặc kho không đọc được.** Tạm dừng ghi và đồng bộ trên cả hai thiết bị. Giữ bản gốc, thư mục tệp đính kèm đã mã hóa và các bản sao lưu. Khôi phục thử ở nơi khác và mở tệp đính kèm. Khi báo lỗi, nêu phiên bản và số liệu, ẩn tài khoản và nội dung mục.

## Trước khi thay đổi

Thử khôi phục từ bản sao lưu mã hóa riêng. Ảnh chụp nằm trong kho nên cũng mất khi mất tệp. Trong mục ảnh chụp, chế độ chỉ tạo khi thay đổi bỏ qua trạng thái trùng nhau. Chọn luôn tạo ảnh đầy đủ để lưu lại cùng trạng thái. Bản xem trước cấu trúc chỉ cho phép đọc. Kiểm tra thời điểm trước khi chọn khôi phục trong trình đơn.

[Sao lưu mã hóa và thử khôi phục khi đổi máy](/vi/guide/backup)

## Khi hai thiết bị cùng sửa một mục

So sánh các trường, bản cục bộ, bản nhận được và bản gốc chung trong danh sách xung đột. Xem lịch sử thay đổi trước khi chọn một bên. Nếu cần cả hai, giữ xung đột ở trạng thái chưa giải quyết. Mở lại kho, kiểm tra mục, tệp đính kèm và xung đột còn lại trước khi đồng bộ thiết bị kia.

[Chọn phiên bản và cơ sở dữ liệu](/vi/guide/databases) · [Wiki người dùng](/vi/reference/catalogue)
