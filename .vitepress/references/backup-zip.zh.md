<!-- Monica-Pass/Monica @ V1.0.335-26121712-02 · Monica for Android/docs/storage/PORTABLE-BACKUP-ENCRYPTION-V2.md -->

手动导出、导入和云端备份都可以使用 Android 加密 ZIP。V1 与 V2 区分的是 ZIP 文件外层的加密格式。ZIP 内部的条目结构、本地主密码和主数据密钥的包裹方式，以及 KDBX、MDBX、Bitwarden JSON 和无版本标识的配置密文各自独立。

## 选择备份格式

- 新安装、尚未选过格式的旧设置和新打开的手动导出页面默认使用 **V1**。需要 V2 时请主动选择。
- 云备份会记住选择。WebDAV 与普通版的 OneDrive 共用这项偏好和生成备份的流程。手动导出页单独选择格式。
- 读取时自动识别 V1 和 V2。遇到未知的 `MONICA_ENC_V*` 版本应停止读取，禁止按明文 ZIP 打开或换用其他版本的参数重试。
- 部分旧 Android、扩展或桌面客户端可能无法读取 V2。切换格式只影响新备份。请保留旧文件，在接收设备验证恢复后再清理。

## V1 固定格式

`ASCII("MONICA_ENC_V1") || salt[32] || nonce[12] || ciphertext || tag[16]`

使用 PBKDF2-HMAC-SHA256，迭代 100,000 次，生成 32 字节密钥。AES-256-GCM 使用 12 字节 nonce、16 字节认证标签和空附加认证数据（AAD）。文件头长 57 字节，整个文件至少 73 字节。旧的 `salt:iv:ciphertext` Base64 配置字符串仍使用 100,000 次迭代，不添加文件头。

## V2 文件头

整数采用无符号大端编码。文件头固定为 68 字节。当前 V2 只接受下表中的参数。

| 偏移 | 字节数 | 内容 |
| --- | --- | --- |
| 0 | 13 | ASCII `MONICA_ENC_V2` |
| 13 | 1 | 密钥派生算法 `01`，PBKDF2-HMAC-SHA256 |
| 14 | 1 | 加密算法 `01`，AES-256-GCM |
| 15 | 1 | 标志 `00` |
| 16 | 4 | 迭代次数 `00 09 27 C0`（600,000） |
| 20 | 2 | 盐长度 `00 20`（32） |
| 22 | 2 | nonce 长度 `00 0C`（12） |
| 24 | 32 | 随机盐 |
| 56 | 12 | 随机 nonce |
| 68 | 可变 | 密文及末尾 16 字节 GCM 认证标签 |

使用 `key = PBKDF2-HMAC-SHA256(passwordUtf8, salt, 600000, 32)` 派生密钥。AES-256-GCM 将完整的 68 字节文件头（含盐和 nonce）作为 AAD。允许空明文，文件最小为 84 字节。每次加密都要为盐和 nonce 分别生成新的密码学安全随机数。

密码必须是合法的 Unicode 标量序列，按 UTF-8 编码。保留首尾空格、大小写和组合字符，不做规范化或添加 NUL。编码前拒绝未配对的 UTF-16 代理项。测试数据分别覆盖预组合的 `é` 和 `e` 加 U+0301。

## 读取顺序与异常处理

1. 读取文件标识，确认版本和最小长度。
2. 对 V2，先逐项核对算法、标志、迭代次数和长度，再执行密钥派生或分配内存。拒绝偏离上表的参数，包括零值或过大的迭代次数。
3. 用派生密钥和固定长度的 nonce 初始化 AES-GCM。对 V2，使用完整文件头作为 AAD。
4. 验证全部密文和标签后才能交付明文或写入恢复目标。文件损坏、截断、密码错误、版本未知或参数异常时，保留原文件和目标数据。认证成功后使用独立的临时输出并处理读写失败。调用方需要自行安排目标文件的安全替换。

Android 目前对整个文件执行加解密。文件头对参数设限，调用方还需限制文件大小并制定 ZIP 解压规则。

## 兼容性测试数据

[下载 10 组公开测试向量](/reference/portable-backup-encryption-vectors.json)。原项目用 Python 的 `hashlib.pbkdf2_hmac` 和 `cryptography` AESGCM 生成合成数据，再用 OpenJDK 17 的 `PBEKeySpec` 和 AES-GCM 复核密钥与完整密文。Android 加密提供方和完整备份流程需要另外验证。

每组包含密码、密码的 UTF-8 十六进制表示、盐、nonce、迭代次数、派生密钥、明文、文件头和完整封装。覆盖 ASCII、中文、表情符号、组合字符、空白、空明文与二进制明文。固定盐和 nonce 仅供测试。

## 跨客户端兼容性

这份规范记录的扩展版本在手动 ZIP 与 WebDAV 中使用 Android V1。扩展本地 Argon2id 保险库、`MONICA_EXTENSION_BACKUP` JSON 和普通 `{version, items}` JSON 各有独立格式。

Avalonia 客户端另有 PBKDF2 迭代 300,000 次的 JSON 备份。兼容 Android ZIP 需要实现 V1/V2 外层解密和内部记录映射，并保留旧备份读取能力。原生 MDBX 文件应由对应的数据库入口打开。

跨端适配进度见 [扩展 #32](https://github.com/Monica-Pass/Monica-for-Extension/issues/32) 和 [Avalonia #88](https://github.com/Monica-Pass/Monica-by-Avalonia/issues/88)。接收端确认支持之前，跨端备份优先使用 V1。
