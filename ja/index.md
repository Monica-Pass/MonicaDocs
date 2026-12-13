---
# https://vitepress.dev/reference/default-theme-home-page
layout: home
description: Monica は Android 向けのオープンソースのパスワード管理アプリです。アカウント登録なしで、端末にパスワードを保存し、二段階認証コードを生成し、非公開のメモを管理できます。通常版では、Google Drive へのアクセスを許可すると、データのバックアップと復元、選択したデータベースファイルの同期ができます。
privacyLabel: プライバシーポリシー
termsLabel: 利用規約
contactLabel: 開発者に連絡

landingFeatures:
  - title: パスワード管理
    details: "ローカルの機密フィールドには AES-256-GCM を使用します。Room はフィールド単位の暗号化であり、タイトル、URL、ユーザー名などのメタデータがすべて暗号化されるわけではありません。データベース全体の暗号化ではありません。"
    icon: <i class="ri-key-2-fill"></i>
  - title: 2FA 認証器
    details: QRコードスキャン対応のTOTP認証器を内蔵。コードの有効期限が切れる前に自動でカウントダウンし、ワンタップでコピーできます。
    icon: <i class="ri-timer-2-fill"></i>
  - title: カード ＆ メモ
    details: 銀行カード、身分証明書、プライベートメモを安全に保存。すべての機密情報を完全に自分でコントロールできます。
    icon: <i class="ri-bank-card-fill"></i>
  - title: Material Design 3
    details: GoogleのMaterial Design 3設計ガイドラインに厳格に準拠。ダイナミックカラー構成とダークモードに対応し、純粋で広告のないUIを提供します。
    icon: <i class="ri-palette-fill"></i>
  - title: Android Keystore
    details: "Android Keystore は対応する鍵情報を保護しますが、ハードウェア保護は端末に依存します。解錠後のプロセスは平文を扱います。Root、コード注入、侵害された OS での機密性は保証できません。"
    icon: <i class="ri-shield-keyhole-fill"></i>
  - title: 選べる同期とバックアップ
    details: Bitwarden や WebDAV を利用できます。Android 通常版では、Google Drive へのアクセスを許可すると、データのバックアップと復元、データベースファイルの同期もできます。
    icon: <i class="ri-cloud-off-fill"></i>
---
