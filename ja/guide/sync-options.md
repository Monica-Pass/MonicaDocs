---
title: "バックアップと同期の選択"
date: 2027-01-02 09:00:00
permalink: /ja/guide/sync-options
categories:
  - バックアップと同期
---

# バックアップと同期の選択

**Monica Android · 1.0.335**

## 目的で選ぶ

**設定 → データベースとバックアップ** で目的に沿って選びます。

- 誤削除や機種変更には [機種変更前の暗号化バックアップと復元テスト](/ja/guide/backup) で複数世代を残します。フォルダーの手動分は保持され、自動分は設定に従い整理されます。
- NAS へ定期保存するなら [WebDAV の暗号化バックアップと復元](/ja/reference/webdav-backup-specification)。ZIP は相手側で復元操作が必要です。リモート KDBX/MDBX は各管理画面で開きます。
- 同時に接続できる場合は LAN 内で [近くの端末とのペアリングと同期方向](/ja/guide/nearby)、異なるネットワークでは [WebRTC で別ネットワークと同期](/ja/guide/webrtc)。**対象バージョン 1.0.336（執筆時点で 336 は未リリースです）**。サーバーのアカウントは [Bitwarden と Vaultwarden の個人庫](/ja/guide/bitwarden) へ。

## テスト項目で方向を確認

両端でバックアップを取り、同期経路を1つだけ有効にします。A でダミー項目を作り B で確認、双方向なら B の編集を A で確認します。誤操作や削除も伝わります。競合時は編集を止めて両方を保存し比較します。

[← Monica ユーザー Wiki](/ja/reference/catalogue)
