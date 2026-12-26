---
title: Giới thiệu Monica Cloud
date: 2026-08-14 00:00:00
permalink: /ecosystem/MonicaCloudReadme
---

# Monica Cloud

> Monica Cloud hướng tới đồng bộ, sao lưu và khôi phục tùy chọn giữa các thiết bị cho ứng dụng ưu tiên cục bộ.<br>
> Cloud · Sync · Backup · Recovery

::: navCard
```yaml
- name: Monica Cloud
  desc: Máy chủ đồng bộ zero-knowledge & web vault (bản tự lưu trữ v0.1.0 đã phát hành, bản đám mây chính thức đang chuẩn bị)
  link: https://github.com/Monica-Pass/Monica-Cloud
  img: https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png
  badge: v0.1.0
  badgeType: tip
```
:::

::: note Tóm tắt
Monica Cloud là máy chủ đồng bộ zero-knowledge và web vault cho hệ sinh thái Monica: nhân tự lưu trữ `v0.1.0` đã phát hành, trong khi dịch vụ lưu trữ chính thức và tích hợp đa thiết bị đang tiến triển trên cùng một giao thức.
:::

---

## Vị trí dự án

Monica Cloud hướng tới người dùng cần đồng bộ đa thiết bị, sao lưu từ xa và khôi phục theo mô hình “một nhân, hai hình thức”:

- **Nhân tự lưu trữ**: mã nguồn mở (`AGPL-3.0-only`), hỗ trợ SQLite đơn nút hoặc PostgreSQL đa bản sao + kho đối tượng tương thích S3, kèm cấu hình mẫu Docker Compose và Helm
- **Dịch vụ lưu trữ chính thức (đang chuẩn bị)**: dùng chung nhân zero-knowledge và giao thức client với bản tự lưu trữ, không khóa dữ liệu
- Khóa được dẫn xuất và dữ liệu được mã hóa tại thiết bị; máy chủ chỉ lưu bản mã và siêu dữ liệu vận hành cần thiết

## Trạng thái hiện tại

- [Kho Monica Cloud](https://github.com/Monica-Pass/Monica-Cloud) đã phát hành `v0.1.0` (máy chủ Rust + WebUI Vue 3), hỗ trợ tài khoản, PBKDF2/Argon2id phía client, xác thực hai lớp TOTP, đồng bộ gia tăng, phát hiện xung đột lạc quan, tệp đính kèm mã hóa, Send hết hạn/có mật khẩu, nhật ký kiểm toán và trang quản trị.
- WebUI hỗ trợ mở khóa cục bộ, tự động khóa khi nhàn rỗi, xuất/nhập mã hóa (Monica Cloud, Bitwarden JSON/CSV, KeePass CSV) và giao diện tiếng Anh / tiếng Trung giản thể.
- **Giới hạn hiện tại**: chưa có chia sẻ tổ chức, WebAuthn/Passkey, mã khôi phục TOTP hay control plane / SLA của bản lưu trữ chính thức. Tích hợp đầy đủ cho Android, desktop và tiện ích trình duyệt đang được thực hiện.
- Dữ liệu lõi vẫn ưu tiên cục bộ; tính năng đám mây là tùy chọn, không bắt buộc.

## Quan hệ với hệ sinh thái

- Monica: kho mật khẩu ưu tiên cục bộ và triết lý sản phẩm
- Monica Cloud: kênh đồng bộ và sao lưu tùy chọn theo giao thức zero-knowledge v1 (bản tự lưu trữ `v0.1.0` đã phát hành, bản chính thức đang chuẩn bị)
