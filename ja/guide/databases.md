---
title: "配布版とデータベースの選び方"
date: 2027-01-02 09:00:00
permalink: /ja/guide/databases
categories:
  - データベース管理
---

# 配布版とデータベースの選び方

**Monica Android · 1.0.335**

## データの場所で選ぶ

- **ローカル**は1台で使う場合に適します。Monica のマスターパスワードで解除し、機種変更前に [機種変更前の暗号化バックアップと復元テスト](/ja/guide/backup) を行います。
- **MDBX** は庫を分けたい場合に適します。**設定 → データベースとバックアップ** → MDBX データベース管理で .mdbx を作成または開きます。元ファイルと添付フォルダーを保管し、移行先で専用パスワードを使ってコピーを確認します。
- **KeePass** は「ローカル KeePass データベース」で .kdbx と必要なパスワード・キーファイルを指定します。編集は選択した庫に書き込まれます。コピーで試し、2つの版は [KDBX のオフライン比較と選択マージ](/ja/guide/kdbx) で比較します。
- 既存のサーバーは [Bitwarden と Vaultwarden の個人庫](/ja/guide/bitwarden) を参照。両版でフォルダーと WebDAV のバックアップが使えます。Google Drive と OneDrive の組み込み接続は通常版のみです。

## ローカル MDBX の作成時

初期選択は **Multi** です。以下は Argon2id のメモリ設定で、解除には別途メモリも必要です。性能が低い端末で再ロック、解除と添付の読込を試します。

- **Sky · 8 MB** — 低メモリ向け。最も軽量です。
- **Multi · 64 MB** — 通常の利用に推奨。
- **Power · 256 MB** — メモリ消費が大きく、解除に時間がかかります。

Android は Glitter 未対応です。元の庫を残し、対応クライアントで開きます。自動変換やダウングレードは行われません。

## 参考資料

[MDBX 共通ストレージ仕様 · 中文](/ja/reference/mdbx-contract)

[MDBX の診断・スナップショット・競合解決](/ja/guide/mdbx)

[← Monica ユーザー Wiki](/ja/reference/catalogue)
