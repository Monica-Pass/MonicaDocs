---
title: "Monica for iOS"
permalink: /ja/ecosystem/iOSReadme
article: false
---

# Monica for iOS

iPhone 版は開発中です。2027-01-02 時点で GitHub Releases に正式版の配布は確認できません。

[GitHub Releases](https://github.com/Monica-Pass/Monica-for-iOS/releases) · [機種変更前の暗号化バックアップと復元テスト](/ja/guide/backup)

[Monica for iOS · GitHub](https://github.com/Monica-Pass/Monica-for-iOS) · [Monica ユーザー Wiki](/ja/reference/catalogue)

## 謝辞

Monica の設計、互換性対応、および一部機能の方向性は、以下の優れたオープンソースプロジェクトやソフトウェアから多くの着想と支援を得ています。

- [Bitwarden](https://bitwarden.com/) - オープンソースのパスワード管理エコシステム、Vault モデル、同期機能の重要な参考
- [KeePass](https://keepass.info/) - ローカルパスワード保管庫の思想と `.kdbx` エコシステム互換の重要な基盤
- [Keyguard](https://github.com/AChep/keyguard-app) - Android パスワードマネージャーの操作体験の参考
- [Stratum Auth](https://github.com/stratumauth/app) - 認証アプリの体験、アイコン素材、関連互換対応の参考

### ロードマップ（簡易版） 🚦

- **初回リリースの重点（必達）**: MDBX ローカル Vault、コアエントリ管理、TOTP、WebDAV、iOS AutoFill
- **直近の検証（進行中）**: 署名済み実機検証、Keychain / LocalAuthentication、App Group、QuickType、カメラスキャン
- **今後の計画（検討/スケジュール予定）**: Passkey、Bitwarden 双方向同期、添付ファイル体験、より多くのクラウドサービス、Widget / Live Activity

> 上記の項目は、そのまま issue や milestone に落とし込んで追跡・分担できます。

### 謝辞 🙏

Monica の設計、互換性対応、および一部機能の方向性は、以下の優れたオープンソースプロジェクトやソフトウェアから多くの着想と支援を得ています。

---
---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=Monica-Pass/Monica-for-iOS&type=Date)](https://star-history.com/#Monica-Pass/Monica-for-iOS&Date)

---

## ライセンス

Copyright (c) 2025 JoyinJoester

Monica for iOS は [GNU General Public License v3.0](https://github.com/Monica-Pass/Monica-for-iOS/blob/HEAD/LICENSE) の下でオープンソースとして公開されています。

## サードパーティ製アイコン表記

- 本プロジェクトで使用しているサードパーティ製アイコン素材は [Stratum Auth app](https://github.com/stratumauth/app) に由来します（バージョン [v1.4.0](https://github.com/stratumauth/app/releases/tag/v1.4.0)、ディレクトリ [icons](https://github.com/stratumauth/app/tree/v1.4.0/icons) / [extraicons](https://github.com/stratumauth/app/tree/v1.4.0/extraicons)、GPL-3.0）
- ブランド名および Logo の商標権は、それぞれの権利者に帰属します
