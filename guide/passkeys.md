---
title: "通行密钥、PRF 与硬件密钥"
date: 2027-01-02 09:00:00
permalink: /guide/passkeys
categories:
  - 安全与隐私
---

# 通行密钥、PRF 与硬件密钥

**Monica Android · 1.0.335**

## 先保留第二种登录方式

1. 在 Android 14+ 启用 Monica 的 Credential Manager 提供方。到网站安全设置添加通行密钥，核对域名，选择 Monica 和目标库。在另一会话试登录后再移除旧方式。
2. PRF 可让网站用凭据派生保护数据所需的值。**设置 → 自动填充与通行密钥** → 为新通行密钥启用 PRF 默认关闭。先开启再注册，网站须请求 PRF，目标选支持的本地、KeePass 或 MDBX。改开关不会给已有凭据补上或删除 PRF。
3. 物理密钥默认关闭。需要时启用，注册时选已连接的 USB 或 NFC 密钥，按要求触碰或输入 PIN。私钥留在硬件内。遇到浏览器信任提示先核实应用与签名，避免为消除提示随意授权。

## 为什么看得到却不能登录

- 加密备份可保留可导出的软件密钥和 PRF 材料。设备绑定或硬件私钥无法靠复制记录迁移。保留旧设备，在网站另注册新密钥，并单独验证依赖 PRF 的数据能否打开。
- Bitwarden 目标不接收 PRF 凭据。普通版通过 Android 凭据交换向其他管理器发送时也会跳过整条 PRF 凭据。CXF 文件支持不等于接收方能保留扩展。凭据交换依赖兼容服务和对方应用。

## 参考资料

[Android 凭据交换与 CXF](/reference/credential-exchange)

[← Monica 用户 Wiki](/reference/catalogue)
