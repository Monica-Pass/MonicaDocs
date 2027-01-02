---
title: "WebRTC 跨网络同步"
date: 2027-01-02 09:00:00
permalink: /guide/webrtc
categories:
  - 备份与同步
---

# WebRTC 跨网络同步

> **适用版本 1.0.336**<span class="version-note">（本文写时 336 版本尚未发布）</span>

## 两台手机先选库和方向

两台手机都需要支持 WebRTC 的普通版或 F-Droid 版。打开 **设置 → 数据库与备份** → 同步 → WebRTC 同步 → 设置。默认关闭，两端选择相同的连接方式，填好参数后点「保存并启用」。看到「已启用，待配对」后，打开「添加设备」。使用移动数据时关闭「仅 Wi-Fi 同步」。保持双方联网、前台、解锁。

> [附近设备配对与单双向同步](/guide/nearby) 的选库、方向、自动同步与频率共用，配对分别保存。确认后会立即尝试同步。首次务必通过当面或可信通话逐位核对六位数字，完全一致才在两端确认，否则取消。

## 三种连接方式选一种

- **连接码**：甲显示邀请，乙扫码并出示返回码，甲再扫乙。也可复制完整码，约 3 分钟有效，勿公开。断线后选择已配对设备，立即同步并重新交换两次码。
- **WebDAV**：两端复用同一全量备份连接，或事先创建共同可读写的 HTTPS 目录，填最终目录地址、用户名和应用密码。测试 PUT/GET 权限，扫一次邀请。只交换短期加密连接信息，库内容不写成备份。
- **自建 WebSocket**：按[部署指南](/reference/webrtc-deployment#docker)配置域名、TLS 和 RTC_TOKEN，启动 signal 与 Caddy。两端填 wss://rtc.example.org/rtc（换成自己的域名）和相同令牌值，不加 Bearer，再扫描邀请。

## 配对成功仍连不上

没有预设服务器。直连时可留空。跨 NAT 先试 stun:turn.example.org:3478，仍受限再填 turn:turn.example.org:3478?transport=udp 和独立 TURN 凭据。把示例域名换成自己的，可用「仅通过 TURN 中继」排查。信令服务无法代收离线数据。最后检查两端成功时间与测试条目。

## 参考资料

- [WebRTC 同步与服务器部署](/reference/webrtc-deployment)
- [Docker Compose · WebSocket](/reference/webrtc-deployment#docker)
- [STUN · TURN](/reference/webrtc-deployment#turn)
- [WebRTC 设备同步接入：KMP 与浏览器扩展](/reference/webrtc-integration)

[← Monica 用户 Wiki](/reference/catalogue)
