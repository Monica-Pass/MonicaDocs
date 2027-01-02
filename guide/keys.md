---
title: "生成器、SSH、GPG 与 API Token"
date: 2027-01-02 09:00:00
permalink: /guide/keys
categories:
  - 日常使用
---

# 生成器、SSH、GPG 与 API Token

**Monica Android · 1.0.335**

## 从生成结果创建条目

1. 打开密码生成器，选择随机字符、单词、短语或 PIN。按目标网站设置长度和字符规则，点结果卡片，选择复制或用作用户名、密码新建条目。确认目标库并保存，锁定后重新检查。
2. SSH 结果菜单可分别复制 OpenSSH 公钥、指纹或私钥。服务器只需公钥。GPG 菜单可导出或创建条目。先核对指纹，私钥和口令分别保管，验证恢复后再移除原件。

## 保存已有的 API Token

在密码页点 + → 类型 → API 令牌，选可写的原生 MDBX 和分类。填服务商、API 地址和令牌，保存后用 API 令牌快捷筛选并按标题查找。换库前再次确认位置。删除本地副本后仍需在服务商处撤销令牌。

## 参考资料

[MDBX 原生 API 令牌](/reference/native-api-tokens) · [SSH 与 GPG 的 Android / CLI 兼容性](/reference/ssh-gpg)

[← Monica 用户 Wiki](/reference/catalogue)
