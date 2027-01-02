---
title: "Bitwarden 与 Vaultwarden 个人库"
date: 2027-01-02 09:00:00
permalink: /guide/bitwarden
categories:
  - 数据库管理
---

# Bitwarden 与 Vaultwarden 个人库

**Monica Android · 1.0.335**

## 连接正确的服务器

1. **设置 → 数据库与备份** → Bitwarden 同步。入口标有 Plus 时需先启用 Plus。官方账号选注册时的美国或欧洲区域。Vaultwarden 选自托管，填写实例的 HTTPS 根地址。仅在管理员明确提供时覆盖 API 和 Identity 端点。
2. 输入服务器账号、该库主密码并完成二步验证。新账号登录报错时先核对 [首次安装与第一条密码](/guide/quickstart) 的追加包。打开「账号与同步」确认状态，执行手动同步。用测试登录条目从另一客户端核对上传和回读。

## 处理冲突和登录请求

同步队列或同步问题中逐项比较本机与服务器，无法确定时选稍后处理。确认完成、冲突和失败三项统计。批准本人登录请求前核对账号、设备、IP 和指纹短语，审批使用 Monica 主密码，陌生请求直接拒绝。

本页范围是个人库。自托管能力取决于服务版本。组织、集合、SSO、企业设备信任请先核对服务器与官方客户端。PRF 凭据迁移见 [通行密钥、PRF 与硬件密钥](/guide/passkeys)。

> **适用版本 1.0.336（本文写时 336 版本尚未发布）** 若 Monica 识别出服务器为 Vaultwarden 1.38.0 或更新的稳定版，新账号会使用 Bitwarden V2 注册。已有账号无需转换。

[← Monica 用户 Wiki](/reference/catalogue)
