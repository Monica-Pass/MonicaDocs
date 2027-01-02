---
title: "WebRTC で別ネットワークと同期"
date: 2027-01-02 09:00:00
permalink: /ja/guide/webrtc
categories:
  - バックアップと同期
---

# WebRTC で別ネットワークと同期

> **対象バージョン 1.0.336**<span class="version-note">（執筆時点で 336 は未リリースです）</span>

## 先に庫と方向を選択

両端とも通常版または F-Droid の対応版を使います。**設定 → データベースとバックアップ** → 同期 → WebRTC 同期 → 設定を開きます。初期状態はオフです。同じ方式を選び、設定を入力して「保存して有効にする」をタップします。「有効・ペアリング待ち」で端末を追加します。モバイル回線では Wi-Fi 限定をオフにします。両端ともオンラインでロックを解除し、アプリを前面に保ちます。

> 庫・方向・自動同期・間隔は近くの同期と共通、ペアは別です。確認直後に同期を試みます。対面または信頼できる通話で6桁を照合し、完全一致時のみ両端で確認します。不一致なら中止します。

## 接続方式を1つ選ぶ

- **コード** — A の招待を B が読み、B の応答を A が読みます。全文の貼り付けも可能です。約3分有効で公開は避けます。切断後は相手を選び、今すぐ同期して再度往復します。
- **WebDAV** — 同一のバックアップ接続を再利用するか、共有の読み書き可能な HTTPS フォルダーを用意します。最終 URL、ユーザー名、アプリパスワードを設定し PUT/GET を確認、招待を1回読みます。保存対象は短期の暗号化接続情報だけです。
- **自前 WebSocket** — [構築手順](/ja/reference/webrtc-deployment#docker)で DNS、TLS、RTC_TOKEN を用意し signal と Caddy を起動します。両端に自分のドメインの wss://rtc.example.org/rtc と同じトークン値（Bearer なし）を設定し招待を読みます。

## 接続できないとき

サーバーは未設定です。直接接続時は空欄、NAT 越えは自分のホストで stun:turn.example.org:3478、必要なら turn:turn.example.org:3478?transport=udp と TURN 専用認証を設定します。中継限定で試せます。オフラインの庫は預けられません。成功時刻とテスト項目を両端で確認します。

## 参考資料

- [WebRTC 同期とサーバー構築 · 中文](/ja/reference/webrtc-deployment)
- [Docker Compose · WebSocket](/ja/reference/webrtc-deployment#docker)
- [STUN · TURN](/ja/reference/webrtc-deployment#turn)
- [KMP・ブラウザー拡張向け WebRTC 連携 · 中文](/ja/reference/webrtc-integration)

[← Monica ユーザー Wiki](/ja/reference/catalogue)
