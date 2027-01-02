<!-- Monica-Pass/Mdbx @ 97366f2e300e016d97a4965e5bc2eb9c565cdbaf · docs/android/MDBX2_ANDROID_INTEGRATION.zh-CN.md -->

维护 Monica 时先读[版本差异、调用路径和可编译 Kotlin 示例](./mdbx-android)。本文按上游 [UniFFI 源码](https://github.com/Monica-Pass/Mdbx/tree/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/crates/mdbx-ffi/src)说明接口。签名片段用于查阅，省略号表示省略参数。以目标版本生成的 Kotlin 声明为准。新增接口的集成需要对应源码、绑定、原生产物及应用验收。

## 1. 先理解三件事

### 1.1 MDBX2 不是一个"文件格式库"，而是一个带策略的本地对象数据库

vault 是一个 SQLite 文件，但客户端 **不得** 把它当 SQLite 用。所有读写都必须
经过 FFI。引擎负责：加密、提交图（commit DAG）、冲突、墓碑与因果确认、
key epoch、Tiga 安全策略、格式迁移。这些不变量无法在 Kotlin 侧重建。

### 1.2 查询实际构建

[本仓库 FFI](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/crates/mdbx-ffi/Cargo.toml) 关闭 storage 默认 feature，显式启用 `core` 和 `filesystem-blob-store`。按目标产物查询编译能力。Android 的原生 KDBX 编辑有自己的读写和修订保护流程，MDBX 的格式转换 Adapter 只覆盖其定义的投影。

### 1.3 打开 vault 会自动升级格式

这里描述本仓库的新版核心。接入前检查打包产物实际返回的 `writable_storage_format`，旧版 MDBX3 运行库可能仍写 `MDBX-2`。
新建库只写 `MDBX-3`。只读检查、确认并核验原格式备份后，用原解锁方式调用对应的 `open_vault*`。MDBX1、草稿版和 MDBX2 均可直接升级。已认证的 MDBX2 必须验证解锁后才能重新认证文件头，仅传路径的 `upgrade_vault` 不能执行这一步。更早的未认证库可能在验证凭据前迁移。完成后复查格式、schema 和库 ID。
升级后 `min_writer_version = MDBX-3`，不可交回旧客户端写入。

这是一条 **单向边界**。如果你的产品需要"用户确认后再升级"，必须走第 4 节的
受控迁移流程，而不是直接调用 `open_vault`。

---

## 2. 构建与打包

### 2.1 目标 ABI

Android 需要为每个 ABI 各构建一份动态库。推荐使用 `cargo-ndk`：

```bash
cargo install cargo-ndk
rustup target add aarch64-linux-android armv7-linux-androideabi x86_64-linux-android
```

```bash
cargo ndk \
  -t arm64-v8a \
  -t armeabi-v7a \
  -t x86_64 \
  -o android/src/main/jniLibs \
  build -p mdbx-ffi --release
```

`crates/mdbx-ffi/Cargo.toml` 中 `crate-type = ["staticlib", "cdylib", "rlib"]`，
产物名为 `libmdbx_ffi.so`。

最终 jniLibs 布局：

```text
src/main/jniLibs/
  arm64-v8a/libmdbx_ffi.so
  armeabi-v7a/libmdbx_ffi.so
  x86_64/libmdbx_ffi.so
```

以上为开发构建。发行构建使用 [MDBX3 构建脚本](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/scripts/build-mdbx3-android.ps1)和[分 ABI 打包脚本](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/scripts/package-mdbx3-android-abi-splits.ps1)。按目标设备验证 APK 内 `lib/<abi>/libmdbx_ffi.so`，包括受支持的 x86_64 设备。旧 MDBX2 发布资产名仅用于旧版本。

### 2.2 生成 Kotlin 绑定

MDBX2 使用 **UniFFI 0.31.1 proc-macro 模式**（`uniffi::setup_scaffolding!()`），
仓库中 **没有 `.udl` 文件**。因此必须用 library mode 从已构建的动态库生成绑定：

```bash
cargo install uniffi --version 0.31.1 --locked --features cli
```

```bash
uniffi-bindgen generate \
  --language kotlin \
  --out-dir android/src/main/java \
  target/aarch64-linux-android/release/libmdbx_ffi.so
```

要点：

- 位置参数是 **已编译的 cdylib 路径**，不是源码路径。
- 只需从任意一个 ABI 的产物生成一次，绑定与 ABI 无关。
- 生成的 Kotlin 文件是 **构建产物**。建议纳入 Gradle 构建步骤自动生成，
  而不是手工提交并手工修改。任何手改都会在下次升级引擎时丢失，
  并可能与 Rust 侧签名不一致导致运行时崩溃。

### 2.3 运行时依赖

生成的 Kotlin 绑定依赖 JNA。在 `build.gradle.kts` 中加入：

```kotlin
dependencies {
    implementation("net.java.dev.jna:jna:5.17.0@aar")
}
```

### 2.4 版本锁定

引擎版本、UniFFI 版本、绑定文件三者必须同源。建议在 CI 中：

1. 构建 `mdbx-ffi`；
2. 生成绑定；
3. 校验生成结果与仓库中的绑定一致（若选择提交绑定）；
4. 不一致即失败。

引擎侧 CI 使用 **Rust 1.86.0**（钉死在 `.github/workflows/ci.yml`，仓库中
没有 `rust-toolchain.toml`）。构建 `mdbx-ffi` 时建议使用同一版本，避免
编译器版本差异导致的行为差异。注意 UniFFI 必须是 `0.31.1`，与
`crates/mdbx-ffi/Cargo.toml` 中的依赖版本严格一致，否则生成的绑定与
cdylib 的 scaffolding 不匹配。

---

## 3. 能力发现

在打开任何 vault 之前，可以先查询本次构建实际启用了哪些能力。这是一个
**顶层函数，不需要 vault**：

```kotlin
val manifest = mdbxBuildCapabilityManifest()
```

`MdbxBuildCapabilityManifest` 字段：

| 字段 | 含义 |
| --- | --- |
| `profile` | 构建 profile |
| `engineVersion` | 引擎版本 |
| `storageProfile` | 存储 profile（按实际构建读取） |
| `enabledStorageCapabilityIds` | 已启用存储能力 ID |
| `disabledOptionalStorageCapabilityIds` | 已关闭的可选存储能力 ID |
| `syncProfile` | 同步 profile |
| `syncProtocolVersion` | 同步协议版本 |
| `enabledSyncCapabilityIds` | 已启用同步能力 ID |
| `disabledOptionalSyncCapabilityIds` | 已关闭的可选同步能力 ID |

`mdbxRuntimeManifest()` 提供运行库、格式及 ABI 身份。构建清单只描述已编译模块。显示操作前还需核对绑定、目标库关键扩展、Adapter、产品策略、当前授权及对端能力。

## 4. 迁移编排（最关键的一节）

### 4.1 三个顶层函数

```kotlin
fun inspectVaultMigration(path: String): MdbxMigrationInfo
fun createPortableBackup(sourcePath: String, destination: String): MdbxBackupInfo
fun upgradeVault(path: String): MdbxMigrationInfo
```

`MdbxMigrationInfo`：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `initialized` | `Boolean` | 文件是否是已初始化的 vault |
| `formatVersion` | `String?` | 当前格式版本 |
| `schemaVersion` | `UInt?` | 当前 schema 版本 |
| `minReaderVersion` | `String?` | 最低读取者版本 |
| `minWriterVersion` | `String?` | 最低写入者版本 |
| `requiresUpgrade` | `Boolean` | 是否需要升级 |
| `unknownCriticalExtensions` | `Boolean` | 存在未知关键扩展 |
| `targetFormatVersion` | `String` | 本次构建的目标格式版本 |
| `targetSchemaVersion` | `UInt` | 本次构建的目标 schema 版本 |

`inspectVaultMigration` 以 **只读** 方式打开文件，不需要口令，不会修改任何字节。
当检测到需要升级时，它还会执行迁移前完整性校验。

### 4.2 用户确认后升级的流程

```text
inspectVaultMigration(path)
        │
        ├── initialized == false ──────────────► 停止打开，保留原文件，另选新路径创建
        │
        ├── unknownCriticalExtensions == true ─► 拒绝打开，提示升级 App
        │
        ├── requiresUpgrade == false ──────────► 直接 openVault
        │
        └── requiresUpgrade == true
                │
                ├─► 向用户展示：当前版本 → 目标版本，并明确告知
                │   "升级后请使用支持新格式的客户端写入此 vault"
                │
                ├─► 用户确认后：createPortableBackup(path, backupPath)
                │
                ├─► 核验原格式备份及库身份
                │
                └─► 用原解锁方式打开，例如 openVault(path, password, deviceId)，然后复查格式
```

确认前只执行检查。`openVault` 先打开数据库，再验证口令，认证失败也可能已经完成格式迁移。未知格式、超前 schema 或关键扩展应停止写入。旧客户端能否读取还取决于其扩展和加密能力。

### 4.3 `createPortableBackup` 为什么必须用它

`createPortableBackup` 不是 `File.copy`。它：

1. 以只读方式打开源库（无需凭据）；
2. 执行 SQLite 在线备份；
3. 强制目标库 `journal_mode = DELETE`；
4. 运行 `quick_check(1)`；
5. 校验目标库的迁移信息与 `vault_id` 与源库一致；
6. 确认目标不存在 `-wal` / `-shm` 边车文件；
7. `fsync` 后原子落地（目标已存在则拒绝覆盖）。

产出是 **单文件、无边车、可直接上传的可移植副本**。

vault 运行时是 WAL 模式（`journal_mode=WAL; secure_delete=ON`）。因此
**只复制主 `.mdbx` 文件是错误的**，会丢失 WAL 中尚未 checkpoint 的数据。
使用 `createPortableBackup` 或已打开实例的 `createBackup(destination)` 生成数据库副本。外部 Blob 要另行清点、传输和验证。恢复演练应在新位置重开并读取代表性附件。

## 5. 创建、打开与解锁

### 5.1 顶层入口

```kotlin
fun createVault(path: String, password: String, deviceId: String): MdbxVault
fun createVaultWithTigaMode(path: String, password: String, deviceId: String, mode: MdbxTigaMode): MdbxVault

fun openVault(path: String, password: String, deviceId: String): MdbxVault
fun openVaultWithSecurityKey(path: String, keyMaterial: ByteArray, deviceId: String): MdbxVault
fun openVaultWithPasswordSecurityKey(path: String, password: String, keyMaterial: ByteArray, deviceId: String): MdbxVault
```

`createVault` 默认使用 `MdbxTigaMode.MULTI`。创建过程是 **失败自清理** 的：
若中途失败，不会留下半初始化的文件。

### 5.2 `deviceId` 必须稳定

`deviceId` 参与提交署名、设备头（device head）与墓碑确认证明。它必须：

- 在同一设备上同一安装内跨进程保持稳定。重装后无法恢复身份时登记新设备；
- 在不同设备上唯一；
- **绝不** 使用会变化的值（如每次启动生成的 UUID）。

`deviceId` 漂移会导致墓碑无法被确认，进而阻塞清理，并在提交历史中产生
虚假的"新设备"。

### 5.3 vault 句柄

`MdbxVault` 持有原生 `VaultRuntime`。会话层按库管理生命周期和写入顺序，在 IO 调度器上调用。独立持有的句柄用 `use` 或 `finally` 关闭，借用的句柄由提供者关闭。锁定时立即撤销应用侧授权并清空展示状态，避免后台回调恢复已过期的结果。

`vault.info()` 返回 `VaultInfo { vaultId, deviceId }`。

### 5.4 存储位置

vault 必须放在应用私有目录（`context.filesDir` 或 `context.noBackupFilesDir`）。
路径以 **绝对路径字符串** 传给 FFI。

不要把 vault 放在 `context.cacheDir`（系统会清理），也不要依赖 Android
自动备份（`allowBackup`）来备份 vault，请用 `createPortableBackup`。

---

## 6. 保留 working copy 与远端同步模型

以私有工作副本处理 SAF 或远端来源。按库串行安排变更和发布，保存基线修订、操作回执和待发布状态。发布前核对外部来源是否已变化，变化时进入合并或冲突流程。本地提交成功后若上传失败，保留工作副本并显示待同步。重试时根据回执继续发布。详见[应用调用路径](./mdbx-android)。

## 7. 读取：一律走有界接口

### 7.1 分页契约

分页接口使用各自的不透明 cursor：

```kotlin
fun listObjectSummaries(
    collectionId: String,
    objectTypeId: String?,
    pageSize: UInt,
    cursor: String?,
): MdbxObjectSummaryPage
```

```kotlin
data class MdbxObjectSummaryPage(
    val items: List<MdbxObjectSummary>,
    val nextCursor: String?,
)
```

`pageSize` 合法范围是 **1 到 200**（对象、集合、附件、冲突、快照、
对象元数据 summary 均为 200；提交历史为 100）。超出范围会返回错误，
不会被静默截断。`nextCursor` 为 `null` 表示已到末页。

### 7.2 摘要含标题，省去业务正文

`MdbxObjectSummary` 只包含展示元数据，**不包含 payload**：

```kotlin
data class MdbxObjectSummary(
    val objectId: String,
    val collectionId: String,
    val objectTypeId: String,
    val title: String,
    val payloadSchemaVersion: UInt,
    val headCommitId: String,
    val deleted: Boolean,
    val updatedAt: String,
)
```

列表页、搜索结果页、导航页 **只能用 summary**。这既是性能要求，也是安全要求：
标题仍可能敏感，锁定时同步隐藏。

### 7.3 常用读取接口

| 用途 | 方法 |
| --- | --- |
| 集合列表 | `listCollectionSummaries(pageSize, cursor)` |
| 集合内对象列表 | `listObjectSummaries(collectionId, objectTypeId, pageSize, cursor)` |
| 单个对象元数据 | `getObjectSummary(objectId)` |
| 已删除对象 | `listDeletedObjectSummaries(collectionId, objectTypeId, pageSize, cursor)` / `listAllDeletedObjectSummaries(objectTypeId, pageSize, cursor)` |
| 附件列表 | `listAttachmentSummaries(collectionId, objectId, pageSize, cursor)` |
| 提交历史 | `listCommitHistory(pageSize, cursor)`、`listCommitHistoryV2(pageSize, cursor)` |
| 分支 | `listBranches()` |
| 快照 | `listSnapshotSummaries(pageSize, cursor)` |
| 未解决冲突 | `listUnresolvedConflictSummaries(objectType, pageSize, cursor)` |

`listObjects`、`listEntries`、`getObject` 等一次性返回完整 payload 的接口
属于 **MDBX1 兼容路径**。新 Android 界面不应使用它们；它们会把整集合的明文
读进内存。

---

## 8. 揭示明文：必须经过 Tiga 授权

### 8.1 揭示接口

```kotlin
fun revealObject(objectId: String): MdbxObjectDisclosureResult
fun revealObjectWithLimits(objectId: String, limits: MdbxObjectDisclosureLimits): MdbxObjectDisclosureResult
fun revealObjectWithDeviceContext(objectId: String, device: MdbxDeviceContext): MdbxObjectDisclosureResult
fun revealObjectWithDeviceContextAndLimits(objectId: String, device: MdbxDeviceContext, limits: MdbxObjectDisclosureLimits): MdbxObjectDisclosureResult
```

```kotlin
data class MdbxObjectDisclosureResult(
    val `object`: MdbxObjectRecord?,   // 未授权时为 null
    val authorization: MdbxAuthorizationDecision,
)
```

**Android 应当始终使用 `WithDeviceContext` 变体。** 不带 device context 的
重载使用一个保守的 Standard 设备画像，会低估或高估真实设备能力。

关系与标签也有对应的 `revealObjectRelation*` / `revealObjectLabel*` 四变体。

### 8.2 `MdbxDeviceContext` 必须如实填写

```kotlin
data class MdbxDeviceContext(
    val assurance: MdbxDeviceAssurance,              // UNKNOWN / STANDARD / TRUSTED_HARDWARE
    val secureClipboardAvailable: Boolean,
    val screenCaptureProtectionAvailable: Boolean,
    val secureTempFilesAvailable: Boolean,
)
```

Android 侧建议映射：

| 字段 | 判定依据 |
| --- | --- |
| `assurance` | 通过 StrongBox / TEE 支持的 Keystore 判定；有硬件支持填 `TRUSTED_HARDWARE`，普通设备填 `STANDARD`，无法判定填 `UNKNOWN` |
| `secureClipboardAvailable` | API 33+ 可设置 `ClipDescription.EXTRA_IS_SENSITIVE` 时为 `true` |
| `screenCaptureProtectionAvailable` | 能设置 `WindowManager.LayoutParams.FLAG_SECURE` 时为 `true` |
| `secureTempFilesAvailable` | 能在应用私有目录创建临时文件且会可靠清理时为 `true` |

**不要为了让操作通过而虚报能力。** 引擎依赖这些字段做安全决策；虚报会让
Tiga 策略形同虚设，且不会有任何报错提示你。

### 8.3 授权判定

```kotlin
data class MdbxAuthorizationDecision(
    val outcome: MdbxAuthorizationOutcome,        // ALLOW / ALLOW_WITH_CONSTRAINTS / REQUIRE_FRESH_AUTHENTICATION / REQUIRE_ADDITIONAL_FACTOR / DENY
    val reasons: List<MdbxAuthorizationReason>,
    val constraints: List<MdbxAuthorizationConstraint>,
    val auditRequired: Boolean,
)
```

UI 处理规则：

| outcome | UI 行为 |
| --- | --- |
| `ALLOW` | 正常展示 |
| `ALLOW_WITH_CONSTRAINTS` | 展示，但必须执行 `constraints`（如剪贴板 TTL、禁止截屏） |
| `REQUIRE_FRESH_AUTHENTICATION` | 拉起生物识别 / 口令再验证，成功后重试 |
| `REQUIRE_ADDITIONAL_FACTOR` | 引导补充第二因子（如安全密钥） |
| `DENY` | 明确拒绝，用 `reasons` 解释原因，不提供绕过入口 |

`reasons` 共 11 种：`SESSION_MISSING`、`SESSION_EXPIRED`、
`AUTHENTICATION_STALE`、`INSUFFICIENT_AUTHENTICATION_FACTORS`、
`SECURITY_KEY_REQUIRED`、`DEVICE_ASSURANCE_INSUFFICIENT`、
`SECURE_CLIPBOARD_UNAVAILABLE`、`SCREEN_CAPTURE_PROTECTION_UNAVAILABLE`、
`OPERATION_DISABLED`、`POLICY_WEAKENING_NOT_AUTHORIZED`、
`POLICY_EXCEPTION_INVALID`。每一种都应有对应的可操作文案。

`constraints` 是 `MdbxAuthorizationConstraint { kind, seconds }`，
`kind` 共 5 种，必须逐条落实：

| kind | Android 实现 |
| --- | --- |
| `CLEAR_CLIPBOARD_AFTER_SECONDS` | 按 `seconds` 定时清空剪贴板 |
| `EXCLUDE_CLIPBOARD_HISTORY` | 标记敏感剪贴项，排除出剪贴板历史 |
| `PREVENT_SCREEN_CAPTURE` | 对当前窗口设置 `FLAG_SECURE` |
| `NO_PLAINTEXT_PERSISTENCE` | 明文只留在内存，禁止写盘、禁止进 savedInstanceState |
| `USE_SECURE_TEMPORARY_FILES` | 临时文件必须落在应用私有目录并在使用后删除 |

`auditRequired == true` 时，该操作必须被记录，客户端不得静默跳过。

### 8.4 预授权

对于非揭示类的敏感操作（复制、导出、打印、创建快照、后台访问等），先询问：

```kotlin
fun authorizeTigaOperation(
    scope: MdbxTigaScope,
    operation: MdbxTigaOperation,
    device: MdbxDeviceContext,
): MdbxAuthorizationDecision
```

`MdbxTigaScope { scopeType, scopeId }`，`scopeType` 取
`VAULT` / `PROJECT` / `ENTRY` / `ATTACHMENT`；除 `VAULT` 外必须提供 `scopeId`。

`MdbxTigaOperation` 共 19 种，与 UI 动作的对应关系：

| 操作 | 典型 UI 触发点 |
| --- | --- |
| `REVEAL_SECRET` | 点击"显示密码" |
| `COPY_SECRET` | 复制到剪贴板 |
| `EXPORT_DATA` | 导出 / 分享 |
| `PRINT_DATA` | 打印 |
| `DECRYPT_ATTACHMENT` | 打开附件 |
| `CREATE_SNAPSHOT` / `RESTORE_SNAPSHOT` | 快照管理 |
| `CHANGE_UNLOCK_METHODS` | 修改解锁方式 |
| `CHANGE_SECURITY_POLICY` | 修改安全档位 |
| `CHANGE_RECOVERY_METHODS` | 修改恢复方式 |
| `ROTATE_KEY_EPOCH` | 轮换密钥 |
| `DELETE_AUDIT_RECORDS` | 清理审计 |
| `MANAGE_DELETED_OBJECT_RETENTION` | 回收站保留策略 |
| `MANAGE_SNAPSHOT_RETENTION` | 快照保留策略 |
| `PURGE_DELETED_OBJECT` | 永久删除 |
| `BACKGROUND_ACCESS` | 应用退到后台后继续访问 |
| `SYNC_CIPHERTEXT` | 后台同步密文 |
| `CREATE_PLAINTEXT_CACHE` | 建立明文缓存 |
| `MIGRATE_PAYLOAD` | payload 迁移 |

### 8.5 用策略驱动 UI

```kotlin
fun resolveTigaPolicy(scope: MdbxTigaScope): MdbxResolvedTigaPolicy
```

`MdbxResolvedTigaPolicy` 的字段几乎可以 1:1 映射到 Android 行为：

| 字段 | Android 落地方式 |
| --- | --- |
| `idleTimeoutSecs` | 无操作自动锁定计时器 |
| `maxLifetimeSecs` | 会话最长存活，到期强制重新解锁 |
| `lockOnBackground` | `onStop` 时立即锁定 |
| `revealRequiresFreshAuth` | 揭示前拉起 BiometricPrompt |
| `freshAuthWindowSecs` | "新鲜认证"有效窗口 |
| `clipboardAllowed` / `clipboardTtlSecs` | 是否允许复制、多少秒后清空剪贴板 |
| `copyRequiresFreshAuth` | 复制前再认证 |
| `secureClipboardRequired` | 必须标记敏感剪贴板，否则禁用复制 |
| `screenCaptureProtectionRequired` | 强制 `FLAG_SECURE` |
| `exportAllowed` / `printAllowed` | 导出、打印入口可见性 |
| `persistentPlaintextCacheAllowed` | 是否允许把明文写入本地缓存（通常为否） |
| `attachmentTempFilesAllowed` | 是否允许把附件落临时文件 |
| `lockedCiphertextSyncAllowed` | 锁定状态下能否后台同步密文 |
| `minimumDeviceAssurance` | 低于此保障级别的设备直接降级功能 |
| `auditLevel` | 审计写入粒度 |

还有 `policyVersion`、`profile`、`compliance`、`exceptionId`、`warnings`、
`minimumAuthFactors`、`securityKeyRequired` 等字段用于设置页展示。

**不要在 Kotlin 里硬编码超时时间和剪贴板策略**，一律从 `resolveTigaPolicy`
读取，否则 vault 的安全档位对 Android 无效。

### 8.6 安全档位与会话

```kotlin
fun setTigaProfile(mode: MdbxTigaMode, weakeningReason: String?, exceptionExpiresAtUnixSecs: Long?, device: MdbxDeviceContext): MdbxResolvedTigaPolicy
fun activeSessionInfo(): MdbxSessionInfo?
fun listUnlockMethods(): List<MdbxUnlockMethod>
fun assessTigaUnlockPolicy(): MdbxTigaUnlockAssessment
fun listSecurityAuditEvents(limit: UInt): List<MdbxSecurityAuditEvent>
fun listSecurityAuditEventsV2(limit: UInt): List<MdbxSecurityAuditEventV2>
fun rotateKeyEpoch(device: MdbxDeviceContext): MdbxKeyEpochRotationResult
```

Monica 提供的选项为 `SKY` / `MULTI` / `POWER`（安全强度递增）。
**从高档位降到低档位时，`weakeningReason` 必须非空**，否则调用失败。UI 必须
让用户输入或选择一个明确理由，不要用占位字符串糊弄。

`MdbxSessionInfo { sessionId, unlockMethod, authenticatedAtUnixSecs, lastActivityAtUnixSecs }`
可用于在设置页展示当前会话状态。

解锁方式管理：`setupLocalSecurityKeyUnlock`（及
`setupLocalSecurityKeyUnlockWithDeviceContext`）、`setupPasswordSecurityKeyUnlock`、
`removeUnlockMethod`、`resetMasterPassword`（及 `resetMasterPasswordWithTigaMode`、
`resetMasterPasswordWithTigaModeAndDeviceContext`）。

---

## 9. 写入：单批原子提交与多批分组

### 9.1 批量写入接口

```kotlin
fun executeWriteOperation(
    operationId: String,
    operationKind: String,
    commands: List<MdbxWriteCommand>,
): MdbxWriteOperationResult
```

以下 7 个变体支持限额、分支或附件：`executeWriteOperationWithLimits`、
`executeWriteOperationOnBranch`、`executeWriteOperationOnBranchWithLimits`，
以及 4 个 `executeCompositeWriteOperation*`（额外接收
`attachmentCommands: List<MdbxAttachmentBatchCommand>`，用于"对象改动 + 附件改动"
必须原子的场景）。

### 9.2 命令类型

`MdbxWriteCommand` 是一个 sealed class，以下列出常用命令：

```text
CreateProject(projectId, title)
CreateProjectWithParent(projectId, title, parentProjectId)
RenameProject(projectId, title)
MoveProject(projectId, parentProjectId)
DeleteProject(projectId)
RestoreProject(projectId, parentProjectId)
CreateEntry(entryId, projectId, entryType, title, payloadJson)
UpdateEntry(entryId, projectId, entryType, title, payloadJson)
DeleteEntry(entryId, projectId)
RestoreEntry(entryId, projectId)
MoveEntry(entryId, projectId, targetProjectId)
CreateObjectRelation(relationId, sourceObjectId, targetObjectId, relationKind, payloadJson, payloadSchemaVersion)
UpdateObjectRelation(relationId, relationKind, payloadJson, payloadSchemaVersion)
DeleteObjectRelation(relationId)
CreateObjectLabel(labelId, collectionId, name, payloadJson, payloadSchemaVersion)
UpdateObjectLabel(labelId, name, payloadJson, payloadSchemaVersion)
DeleteObjectLabel(labelId)
AssignObjectLabel(assignmentId, objectId, labelId)
RemoveObjectLabelAssignment(assignmentId)
```

旧单条 entry 接口与通用写命令支持的类型范围不同。通用写命令还支持命名空间对象类型。核对 [FFI 测试](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/crates/mdbx-ffi/tests/ffi_smoke.rs)中的 `bounded_write_operation_accepts_namespaced_object_types`。

### 9.3 为什么必须批量

单条便捷方法（`createEntry`、`updateEntry`、`deleteEntry`、`moveEntry` 等）
每次调用产生 **一个独立提交**。如果用户"多选 50 项并移动到另一个集合"，
逐条调用会产生 50 个提交，导致：提交历史被噪声淹没、同步载荷膨胀、
中途失败留下部分完成状态。

正确做法是把 50 条 `MoveEntry` 放进一个 `executeWriteOperation`，
得到 **一个** 提交。

跨批时，上游 `execute_grouped_write_operation` 使用同一组 UUID 和逐批固定的序号。每批独立提交。应用绑定差异见[接入对照](./mdbx-android)。

### 9.4 幂等重试

```kotlin
data class MdbxWriteOperationResult(
    val commitId: String,
    val alreadyCommitted: Boolean,
    val projectIds: List<String>,
    val entryIds: List<String>,
    val relationIds: List<String>,
    val labelIds: List<String>,
    val labelAssignmentIds: List<String>,
)
```

`operationId` 是幂等键。如果一次写入因进程被杀、设备断电等原因结果未知，
**在原库、原分支使用完全相同的 `operationId`、`operationKind`、命令内容和顺序重试**：

- 若上次实际已提交，返回 `alreadyCommitted = true` 和原来的 `commitId`，
  不会产生重复数据；
- 若上次未提交，正常执行。

`operationId` 应由客户端生成（UUID）并 **在首次提交前记录**，否则幂等性无效。
`operationKind` 是一个描述性字符串（如 `"move-entries"`），用于审计与历史展示。

### 9.5 写入限额

```kotlin
fun defaultWriteOperationLimits(): MdbxWriteOperationLimits
```

```kotlin
data class MdbxWriteOperationLimits(
    val maxCommands: ULong,
    val maxPayloadBytesPerCommand: ULong,
    val maxPayloadBytes: ULong,
    val maxIntentBytes: ULong,
)
```

| 限额 | 默认值 | 硬上限 |
| --- | --- | --- |
| `maxCommands` | 256 | 4096 |
| `maxPayloadBytesPerCommand` | 1 MiB | 16 MiB |
| `maxPayloadBytes` | 8 MiB | 64 MiB |
| `maxIntentBytes` | 16 MiB | 128 MiB |

超过默认值时，先评估设备资源和原子性要求。可用 `executeWriteOperationWithLimits` 在硬上限内显式指定限额。只有允许部分成功时才拆批。要求整体原子且超过硬上限时，在首次写入前拒绝操作。

### 9.6 分支写入

`executeWriteOperationOnBranch*` 接收分支 ID。若产品没有分支概念，
只用非分支变体即可。

---

## 10. 附件

### 10.1 接口

```kotlin
fun createAttachmentWithContent(
    operationId: String,
    request: MdbxAttachmentCreateRequest,
    content: ByteArray,
    limits: MdbxAttachmentContentLimits,
): MdbxAttachmentWriteResult

fun replaceAttachmentContent(
    operationId: String,
    attachmentId: String,
    content: ByteArray,
    limits: MdbxAttachmentContentLimits,
): MdbxAttachmentWriteResult

fun renameAttachment(attachmentId: String, fileName: String, mediaType: String?): MdbxAttachmentRecord
fun deleteAttachment(attachmentId: String)
fun readAttachmentContent(attachmentId: String, maxPlaintextBytes: ULong): ByteArray
fun verifyAttachmentIntegrity(attachmentId: String): Boolean

fun executeAttachmentBatch(operationId: String, commands: List<MdbxAttachmentBatchCommand>): MdbxAttachmentBatchResult
fun executeAttachmentBatchWithLimits(operationId: String, commands: List<MdbxAttachmentBatchCommand>, limits: MdbxAttachmentBatchLimits): MdbxAttachmentBatchResult
```

`limits` 通过 `defaultAttachmentContentLimits()` 与
`defaultAttachmentBatchLimits()` 获取，不要手写数值。

```kotlin
data class MdbxAttachmentContentLimits(
    val chunkSize: ULong,
    val maxPlaintextBytes: ULong,
)

data class MdbxAttachmentWriteResult(
    val attachment: MdbxAttachmentRecord,
    val commitId: String,
    val alreadyCommitted: Boolean,   // 与写入操作一致的幂等重试语义
)
```

`MdbxAttachmentBatchCommand` 共 4 种：
`Create(attachmentId, projectId, entryId, fileName, mediaType, content)`、
`Replace(attachmentId, content)`、
`Rename(attachmentId, fileName, mediaType)`、
`Delete(attachmentId)`。

```kotlin
data class MdbxAttachmentCreateRequest(
    val attachmentId: String,
    val projectId: String,
    val entryId: String?,
    val fileName: String,
    val mediaType: String?,
)
```

### 10.2 内存限额（Android 上尤其重要）

| 常量 | 默认值 | 硬上限 |
| --- | --- | --- |
| 分块大小 | 256 KiB | 4 MiB |
| 单附件明文 | 8 MiB | 64 MiB |
| 批量命令数 | 64 | 512 |
| 批量明文总量 | 32 MiB | 256 MiB |

`readAttachmentContent` 会把 **整个明文一次性读进内存** 并返回
`ByteArray`。在低端 Android 设备上，一个 64 MiB 的附件足以触发 OOM。

因此：

- UI 上传入口应限制单文件大小，建议不超过默认的 8 MiB；
- 超限时引擎返回 `ResourceLimit` 错误，客户端必须给出明确提示，
  **不要通过调高 `maxPlaintextBytes` 来"解决"**；
- 打开附件前先用 `authorizeTigaOperation(..., DECRYPT_ATTACHMENT, ...)` 检查；
- 若 `attachmentTempFilesAllowed == false`，禁止把附件明文写到临时文件
  （包括交给系统 Intent 打开），只能在内存中渲染。

### 10.3 附件与对象的原子性

若一次用户操作同时改动对象和附件（例如"编辑条目并替换封面图"），
必须用 `executeCompositeWriteOperation*`，保证两者落在同一个提交里。

---

## 11. 冲突与快照

### 11.1 冲突

```kotlin
fun listUnresolvedConflictSummaries(objectType: String?, pageSize: UInt, cursor: String?): MdbxConflictSummaryPage
fun listUnresolvedConflicts(): List<MdbxConflictRecord>
fun resolveConflict(conflictId: String, choice: MdbxConflictChoice): MdbxConflictRecord
```

注意 `listUnresolvedConflicts()` **不接收分页参数**，会一次性返回全部未解决冲突。
冲突页请用 `listUnresolvedConflictSummaries` 的有界版本。

`MdbxConflictChoice` 为 `LOCAL_WINS` / `INCOMING_WINS`。

`MdbxConflictSummary` / `MdbxConflictRecord` 字段：`conflictId`、`objectType`、
`objectId`、`baseCommitId`、`localCommitId`、`incomingCommitId`、
`conflictingFields`、`resolution`、`createdAt`、`resolvedAt`。

`objectType` 取值：`Project`、`Entry`、`Attachment`、`ObjectRelation`、
`ObjectLabel`、`ObjectLabelAssignment`。

需要逐字段合并时，用对应的自定义解决接口：
`resolveEntryConflictCustomPayload`、`resolveProjectConflictCustom`、
`resolveAttachmentConflictCustom`、`resolveObjectRelationConflictCustom`、
`resolveObjectLabelConflictCustom`、`resolveObjectLabelAssignmentConflictCustom`。

UI 要求：`conflictingFields` 应逐字段展示给用户，不要只给"保留本地 / 保留远端"
两个按钮就了事。未解决的冲突会阻塞相关对象的墓碑清理。

### 11.2 快照

摘要与自动快照生命周期的入口如下：

```kotlin
fun listSnapshotSummaries(pageSize: UInt, cursor: String?): MdbxSnapshotSummaryPage
fun getSnapshotSummary(snapshotId: String): MdbxSnapshotSummary?
fun getSnapshotLifecycle(snapshotId: String): MdbxSnapshotLifecycleSummary?
fun createAutomaticSnapshot(retentionEligibleAt: String, device: MdbxDeviceContext): MdbxSnapshotSummary
fun planAutomaticSnapshotPrune(keepLatest: UInt): MdbxSnapshotPrunePlan
fun pruneAutomaticSnapshots(planToken: String, keepLatest: UInt, device: MdbxDeviceContext): MdbxSnapshotPruneResult
```

`MdbxSnapshotSummary { snapshotId, baseCommitId, snapshotHash, snapshotCiphertextBytes, createdAt, createdByDeviceId }`。

修剪是 **两阶段** 的：先 `planAutomaticSnapshotPrune` 拿到 `planToken` 并展示
将被删除的内容，用户确认后再 `pruneAutomaticSnapshots`。不要跳过 plan 阶段。

手动快照使用 `createManualSnapshot(displayName, device)`、`listManagedSnapshots(pageSize, cursor)`、`getSnapshotStructurePreview(snapshotId)` 和 `restoreSnapshot(snapshotId, device)`。预览后重新核对目标，确认后再恢复。重读列表、引用和附件。

### 11.3 完整性根

```kotlin
// 顶层函数，无需解锁
fun inspectVaultIntegrityRoot(path: String): MdbxIntegrityRootStatus

// vault 实例方法
fun integrityRootStatus(): MdbxIntegrityRootStatus
fun enableIntegrityRoot(): MdbxIntegrityRootStatus
fun verifyIntegrityRoot(): MdbxIntegrityRootVerification
fun rebuildIntegrityRoot(): MdbxIntegrityRootStatus
fun createIntegrityRootCheckpoint(): MdbxAuthenticatedStateRootCheckpoint
fun verifyIntegrityRootCheckpoint(checkpoint: MdbxAuthenticatedStateRootCheckpoint): MdbxIntegrityRootVerification
fun compareIntegrityRootCheckpoints(
    previous: MdbxAuthenticatedStateRootCheckpoint,
    candidate: MdbxAuthenticatedStateRootCheckpoint,
): MdbxIntegrityRootCheckpointRelation
```

注意 `inspectVaultIntegrityRoot` 不需要凭据，其返回的 `authenticated` 字段
**恒为 false**，不能用它证明 vault 未被篡改。真正的校验用
`verifyIntegrityRoot`。

### 11.4 健康检查与墓碑清理

```kotlin
fun healthCheck(): MdbxHealthCheckResult      // { healthy, issues }

fun findTombstoneByTarget(targetObjectId: String): MdbxTombstoneRecord?
fun evaluateTombstonePurgeEligibility(tombstoneId: String, now: String): MdbxTombstonePurgeEligibility
fun scheduleTombstonePurge(tombstoneId: String, purgeEligibleAt: String, device: MdbxDeviceContext): MdbxTombstonePurgeScheduleResult
fun purgeTombstone(tombstoneId: String, device: MdbxDeviceContext): MdbxPermanentPurgeReceipt

fun findPermanentPurgeReceiptByTombstone(tombstoneId: String): MdbxPermanentPurgeReceipt?
fun findPermanentPurgeReceiptByTarget(targetObjectType: String, targetObjectId: String): MdbxPermanentPurgeReceipt?
```

`evaluateTombstonePurgeEligibility` 返回的 `MdbxTombstonePurgeBlocker.code`
可能是：`retention-not-scheduled`、`retention-period-active`、
`invalid-retention-timestamp`、`missing-delete-commit`、
`delete-commit-missing`、`target-missing`、`target-not-deleted`、
`unresolved-conflict`、`device-has-not-acknowledged-delete`、
`dependent-objects-remain`、`unsupported-target-type`。

其中 `device-has-not-acknowledged-delete` 对 Android 尤其重要：它意味着
仍有已注册设备没有因果地确认这次删除。UI 应把它解释为
"等待其他设备同步"，而 **不是** 错误。

---

## 12. 同步、维护与历史

| 任务 | 入口与处理 |
| --- | --- |
| 文件式同步包 | `exportManualSyncBundle(destination)` → 对端 `applyManualSyncBundle(source)`。传输负责交付，接收端检查 apply 结果和未决冲突 |
| 增量同步 | `createIncrementalSyncBootstrap` 建立初始副本和 checkpoint。`exportIncrementalSyncSegment(destination, base, resume, pageSize)` 生成分段。接收端 `inspectIncrementalSyncSegment` 后，以本地保存的 `expectedBase` 和 `expectedResume` 调用 `applyIncrementalSyncSegment`。持久应用成功后保存返回的 `result` 和 `nextResume` |
| 外部内容 | `listExternalBlobReferences`、`hasExternalBlob`、`readExternalBlobChunk`、`writeExternalBlobChunk`。使用[分块与续传契约](./mdbx-decisions#adr-0046)管理租约、偏移、完整性与完成状态 |
| 诊断与维护 | `diagnosticsSummary`、`healthCheck`。修复先 `planHealthRepair()`，确认后 `applyHealthRepair(planToken, operationId, decisions)`。过期计划重新生成并展示 |
| 历史 | [上游历史接口](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/crates/mdbx-ffi/src/history_action_facade.rs)提供分组、详情、对象版本和恢复。按[应用绑定对照](./mdbx-android)确定可用功能 |

### 12.1 客户端与核心的职责

客户端负责文件提供方、对端选择、交互确认和断点保存。旧 `project_tags` 与通用对象 Label 的对象范围和 API 不同。缺少业务所需方法时先核对 command 枚举及目标绑定，再为缺失的操作扩展 facade。

### 12.2 绝对禁止的绕过方式

**不得** 因为某能力未暴露就绕过 FFI 直接操作 SQLite。以下表 **禁止**
任何客户端直接写入：

```text
commits
commit_parents
object_versions
tombstones
tombstone_acknowledgements
snapshots
key_epochs
conflicts
device_heads
branches
project_tags
tiga_policy_overrides
tiga_policy_exceptions
security_audit_events
```

直接写入这些表会破坏提交图、因果确认与审计链，且破坏是静默的——
在其他设备同步时才会暴露，届时已无法修复。

同样 **不得** 在客户端用 SQL 重新实现格式迁移或兼容转换。格式迁移由
storage core 独占拥有。

### 12.3 墓碑确认的具体禁令

引擎最近强化了墓碑确认的因果性。客户端 **不得**：

- 按时间戳挑选"最新"的确认记录；
- 从 device head 推导确认；
- 把到达顺序当作删除观察证明；
- 重写 `observed_commit_id`。

确认证明必须由引擎产生。

---

## 13. 分阶段接入

1. 加载目标 ABI，记录两份 manifest，确认旧库预检和备份行为。
2. 先接入摘要分页和授权详情，验证锁定、换库和退出后台。
3. 接入单批与组合写入，验证重复请求、并发修改、部分发布失败和进程恢复。
4. 接入历史、同步、快照与附件，逐项验证恢复后的内容。对照[应用测试入口](./mdbx-android)记录每个变体的结果。

## 14. 验收清单

实现方在提交前应逐项自检：

**构建**

- [ ] 各目标 ABI 的 `libmdbx_ffi.so` 均已产出并放入正确的 jniLibs 目录
- [ ] Kotlin 绑定由 `uniffi-bindgen` 生成，未手工修改
- [ ] CI 校验绑定与引擎版本一致

**生命周期**

- [ ] `deviceId` 在同一安装内跨进程稳定
- [ ] 同一库的会话、写入和关闭由会话层统一管理
- [ ] 所有 FFI 调用不在主线程
- [ ] vault 存放在应用私有目录

**迁移**

- [ ] 需要升级时先展示确认对话框，明确说明单向性
- [ ] 升级前调用 `createPortableBackup`
- [ ] `unknownCriticalExtensions == true` 时拒绝打开并提示升级 App
- [ ] 数据库副本使用备份 API，单独验证外部 Blob 可恢复

**读取**

- [ ] 列表页使用 summary，锁定时清空展示内容
- [ ] `pageSize` 在 1–200 之间（提交历史 1–100）
- [ ] 正确处理 `nextCursor == null` 的末页语义
- [ ] 未使用 `listObjects` / `listEntries` 等 MDBX1 兼容全量接口

**安全**

- [ ] `MdbxDeviceContext` 如实反映设备能力，无虚报
- [ ] 五种 `MdbxAuthorizationOutcome` 均有对应 UI 分支
- [ ] 绑定内的 `MdbxAuthorizationReason` 均有可操作文案
- [ ] 超时、剪贴板 TTL、截屏保护均来自 `resolveTigaPolicy`
- [ ] 降低安全档位时强制用户提供 `weakeningReason`
- [ ] `persistentPlaintextCacheAllowed == false` 时不落任何明文缓存

**写入**

- [ ] 单批一次提交，多批按组展示并逐批确认回执
- [ ] `operationId` 在发起前持久化，支持幂等重试
- [ ] 正确处理 `alreadyCommitted == true`
- [ ] 超过默认限额时自行分批，未擅自调高上限
- [ ] 按接口核对兼容类型和命名空间类型

**附件**

- [ ] 单附件大小有 UI 层限制
- [ ] `ResourceLimit` 错误有明确提示，未通过调高限额绕过
- [ ] `attachmentTempFilesAllowed == false` 时不落临时文件
- [ ] 对象与附件的原子改动使用 composite 接口

**冲突与清理**

- [ ] 冲突页逐字段展示 `conflictingFields`
- [ ] `device-has-not-acknowledged-delete` 展示为"等待同步"而非错误
- [ ] 快照修剪走两阶段 plan / prune

**边界**

- [ ] 未直接读写第 12.2 节列出的任何表
- [ ] 未在客户端实现格式迁移或兼容转换
- [ ] 未按时间戳或 device head 推导墓碑确认

---

## 15. 错误处理

`MdbxFfiError` 对应 Kotlin 的 `MdbxFfiException`，常见变体：

| 变体 | 含义与处理 |
| --- | --- |
| `Storage(message)` | 存储层错误，包含资源限额、完整性、IO 等，根据操作阶段给出提示，避免依赖消息文本作自动决策 |
| `Serialization(message)` | payload JSON 序列化失败，保留原始数据并检查输入与版本 |
| `SyncProtocol(message)` | 同步协议错误 |
| `InvalidEntryType(entryType)` | 条目类型非法，保留原始数据并检查输入与版本 |
| `InvalidObjectTypeId(objectTypeId)` | 对象类型 ID 非法 |
| `InvalidRelationKind(relationKind)` | 关系类型非法 |
| `InvalidCollectionTypeId(collectionTypeId)` | 集合类型 ID 非法 |
| `InvalidExtensionCapabilityId(capabilityId)` | 扩展能力 ID 非法 |
| `InvalidExtensionId(extensionId)` | 扩展 ID 非法 |
| `InvalidExtensionFeatureId(featureId)` | 扩展特性 ID 非法 |
| `InvalidConflictObjectType(objectType)` | 冲突对象类型非法 |
| `LockPoisoned` | 内部互斥锁中毒，说明此前有调用 panic；应重启 vault 句柄 |

遇到 `Invalid*` 时核对参数、来源数据和 Adapter 支持的类型。保留未知数据，避免用默认类型重写。`LockPoisoned` 时停止使用当前句柄，经会话层重新打开，先核对未确认操作的回执。

---

## 16. 时间与 ID 约定

- 所有时间字符串为 **ISO-8601 UTC**（如 `2026-07-26T10:30:00Z`）。
  以 `_unix_secs` 结尾的字段是 Unix 秒。
- 批量写入命令中由客户端提供的 ID 保持稳定，包括`projectId`、`entryId`、`objectId`、
  `attachmentId`、`relationId`、`labelId`、`assignmentId`、`operationId`。
  单条创建接口返回的 ID 以回执为准。**ID 一旦写入就不得变更**，重命名操作只改 `title`，不改 ID。
- `commitId`、`conflictId`、`snapshotId`、`epochId` 由引擎生成，
  客户端只读。

---

## 17. 扩展档案（可选）

```kotlin
fun registerExtensionProfile(profile: MdbxExtensionProfile): MdbxExtensionRegistration
fun replaceExtensionProfiles(profiles: List<MdbxExtensionProfile>)
fun getExtensionProfile(extensionId: String): MdbxExtensionProfile?
fun listExtensionProfiles(): List<MdbxExtensionProfile>
fun unregisterExtensionProfile(extensionId: String): MdbxExtensionProfile?
fun setExtensionCapabilities(capabilityIds: List<String>)
fun getCollectionProfile(collectionId: String): MdbxCollectionProfile?
fun setCollectionProfile(collectionId: String, collectionTypeId: String, payload: ByteArray, payloadSchemaVersion: UInt, allowedObjectTypeIds: List<String>, requiredCapabilityIds: List<String>): MdbxCollectionProfile
fun createPayloadMigrationPlan(
    collectionId: String,
    objectTypeId: String,
    sourceSchemaVersion: UInt,
    targetSchemaVersion: UInt,
    maxItems: UInt,
    branchId: String?,
): MdbxPayloadMigrationPlan
fun createPayloadMigrationPlanWithDeviceContext(collectionId: String, objectTypeId: String, sourceSchemaVersion: UInt, targetSchemaVersion: UInt, maxItems: UInt, branchId: String?, device: MdbxDeviceContext): MdbxPayloadMigrationPlan

fun executePayloadMigration(
    plan: MdbxPayloadMigrationPlan,
    outputs: List<MdbxPayloadMigrationOutput>,
): MdbxPayloadMigrationExecution
fun executePayloadMigrationWithDeviceContext(plan: MdbxPayloadMigrationPlan, outputs: List<MdbxPayloadMigrationOutput>, device: MdbxDeviceContext): MdbxPayloadMigrationExecution
```

**重要**：扩展档案是 **进程内状态**，vault 重新打开后为空。如果你的应用依赖
自定义对象类型，必须在 **每次打开 vault 之后** 重新注册档案。不要假设它们
被持久化。

`collectionProfile` 与之不同，它是持久化的。

payload 迁移是两阶段的：先 `createPayloadMigrationPlan` 得到计划，
再 `executePayloadMigration` 执行。带 `WithDeviceContext` 的变体允许传入真实设备上下文。迁移执行时核对
`MIGRATE_PAYLOAD` 的 Tiga 授权。

---

## 18. 升级验证

[上游 CI](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/.github/workflows/ci.yml) 检查源码与冻结的 MDBX2 ABI 基线。应用还要编译生成绑定，并在选定 ABI 上验证真实加载、下游扩展及业务调用。报告差异时附两端修订、方法签名、构建选项和合成数据复现步骤。
