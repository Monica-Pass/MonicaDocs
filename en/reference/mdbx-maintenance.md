---
title: "MDBX maintenance and regression tests"
permalink: /en/reference/mdbx-maintenance
article: false
---

# MDBX maintenance and regression tests

## Identify the writer

The Android 1.0.335 manifest declares MDBX3, format MDBX-3 and schema 17. Upstream Mdbx revision `97366f2` identifies runtime 3.0.0. Record the packaged source separately. Older MDBX3 builds may write MDBX-2. Compare the loaded manifest with the file inspection result.

[Android 1.0.335 · MDBX3_RUNTIME_PROVENANCE.json](https://github.com/Monica-Pass/Monica/blob/V1.0.335-26121712-02/Monica%20for%20Android/mdbx-engine/MDBX3_RUNTIME_PROVENANCE.json)

## Upgrade an older vault

Preflight with `inspect_vault_migration`. Opening with `open_vault` can migrate or maintain a vault. Preserve the original, committed WAL data and encrypted attachments. On independent copies, test direct upgrades from MDBX-1, MDBX-1-DRAFT and MDBX-2. Reopen and verify stable IDs, history, tombstones, snapshots and attachments. Interrupt an upgrade and verify the original remains usable. Block writes for unknown critical extensions and preserve unknown noncritical fields.

[MDBX3 compatibility and migration](/en/reference/mdbx-migration) · [Lossless JSON fields](/en/reference/mdbx-lossless)

## Change Android bindings

Check provenance, patches, generated Kotlin bindings and target ABIs separately for standard and F-Droid builds. Read `mdbxRuntimeManifest()` and `mdbxBuildCapabilityManifest()` after loading and exercise the changed API. Discard late results after locking or switching vaults. Android exposes Sky, Multi and Power. Report Glitter as unsupported and preserve the file.

[Android integration and version checks](/en/reference/mdbx-android) · [Legacy UniFFI bindings and ABI checks](/en/reference/mdbx-abi)

## Run regression checks in Mdbx

These checks come from engine CI using Rust 1.86.0. Add legacy binding verification, per-ABI loading and client round trips for affected targets.

```sh
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo test -p mdbx-storage-core --all-features --no-fail-fast
cargo test -p mdbx-ffi --no-fail-fast
cargo check -p mdbx-ffi --no-default-features
```

[Mdbx · CI](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/.github/workflows/ci.yml)

## Reproduce failures and recover

Use synthetic data for concurrent edits, network interruption and duplicate requests. Track local receipts, pending sync and remote acknowledgement separately. Check that retries apply a change once. If reopening fails, keep the failed copy and logs and test a pre-upgrade backup in isolation. Keep older clients from overwriting upgraded files.

[MDBX diagnostics, snapshots and conflicts](/en/guide/mdbx) · [Developer Wiki](/en/reference/developer)
