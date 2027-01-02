---
title: "备份还是同步？"
date: 2027-01-02 09:00:00
permalink: /guide/sync-options
categories:
  - 备份与同步
---

# 备份还是同步？

**Monica Android · 1.0.335**

## 按目标选入口

打开 **设置 → 数据库与备份**，按下面的用途选择。

- 防误删、回退、换机：用 [换机前的加密备份与恢复演练](/guide/backup)，保留多个时间点。手动文件夹备份永久保留，自动备份按设置轮换。
- NAS 定期留档：选 [WebDAV 加密备份与还原](/reference/webdav-backup-specification)。上传 ZIP 后另一端仍须主动恢复。远程 KDBX/MDBX 文件通过对应数据库管理页打开。
- 两端同时在线：同一局域网用 [附近设备配对与单双向同步](/guide/nearby)。跨网络用 [WebRTC 跨网络同步](/guide/webrtc)。**适用版本 1.0.336（本文写时 336 版本尚未发布）**。已有服务端账号用 [Bitwarden 与 Vaultwarden 个人库](/guide/bitwarden)。

## 先用测试记录验证方向

两端先各留备份。只开一种同步，在甲创建不含秘密的条目，确认乙能读取；需要双向再从乙修改并回查甲。同步也可能传播误改和删除。出现冲突先停止编辑，保留两份再比较。

[← Monica 用户 Wiki](/reference/catalogue)
