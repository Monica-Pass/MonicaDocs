---
title: "选择版本与数据库"
date: 2027-01-02 09:00:00
permalink: /guide/databases
categories:
  - 数据库管理
---

# 选择版本与数据库

**Monica Android · 1.0.335**

## 从数据所在位置开始

- **本地库**适合一台设备直接使用。主密码解锁 Monica，换机前另做 [换机前的加密备份与恢复演练](/guide/backup)。
- **MDBX** 适合独立管理 Monica 库。到 **设置 → 数据库与备份** → MDBX 数据库管理，新建或打开 .mdbx。先用独立密码在目标设备试开副本，保留原文件和附件目录。
- **KeePass** 用户到同页「本地 KeePass 数据库」打开 .kdbx，按原库要求提供密码或密钥文件。编辑会写回所选库，试用请用副本。两个版本可用 [离线比较与选择性合并 KDBX](/guide/kdbx)。
- 已有服务器账号可用 [Bitwarden 与 Vaultwarden 个人库](/guide/bitwarden)。两版均可使用文件夹和 WebDAV 备份。普通版另有 Google Drive、OneDrive 入口。F-Droid 版不提供这两项内置连接。

## 新建本地 MDBX 时如何选

新建页默认选 **Multi**。以下是 Argon2id 内存参数，实际解锁还需要额外内存。先在最弱的设备试锁定、重开和读取附件。

- **Sky · 8 MB** — 资源有限，解锁较快，内存成本最低。
- **Multi · 64 MB** — 日常使用的推荐起点。
- **Power · 256 MB** — 内存需求高，解锁较慢。

Android 暂不支持 Glitter。遇到此提示请保留原库，使用兼容客户端打开。Android 不会自动降档或转换。

## 参考资料

[MDBX 跨端存储与兼容契约](/reference/mdbx-contract)

[MDBX 诊断、快照与冲突处理](/guide/mdbx)

[← Monica 用户 Wiki](/reference/catalogue)
