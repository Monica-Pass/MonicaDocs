---
title: "刷机、Root 与 Keystore 异常恢复"
date: 2027-01-02 09:00:00
permalink: /guide/recovery
categories:
  - 故障恢复
---

# 刷机、Root 与 Keystore 异常恢复

**Monica Android · 1.0.335**

> 先保留应用、密文、原配置、恢复材料和模块配置。不要清数据、卸载、替换 keybox 或重置种子。仍能登录时先做 [主密码、恢复保护与本地加密](/reference/android-storage-security) 和 [换机前的加密备份与恢复演练](/guide/backup)。

## 先检查原环境

1. 重启后先用系统锁屏凭据解锁，打开 Monica 点重新检测。MISSING_MASTER_KEY / PREFLIGHT 说明此刻找不到密钥，单凭这个代码无法判定密钥已丢失。
2. 最近调整过 OMK 等模块时，按记录恢复到建库时 Monica 所用的模块作用范围，再完全关闭并重开应用。分身与主用户需回到原安装所在的空间。

## 根据保护页决定下一步

- 有恢复按钮时输入原主密码，阅读并确认。成功后正常登录，读取旧记录，写一条测试记录，退出重开验证。若选择主密码恢复模式，每次冷启动先输入原主密码，指纹和 Bitwarden 自动同步会停用。立即更新独立备份。
- 材料缺失、撤销或损坏时，保留原文件，在另一安装试备份。格式不支持时用兼容版本。若原设备密钥和有效独立材料都永久丢失，仅靠主密码无法重建随机数据密钥。硬件绑定项目仍可能需要重新注册。

复制诊断时只提供版本、Android API、Code、Phase、Attempts 和恢复材料状态。删除账号、路径和密钥等敏感信息。

## 参考资料

[Android 密钥环境与数据恢复 · 中文 / English](/reference/keystore-environment)

[← Monica 用户 Wiki](/reference/catalogue)
