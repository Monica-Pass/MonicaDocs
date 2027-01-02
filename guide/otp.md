---
title: "添加与迁移 OTP 验证器"
date: 2027-01-02 09:00:00
permalink: /guide/otp
categories:
  - 日常使用
---

# 添加与迁移 OTP 验证器

**Monica Android · 1.0.335**

## 绑定新账号

1. 在网站启用两步验证，离线保存恢复码。打开 Monica 验证器，点 + 扫描网站提供的二维码或手工输入密钥，核对账号、类型和备注。
2. 用生成的验证码在网站完成绑定。TOTP 失败先校准系统时间，再核对算法、位数和周期。HOTP 依赖计数器，迁移后只用一端生成，避免反复推进。

## 换机后核对参数

用 [换机前的加密备份与恢复演练](/guide/backup) 保留完整参数和备注。Steam 使用 30 秒、5 字符。Yandex 和 mOTP 在 KeePass 中使用受保护的扩展 URI，其他客户端可能只显示字段。保留旧机直到新机通过网站验证。不要分享二维码、密钥或导出 URI。

## 参考资料

[OTP 存储与兼容性](/reference/otp-storage)

[← Monica 用户 Wiki](/reference/catalogue)
