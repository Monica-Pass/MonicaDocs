---
# https://vitepress.dev/reference/default-theme-home-page
layout: home
description: Monica 是一款开源的 Android 密码管理器。你可以在设备上保存密码、生成双重验证代码和管理私密笔记，无需注册账号。普通版还可在你授权后连接 Google Drive，备份和恢复数据，或同步你指定的数据库文件。
privacyLabel: 隐私权政策
termsLabel: 服务条款
contactLabel: 联系开发者

landingFeatures:
  - title: 密码管理
    details: "本地敏感字段使用 AES-256-GCM。Room 数据库采用字段加密，标题、网址、用户名等元数据不保证全部加密；这不是整库加密。"
    icon: <i class="ri-key-2-fill"></i>
  - title: 2FA 验证器
    details: 内置 TOTP 验证器，支持扫描二维码添加。支持在验证码过期前自动倒计时并一键复制。
    icon: <i class="ri-timer-2-fill"></i>
  - title: 卡券与便签
    details: 安全存储银行卡、证件照和私密便签。所有敏感信息均由您完全掌控。
    icon: <i class="ri-bank-card-fill"></i>
  - title: Material Design 3
    details: 严格遵循 Google Material Design 3 设计规范。支持动态色彩方案和深色模式，界面纯净无广告。
    icon: <i class="ri-palette-fill"></i>
  - title: Android Keystore
    details: "Android Keystore 保护相应本地密钥材料，硬件支持取决于设备。解锁后的进程需要处理明文；不能承诺 Root、系统注入或受控设备仍然安全。"
    icon: <i class="ri-shield-keyhole-fill"></i>
  - title: 自主同步与备份
    details: 可按需使用 Bitwarden 或 WebDAV。Android 普通版还可在你授权后通过 Google Drive 备份、恢复数据和同步数据库文件。
    icon: <i class="ri-cloud-off-fill"></i>
---
