---
title: "Bảo trì và kiểm thử hồi quy MDBX"
permalink: /vi/reference/mdbx-maintenance
article: false
---

# Bảo trì và kiểm thử hồi quy MDBX

## Xác định phiên bản ghi tệp

Manifest Android 1.0.335 ghi MDBX3, định dạng MDBX-3 và schema 17. Bản Mdbx `97366f2` dùng runtime 3.0.0. Ghi riêng nguồn bản đóng gói của ứng dụng. Một số bản MDBX3 cũ có thể ghi MDBX-2. Đối chiếu manifest đã tải với kết quả kiểm tra tệp.

[Android 1.0.335 · MDBX3_RUNTIME_PROVENANCE.json](https://github.com/Monica-Pass/Monica/blob/V1.0.335-26121712-02/Monica%20for%20Android/mdbx-engine/MDBX3_RUNTIME_PROVENANCE.json)

## Nâng cấp kho cũ

Kiểm tra trước bằng `inspect_vault_migration`. `open_vault` có thể chạy chuyển đổi hoặc bảo trì. Giữ bản gốc, dữ liệu WAL đã ghi nhận và tệp đính kèm đã mã hóa. Thử nâng cấp trực tiếp MDBX-1, MDBX-1-DRAFT và MDBX-2 trên bản sao riêng. Mở lại để kiểm tra ID, lịch sử, dấu xóa, ảnh chụp và tệp đính kèm. Thử ngắt giữa chừng và kiểm tra bản gốc. Chặn ghi khi gặp phần mở rộng quan trọng chưa biết và bảo toàn trường tùy chọn chưa biết.

[Tương thích và chuyển đổi MDBX3](/vi/reference/mdbx-migration) · [Bảo toàn trường JSON](/vi/reference/mdbx-lossless)

## Thay đổi liên kết Android

Kiểm tra riêng nguồn, bản vá, liên kết Kotlin và ABI của bản thường và F-Droid. Sau khi tải, đọc `mdbxRuntimeManifest()` và `mdbxBuildCapabilityManifest()` rồi gọi API đã sửa. Bỏ kết quả đến muộn sau khi khóa hoặc đổi kho. Android hỗ trợ Sky, Multi và Power. Với Glitter, thông báo chưa hỗ trợ và giữ bản gốc.

[Tích hợp Android và kiểm tra phiên bản](/vi/reference/mdbx-android) · [Kiểm tra ABI và liên kết UniFFI cũ](/vi/reference/mdbx-abi)

## Chạy kiểm thử hồi quy trong Mdbx

Các lệnh này lấy từ CI của lõi với Rust 1.86.0. Kiểm tra thêm liên kết cũ, khả năng tải từng ABI và ghi rồi đọc lại trên các ứng dụng liên quan.

```sh
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo test -p mdbx-storage-core --all-features --no-fail-fast
cargo test -p mdbx-ffi --no-fail-fast
cargo check -p mdbx-ffi --no-default-features
```

[Mdbx · CI](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/.github/workflows/ci.yml)

## Tái hiện lỗi và khôi phục

Dùng dữ liệu mẫu để thử sửa đồng thời, mất mạng và gửi yêu cầu lặp. Ghi riêng biên nhận cục bộ, trạng thái chờ và xác nhận từ máy chủ. Kiểm tra thay đổi chỉ được áp dụng một lần. Nếu mở lại thất bại, giữ bản sao lỗi cùng nhật ký và kiểm tra bản sao lưu trước nâng cấp ở nơi riêng. Tránh dùng ứng dụng cũ ghi đè tệp đã nâng cấp.

[Chẩn đoán, ảnh chụp và xung đột MDBX](/vi/guide/mdbx) · [Wiki nhà phát triển](/vi/reference/developer)
