---
title: "Monica Cloud"
permalink: /ecosystem/MonicaCloudReadme
article: false
---

# Monica Cloud

自托管版提供同步服务与 Web 保险库。官方托管和 Android 客户端接入仍在筹备。手机之间传输数据请查看下方同步指南。

[GitHub Releases · v0.1.0](https://github.com/Monica-Pass/Monica-Cloud/releases/tag/v0.1.0) · [备份还是同步？](/guide/sync-options)

## 项目定位

Monica Cloud 面向需要跨设备同步、远程备份与恢复的用户，采用“一套核心、两种形态”的路线：

- **自托管核心**：开源（`AGPL-3.0-only`），支持单机 SQLite 或多副本 PostgreSQL + S3 兼容对象存储，并提供 Docker Compose 与 Helm 部署示例
- **官方托管服务（筹备中）**：与自托管共享同一套零知识核心与客户端协议，不锁定用户数据，可随时在官方与自托管服务器之间切换
- 客户端本地派生密钥并加密，服务器仅保存密文与必要的运维元数据

## 当前状态

- [Monica Cloud 仓库](https://github.com/Monica-Pass/Monica-Cloud) 已发布 `v0.1.0`（Rust 后端 + Vue 3 WebUI），支持账户、PBKDF2/Argon2id 客户端密钥派生、TOTP 两步验证、增量同步、乐观并发冲突检测、加密附件、过期/密码保护的 Send、审计事件与管理控制台。
- WebUI 已支持本地解锁、闲置自动锁定、加密导出/导入（Monica Cloud、Bitwarden JSON/CSV、KeePass CSV），以及简体中文与英文界面。
- **当前边界**：暂未提供组织共享、WebAuthn/Passkey 登录、TOTP 恢复码或官方托管控制面与 SLA；客户端（Android、桌面端、浏览器插件）的多端接入正在推进中。
- 核心数据仍以本地存储优先，云端能力为可选增强，不强制依赖。

## 与生态的关系

- Monica：提供本地优先密码库与产品理念
- Monica Cloud：基于零知识协议 v1 的可选同步与备份通道（自托管 `v0.1.0` 已发布，官方托管筹备中）
