<!-- Monica-Pass/Mdbx @ 97366f2e300e016d97a4965e5bc2eb9c565cdbaf · docs/android/README.zh-CN.md -->

[English](/en/reference/mdbx-android) · [通用接入](./mdbx-engine-client) · [Android 构建与接口](./mdbx-packaging) · [UniFFI 参考](./mdbx-ffi)

## 接手一个功能时先定位版本

以下对照基于 [MDBX a026c02](https://github.com/Monica-Pass/Mdbx/tree/a026c0269e9305621d46c2ba13a4afcb58a196f6) 和 [Monica b788e48](https://github.com/Monica-Pass/Monica/tree/b788e48b2d68c73299985048491ea35850a11bbb/Monica%20for%20Android) 的源码。表中“有”表示接口声明存在。交付前要分别核对普通版、F-Droid 目标提交和实际安装包。

1. 在 `Monica for Android` 下查 `mdbx-engine/MDBX3_RUNTIME_PROVENANCE.json`、`NATIVE_INTEGRATION_332_SOURCE_MANIFEST.json`、`build.gradle` 和绑定。记录源码修订、补丁集、生成器、ABI、每个 `.so` 的哈希与绑定版本。普通版预构建库和 F-Droid 源码构建可能来自不同修订。
2. 在 `mdbx-engine/src/main/java/uniffi/mdbx_ffi/mdbx_ffi.kt` 查函数、DTO 字段、可空性和错误类型。在所用 Rust 源中查对应 `#[uniffi::export]` 实现。遇到方法缺失，先确认当前产品是否已有另一条受保护的实现路径。
3. 运行 `Mdbx2NativeRuntime.ensureLoaded()` 所在的正常应用路径。核对 `mdbxRuntimeManifest()` 的 `runtimeVersion`、`storageFormat`、`currentSchemaVersion` 和 `ffiAbiProfile`，再查 `mdbxBuildCapabilityManifest()`。同名库、相同 contract 或 `commit-history` 能力都不足以确认某个新增方法存在。

| 功能 | 上游 Rust UniFFI | 该版 Monica Kotlin | 接入决定 |
| --- | --- | --- | --- |
| 检查升级、分页摘要、授权详情 | `inspect_vault_migration`、`list_object_summaries`、`reveal_object_with_device_context` | `inspectVaultMigration`、`listObjectSummaries`、`revealObjectWithDeviceContext` | 复用应用的会话和授权入口 |
| 历史原始页与旧预览 | `list_commit_history`、`list_commit_history_v2`、`list_commit_diff` | `listCommitHistory`、`listCommitHistoryV2`、`listCommitDiff` | 预览可能包含正文，按敏感数据处理 |
| 活动分组、字段名详情、条目恢复 | `list_history_activity`、`list_history_groups`、`describe_commit`、`list_object_history`、`compare_entry_revisions`、`restore_entry_content`、`execute_grouped_write_operation`、`grouped_operation_id` | 缺少这一组声明 | 合入对应核心及导出，再生成绑定和测试 |
| 受修订保护的写入 | 此上游版本缺少右侧方法 | `getVaultRevision`、`executeGuardedNativeOperationReported`、`executeGuardedExternalNativeOperationReported` | 保留应用的修订检查、操作日志和回执处理 |
| 数据库副本与完整恢复 | `create_backup`、`create_portable_backup` | `createBackup`、`createPortableBackup`，另有 `restoreCompleteBackup` | 单文件和外部 Blob 分别清点，按目标版本的恢复契约验证 |
| 同步、快照、诊断 | `export_manual_sync_bundle`、`apply_incremental_sync_segment`、`create_manual_snapshot`、`diagnostics_summary` | `exportManualSyncBundle`、`applyIncrementalSyncSegment`、`createManualSnapshot`、`diagnosticsSummary` | 核对仓储调用和实际产品入口 |

升级时把下游依赖的全部符号与准备打包的库做比对。上游 [ABI 检查](./mdbx-abi)只验证冻结基线。需要新增 API 时，同步所用 Rust 源和补丁，重新生成绑定，按 ABI 打包，再用旧绑定和新绑定各跑一次加载及功能测试。只替换 `.so` 无法给 Kotlin 增加声明。直接用上游产物覆盖下游库可能缺失应用依赖的接口。

## 从页面找到负责写入的代码

以下路径相对 `app/src/main/java/takagi/ru/monica/`。先按文件名和函数定位，行号随版本变化。

| 要做的事 | 从哪里跟进 | 要保持的行为 |
| --- | --- | --- |
| 选择数据库或打开旧库 | [`repository/MdbxRepositoryRouter.kt`](https://github.com/Monica-Pass/Monica/blob/b788e48b2d68c73299985048491ea35850a11bbb/Monica%20for%20Android/app/src/main/java/takagi/ru/monica/repository/MdbxRepositoryRouter.kt) 的 `repositoryFor` → [`Mdbx2Repository.kt`](https://github.com/Monica-Pass/Monica/blob/b788e48b2d68c73299985048491ea35850a11bbb/Monica%20for%20Android/app/src/main/java/takagi/ru/monica/repository/Mdbx2Repository.kt) | `RUST_MDBX2` 走 Rust。`KOTLIN_MDBX1` 在这里提示到管理页升级。新功能走应用仓储，旧 `MdbxVaultStore` 只作为历史实现参考 |
| 列表、详情、自动填充 | [`repository/Mdbx2VaultSessionExecutor.kt`](https://github.com/Monica-Pass/Monica/blob/b788e48b2d68c73299985048491ea35850a11bbb/Monica%20for%20Android/app/src/main/java/takagi/ru/monica/repository/Mdbx2VaultSessionExecutor.kt) 的 `withNativeReadVault`、`withAutofillReadVault` | 请求、来源、库 ID 和授权必须仍有效。自动填充沿用专用请求范围。借用的句柄由会话层释放 |
| 编辑密码 | [`repository/MdbxPasswordEditor.kt`](https://github.com/Monica-Pass/Monica/blob/b788e48b2d68c73299985048491ea35850a11bbb/Monica%20for%20Android/app/src/main/java/takagi/ru/monica/repository/MdbxPasswordEditor.kt) 的 `begin`、`load`、`saveChecked` → [`MdbxPasswordEditorPayload.kt`](https://github.com/Monica-Pass/Monica/blob/b788e48b2d68c73299985048491ea35850a11bbb/Monica%20for%20Android/app/src/main/java/takagi/ru/monica/repository/MdbxPasswordEditorPayload.kt) → [`MdbxOperationJournal.kt`](https://github.com/Monica-Pass/Monica/blob/b788e48b2d68c73299985048491ea35850a11bbb/Monica%20for%20Android/app/src/main/java/takagi/ru/monica/repository/MdbxOperationJournal.kt)、`commitNativeOperation` | 读取时留存基线，保存时复核来源、修订和会话。写前记录请求身份，提交后读回再更新应用视图 |
| 用户写入与发布 | `Mdbx2VaultSessionExecutor.withUserMutatingVault`、`withReceiptVault`、`withPublicationVault`、`flushExternalWorkingCopy` | 区分本地提交、应用投影更新和远端发布。中断后按回执恢复，发布失败保留待同步状态 |
| 历史和详情 | [`ui/screens/MdbxManagerScreen.kt`](https://github.com/Monica-Pass/Monica/blob/b788e48b2d68c73299985048491ea35850a11bbb/Monica%20for%20Android/app/src/main/java/takagi/ru/monica/ui/screens/MdbxManagerScreen.kt) → `Mdbx2Repository.listDeltaHistory`、`listCommitDiff` | 此版原始页每次至多 100 条，仓储总共截取 120 条。实现“更早记录”要让游标穿过仓储和页面 |

`databaseId` 是应用记录 ID，`vault.info().vaultId` 是库身份，`collectionId` 和 `objectId` 是库内身份。保存、移动和重开时核对来源与目标文件夹。保留 `mdbxDatabaseId` 和 `mdbxFolderId`，沿用原生对象 ID 映射。Room 投影受 `requireRoomMirrorAllowed` 约束。校验失败时重新加载原库，避免用缓存行覆盖新版本。

Monica 仅开放 Sky、Multi、Power。识别到 Glitter 时提示当前客户端不支持并保留原库。切库预览保持只读。锁定、退后台或切库时先撤销请求并隐藏标题、预览和正文，迟到回调在发布结果前再检查会话。设备密钥异常或解密失败时保留密文、配置和恢复材料，走原认证及恢复流程。F-Droid 的远端来源排除 OneDrive。

## 可编译的 Kotlin 调用示例

下面的独立示例用于测试库，调用放在 IO 调度器上。第一个函数只接受已完成迁移、已知身份的库。`openVault` 是可写打开，可能执行维护。Monica 页面借用现有会话时只使用里面的分页逻辑。每次加载一页，将 `nextCursor` 原样传回同一查询，锁定、写入或换库后丢弃旧游标。

```kotlin
import uniffi.mdbx_ffi.*

fun readPage(
    path: String, password: String, deviceId: String, expectedVaultId: String,
    collectionId: String, cursor: String?
): MdbxObjectSummaryPage {
    val migration = inspectVaultMigration(path)
    check(migration.initialized && !migration.unknownCriticalExtensions)
    check(!migration.requiresUpgrade)
    return openVault(path, password, deviceId).use { vault ->
        check(vault.info().vaultId == expectedVaultId)
        vault.listObjectSummaries(collectionId, null, 50u, cursor)
    }
}

fun moveBatch(
    vault: MdbxVault, operationId: String, sourceId: String,
    targetId: String, entryIds: List<String>
): MdbxWriteOperationResult {
    require(entryIds.isNotEmpty() && entryIds.distinct().size == entryIds.size)
    val commands = entryIds.map { MdbxWriteCommand.MoveEntry(it, sourceId, targetId) }
    return vault.executeWriteOperation(operationId, "move-entries", commands)
}
```

`moveBatch` 展示通用 FFI 的单批语义。调用方已经取得写入授权、核对目标和限额，并在第一次提交前固定操作 ID 与命令顺序。响应丢失时按原请求重试，核对 `alreadyCommitted` 和 `commitId`。该方法没有预期修订参数。Monica 编辑器继续使用 `commitNativeOperation` 的修订保护及应用日志，避免覆盖打开编辑器后出现的新修改。

## 示例任务：在管理页增加历史详情

1. 对照上表确认下游版本。接入分组页后，UI 保存每组的 `commitIds` 和下一页游标。历史详情按用户选择的具体提交加载。详情接口尚不可用时，只展示能确认的元数据。
2. 通过仓储把设备上下文传到 `describe_commit`，展示对象、动作、版本可用性和 `changed_fields`。`snapshot_available` 描述该对象版本材料。缺失时显示版本不可用。旧 `listCommitDiff` 的 `previousPayloadPreview` 和 `currentPayloadPreview` 属于敏感预览，避免传进常驻列表、日志或状态保存。
3. 做单项恢复前先核对 Adapter。`MdbxPasswordEditorPayload` 优先读取 `password_plain`，旧 `password` 有独立解码流程。自定义字段有 `custom_fields` 与 `customFields`，收藏和验证器使用 `is_favorite`、`authenticator_key`。核心按[有限字段名](https://github.com/Monica-Pass/Mdbx/tree/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/crates/mdbx-storage-ops/src/repo/history_action.rs)处理。若两个密码键同时存在，单改 `password` 可能仍显示原密码。只有字段映射、编码和关联数据都通过往返测试后才开放对应恢复按钮。
4. 确认时核对当前条目 `headCommitId`，并沿用应用的用户写入、回执和发布流程。冲突时刷新版本，重新比较并确认。恢复后重开，检查实际显示值、未选字段、附件引用、位置、策略和新增提交。

## 验收入口

在 Android 工程根目录选择匹配变体的任务。以下命令针对普通版 `app` 的 debug 变体，设备测试使用专用测试实例和合成数据。

```powershell
./gradlew.bat :app:testDebugUnitTest --tests '*MdbxPasswordEditorPayloadTest'
./gradlew.bat :app:connectedDebugAndroidTest '-Pandroid.testInstrumentationRunnerArguments.class=takagi.ru.monica.repository.Mdbx2RepositoryInstrumentedTest'
```

| 改动 | 现有测试入口 | 还要观察的结果 |
| --- | --- | --- |
| 打开、升级 | `Mdbx2MigrationInstrumentedTest`、`Mdbx1RetirementInstrumentedTest` | 拒绝升级、备份失败、重开后身份和数据保留 |
| 详情、保存 | `MdbxPasswordEditorInstrumentedTest`、`Mdbx2UnknownTypeInstrumentedTest` | 锁定时迟到结果丢弃，未知字段和大整数往返，旧编辑器保存冲突 |
| 写入中断与同步 | `MdbxProcessRecoveryInstrumentedTest`、`Mdbx2ExternalPublicationInstrumentedTest`、`Mdbx2ConflictResolutionInstrumentedTest` | 已提交未发布时重试只补发布，同一操作只出现一次 |
| 备份和历史 | `Mdbx2BackupInstrumentedTest`、`Mdbx2RepositoryInstrumentedTest` | 验证外部内容可读，构造跨页分组、超过 120 条记录、恢复时 head 已变化的场景 |

右列是验收目标。记录实际执行的变体、设备 ABI、运行库和测试结果。新增功能缺少对应断言时补测。上游 Rust 测试、绑定编译、APK 加载和真实页面操作分别记录。
