---
title: "MDBX 维护与回归测试"
permalink: /reference/mdbx-maintenance
article: false
---

# MDBX 维护与回归测试

## 先核对哪个版本在写文件

Android 1.0.335 的运行库清单标明 MDBX3、文件格式 MDBX-3、schema 17。上游 Mdbx 修订 `97366f2` 的运行库版本为 3.0.0。应用打包来源和上游版本需要分别记录。旧版 MDBX3 也可能写 MDBX-2，判断文件兼容性时查看运行库清单和文件预检结果。

[Android 1.0.335 · MDBX3_RUNTIME_PROVENANCE.json](https://github.com/Monica-Pass/Monica/blob/V1.0.335-26121712-02/Monica%20for%20Android/mdbx-engine/MDBX3_RUNTIME_PROVENANCE.json)

## 升级旧库

先用 `inspect_vault_migration` 预检。`open_vault` 可能执行迁移或维护。保留原库、已提交的 WAL 内容与加密附件，在独立副本上覆盖 MDBX-1、MDBX-1-DRAFT 和 MDBX-2 直升场景。检查稳定 ID、历史、删除标记、快照和附件，关闭重开后再读一遍。模拟中断并确认失败时原件仍可用。未知关键扩展应停止写入，未知非关键字段须无损保留。

[MDBX3 兼容与迁移](/reference/mdbx-migration) · [无损读写 JSON 字段](/reference/mdbx-lossless)

## 修改 Android 绑定

分别检查普通版和 F-Droid 的来源清单、补丁、生成的 Kotlin 绑定及目标 ABI。装载后读取 `mdbxRuntimeManifest()` 和 `mdbxBuildCapabilityManifest()`，实际调用变更的接口。锁定或切库后，延迟返回的数据不得重新显示。Android 仅开放 Sky、Multi、Power。遇到 Glitter 库保留原件并提示不支持。

[Android 接入与版本核对](/reference/mdbx-android) · [UniFFI 旧绑定与 ABI 校验](/reference/mdbx-abi)

## 在 Mdbx 仓库运行回归检查

以下命令取自引擎 CI，使用 Rust 1.86.0。根据改动范围补跑旧绑定校验、各 ABI 装载和目标客户端的往返测试。

```sh
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo test -p mdbx-storage-core --all-features --no-fail-fast
cargo test -p mdbx-ffi --no-fail-fast
cargo check -p mdbx-ffi --no-default-features
```

[Mdbx · CI](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/.github/workflows/ci.yml)

## 故障复现与回退

用合成数据模拟并发编辑、网络中断与重复请求。分别记录本地提交回执、待同步状态和远端确认。重试后检查同一操作只生效一次。若新版本无法重开，保留失败副本和日志，在隔离位置验证升级前的备份，避免旧客户端覆盖升级后的文件。

[MDBX 诊断、快照与冲突处理](/guide/mdbx) · [开发者 Wiki](/reference/developer)
