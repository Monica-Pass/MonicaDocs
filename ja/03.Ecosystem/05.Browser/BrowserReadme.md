---
title: "Monica for Extension"
permalink: /ja/ecosystem/BrowserReadme
article: false
---

# Monica for Extension

[GitHub Releases · v1.0.108](https://github.com/Monica-Pass/Monica-for-Extension/releases/tag/v1.0.108)

## Chrome / Edge 128+

1. 拡張機能の ZIP を固定の場所に展開し、manifest.json が直下にあるフォルダーを確認します。
2. chrome://extensions または edge://extensions でデベロッパーモードを有効にし、「パッケージ化されていない拡張機能を読み込む」からフォルダーを選択します。
3. 拡張機能で独立した保管庫を設定し、テスト用のログインを保存して対象サイトで候補を確認します。更新前にバックアップを取り、同じブラウザープロファイルを使います。

## Firefox 153+

未署名 XPI は about:debugging で一時的に読み込めます。再起動後は再読込が必要です。通常版への常設には Mozilla の署名が必要です。

[Firefox](https://github.com/Monica-Pass/Monica-for-Extension/blob/main/docs/FIREFOX.md) · [バックアップと同期](https://github.com/Monica-Pass/Monica-for-Extension/blob/main/docs/SYNC_COMPATIBILITY.md)

[Monica for Extension · GitHub](https://github.com/Monica-Pass/Monica-for-Extension) · [Monica ユーザー Wiki](/ja/reference/catalogue)
