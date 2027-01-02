---
title: "生成器・SSH・GPG・API トークン"
date: 2027-01-02 09:00:00
permalink: /ja/guide/keys
categories:
  - 日常の操作
---

# 生成器・SSH・GPG・API トークン

**Monica Android · 1.0.335**

## 生成結果を保存

1. 生成器で文字・単語・フレーズ・PIN を選び、サイトの条件を設定します。結果からコピー、ユーザー名またはパスワードとして新規作成を選びます。保存先を確認し、ロック後に開き直します。
2. SSH では OpenSSH 公開鍵・指紋・秘密鍵を選びます。サーバーに渡すのは公開鍵だけです。GPG は書き出しまたは新規保存できます。指紋を照合し、秘密鍵とパスフレーズを別保管して復元を試します。

## 既存トークンの保存

パスワードの＋ → 種類 → API トークンで書込可能なネイティブ MDBX と分類を指定します。提供元、API URL、トークンを保存し、フィルターとタイトル検索で確認します。庫を変える前に保存先を確認します。失効操作は提供元で行います。

## 参考資料

[MDBX ネイティブ API トークン · English](/ja/reference/native-api-tokens) · [Android・CLI の SSH と GPG の互換性 · 中文](/ja/reference/ssh-gpg)

[← Monica ユーザー Wiki](/ja/reference/catalogue)
