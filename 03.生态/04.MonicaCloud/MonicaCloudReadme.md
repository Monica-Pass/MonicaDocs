---
title: Monica Cloud 介绍
date: 2026-08-14 00:00:00
permalink: /ecosystem/MonicaCloudReadme
---

# Monica Cloud

> Monica Cloud 旨在为本地优先的客户端提供可选的跨设备同步、备份与恢复。<br>
> Cloud · Sync · Backup · Recovery

::: navCard
```yaml
- name: Monica Cloud
  desc: 零知识同步服务与 Web 保险库（自托管 v0.1.0 已发布，官方托管筹备中）
  link: https://github.com/Monica-Pass/Monica-Cloud
  img: https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png
  badge: v0.1.0
  badgeType: tip
```
:::

::: note 摘要
Monica Cloud 是面向 Monica 生态的零知识同步服务与 Web 保险库：自托管核心已发布 `v0.1.0`，官方托管服务与多端接入正按同一套核心协议同步推进。
:::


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
