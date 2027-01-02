---
title: "MDBX の保守と回帰テスト"
permalink: /ja/reference/mdbx-maintenance
article: false
---

# MDBX の保守と回帰テスト

## 書き込み元を特定する

Android 1.0.335 のマニフェストは MDBX3、形式 MDBX-3、スキーマ 17 を示します。上流 Mdbx の `97366f2` はランタイム 3.0.0 です。アプリのビルド元は別に記録します。古い MDBX3 は MDBX-2 を書く場合があるため、ロード後の情報とファイル検査結果を照合します。

[Android 1.0.335 · MDBX3_RUNTIME_PROVENANCE.json](https://github.com/Monica-Pass/Monica/blob/V1.0.335-26121712-02/Monica%20for%20Android/mdbx-engine/MDBX3_RUNTIME_PROVENANCE.json)

## 旧形式からの移行

`inspect_vault_migration` で事前確認します。`open_vault` は移行や保守を実行する場合があります。原本、コミット済み WAL、暗号化した添付を保存し、独立したコピーで MDBX-1、MDBX-1-DRAFT、MDBX-2 からの直接移行を試します。再度開いて ID、履歴、削除マーカー、スナップショット、添付を確認します。中断後も原本が使えることを確かめます。未知の必須拡張では書き込みを止め、未知の任意フィールドは保持します。

[MDBX3 の互換性と移行](/ja/reference/mdbx-migration) · [JSON フィールドの保持](/ja/reference/mdbx-lossless)

## Android バインディングの変更

通常版と F-Droid 版でソース、パッチ、生成した Kotlin コード、対象 ABI を個別に確認します。ロード後に `mdbxRuntimeManifest()` と `mdbxBuildCapabilityManifest()` を読み、変更した API を呼び出します。ロックや切り替え後の遅延結果は破棄します。Android は Sky、Multi、Power に対応し、Glitter の場合は非対応と表示して原本を保持します。

[Android 連携とバージョン確認](/ja/reference/mdbx-android) · [旧 UniFFI バインディングと ABI 検証](/ja/reference/mdbx-abi)

## Mdbx での回帰テスト

以下は Rust 1.86.0 を使うエンジン CI のコマンドです。変更に応じて旧バインディング、各 ABI のロード、対象アプリでの保存と再読込も検証します。

```sh
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo test -p mdbx-storage-core --all-features --no-fail-fast
cargo test -p mdbx-ffi --no-fail-fast
cargo check -p mdbx-ffi --no-default-features
```

[Mdbx · CI](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/.github/workflows/ci.yml)

## 障害の再現と復旧

テストデータで同時編集、通信中断、重複要求を試します。ローカルの確定、同期待ち、サーバーの確認を分けて記録し、再試行が二重反映されないことを確認します。再度開けない場合は失敗時のコピーとログを保存し、別の場所で移行前のバックアップを確認します。旧版で移行済みファイルを上書きしないでください。

[MDBX の診断・スナップショット・競合解決](/ja/guide/mdbx) · [開発者 Wiki](/ja/reference/developer)
