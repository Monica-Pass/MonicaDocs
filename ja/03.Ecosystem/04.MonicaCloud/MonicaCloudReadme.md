---
title: Monica Cloud 紹介
date: 2026-08-14 00:00:00
permalink: /ecosystem/MonicaCloudReadme
---

# Monica Cloud

> Monica Cloud は、ローカルファーストのクライアントに任意の同期・バックアップ・復旧を提供することを目指しています。<br>
> Cloud · Sync · Backup · Recovery

::: navCard
```yaml
- name: Monica Cloud
  desc: ゼロ知識同期サーバー & Web 保管庫（セルフホスト v0.1.0 公開済み、公式マネージド準備中）
  link: https://github.com/Monica-Pass/Monica-Cloud
  img: https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png
  badge: v0.1.0
  badgeType: tip
```
:::

::: note 概要
Monica Cloud は Monica エコシステム向けのゼロ知識同期サーバー・Web 保管庫です。セルフホスト版コア `v0.1.0` を公開済みで、公式マネージドサービスとマルチクライアント連携を同じプロトコルで推進しています。
:::

---

## プロジェクトの位置づけ

クロスデバイス同期・リモートバックアップ・復旧を必要とするユーザーに向け、「1 つのコア、2 つの提供形態」で提供します：

- **セルフホスト版コア**：オープンソース（`AGPL-3.0-only`）。単一ノードの SQLite、または複数レプリカの PostgreSQL + S3 互換オブジェクトストレージに対応し、Docker Compose / Helm の例を同梱
- **公式マネージドサービス（準備中）**：セルフホスト版と同じゼロ知識コアとクライアントプロトコルを共有し、公式サーバーとセルフホストサーバーを自由に切り替え可能
- 鍵導出と暗号化はクライアント側で行い、サーバーは暗号文と必要な運用メタデータのみを保持します

## 現在の状態

- [Monica Cloud リポジトリ](https://github.com/Monica-Pass/Monica-Cloud)は `v0.1.0`（Rust サーバー + Vue 3 WebUI）を公開済みです。アカウント、PBKDF2/Argon2id 鍵導出、TOTP 二要素認証、増分同期、楽観的競合検出、暗号化添付ファイル、有効期限/パスワード付き Send、監査ログ、管理コンソールに対応しています。
- WebUI はローカルロック解除、無操作自動ロック、暗号化エクスポート/インポート（Monica Cloud、Bitwarden JSON/CSV、KeePass CSV）、英語・簡体字中国語に対応しています。
- **現在の制約**：組織共有、WebAuthn/Passkey、TOTP リカバリーコード、および公式マネージドの管理プレーン / SLA は未実装です。Android・デスクトップ・ブラウザ拡張の連携を進めています。
- 中核データは引き続きローカル優先で、クラウド機能は任意の拡張であり強制ではありません。

## エコシステムとの関係

- Monica：ローカルファーストのパスワード管理と製品理念
- Monica Cloud：ゼロ知識プロトコル v1 に基づく任意の同期・バックアップ経路（セルフホスト `v0.1.0` 公開済み、公式マネージド準備中）
