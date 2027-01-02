---
title: "Đồng bộ khác mạng bằng WebRTC"
date: 2027-01-02 09:00:00
permalink: /vi/guide/webrtc
categories:
  - Sao lưu và đồng bộ
---

# Đồng bộ khác mạng bằng WebRTC

> **Phiên bản 1.0.336** <span class="version-note">(tại thời điểm viết bài, bản 336 chưa phát hành).</span>

## Chọn kho và chiều trước

Cả hai máy cần bản thường hoặc F-Droid có WebRTC. Mở **Cài đặt → Cơ sở dữ liệu & Sao lưu** → Đồng bộ → WebRTC → Cài đặt. Mặc định tính năng này tắt. Chọn cùng phương thức, nhập thông số rồi nhấn “Lưu và bật”. Khi thấy “Đã bật · Đang chờ ghép nối”, chọn thêm thiết bị. Tắt giới hạn Wi-Fi nếu dùng dữ liệu di động. Giữ hai ứng dụng trực tuyến, mở khóa và ở phía trước.

> Kho, chiều, chế độ tự động và tần suất dùng chung với đồng bộ gần, các cặp lưu riêng. Máy thử đồng bộ ngay sau xác nhận. Đối chiếu sáu số trực tiếp hoặc qua cuộc gọi tin cậy. Chỉ xác nhận cả hai khi trùng khớp, nếu khác hãy hủy.

## Chọn một cách kết nối

- **Mã** — A hiện lời mời, B quét và hiện mã trả lời để A quét. Có thể dán mã đầy đủ qua kênh riêng, hiệu lực khoảng ba phút. Khi mất kết nối, chọn máy đã ghép, đồng bộ ngay và trao đổi lại cả hai mã.
- **WebDAV** — dùng lại cùng kết nối sao lưu hoặc tạo thư mục HTTPS chung có quyền đọc ghi. Nhập URL đích, tên và mật khẩu ứng dụng. Kiểm tra PUT/GET rồi quét lời mời một lần. Chỉ lưu thông tin kết nối mã hóa ngắn hạn, không lưu bản sao kho.
- **WebSocket tự lưu trữ** — theo [hướng dẫn triển khai](/vi/reference/webrtc-deployment#docker) để cấu hình DNS, TLS và RTC_TOKEN, chạy signal và Caddy. Hai máy nhập wss://rtc.example.org/rtc với tên miền của mình và cùng giá trị token không kèm Bearer, rồi quét lời mời.

## Đã ghép nhưng chưa kết nối

Không có máy chủ mặc định. Để trống nếu kết nối trực tiếp. Qua NAT thử stun:turn.example.org:3478 rồi turn:turn.example.org:3478?transport=udp với tài khoản TURN riêng. Thay tên máy chủ, thử chế độ chỉ qua TURN. Máy chủ báo hiệu không giữ kho khi ngoại tuyến. Kiểm tra giờ và mục thử ở hai máy.

## Tham khảo

- [Thiết lập WebRTC và triển khai máy chủ · 中文](/vi/reference/webrtc-deployment)
- [Docker Compose · WebSocket](/vi/reference/webrtc-deployment#docker)
- [STUN · TURN](/vi/reference/webrtc-deployment#turn)
- [Tích hợp WebRTC cho KMP và tiện ích trình duyệt · 中文](/vi/reference/webrtc-integration)

[← Wiki người dùng Monica](/vi/reference/catalogue)
