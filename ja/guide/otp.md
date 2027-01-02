---
title: "OTP の登録と移行"
date: 2027-01-02 09:00:00
permalink: /ja/guide/otp
categories:
  - 日常の操作
---

# OTP の登録と移行

**Monica Android · 1.0.335**

## 新規登録

1. サイトで二段階認証を有効にして復旧コードをオフライン保管します。認証器の＋で QR を読むか秘密鍵を入力し、アカウント、方式、メモを確認します。
2. 生成コードをサイトに入力します。TOTP は時計、方式、桁数、周期を確認します。HOTP はカウンターを使うので移行後は片方のみで生成します。

## 移行後の確認

[機種変更前の暗号化バックアップと復元テスト](/ja/guide/backup) で設定とメモを保存します。Steam は30秒・5文字です。KeePass の Yandex と mOTP は保護された拡張 URI で、他アプリでは表示のみの場合があります。サイトで確認するまで旧端末を残し、QR や秘密情報を共有しないでください。

## 参考資料

[OTP の保存と互換性 · 中文](/ja/reference/otp-storage)

[← Monica ユーザー Wiki](/ja/reference/catalogue)
