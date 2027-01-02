---
title: "WebRTC across networks"
date: 2027-01-02 09:00:00
permalink: /en/guide/webrtc
categories:
  - Backup and sync
---

# WebRTC across networks

> **Version 1.0.336** <span class="version-note">(336 had not been released at the time of writing).</span>

## Set vaults and direction first

Both phones need a standard or F-Droid build with WebRTC. Open **Settings → Database & Backup** → Sync → WebRTC sync → Settings. WebRTC is off by default. Choose the same method on both phones, enter its settings and tap “Save and enable”. When “Enabled · Pair a device” appears, open Add device. Turn off Wi-Fi only for mobile data. Keep both apps online, unlocked and in the foreground.

> Vault, direction, automatic sync and interval are shared with Nearby sync. Pairings are separate. Sync starts after confirmation. Compare all six digits in person or over a trusted call and confirm on both phones only if identical. Cancel on mismatch.

## Choose one signaling method

- **Codes** — A displays the invitation, B scans and displays a reply, A scans the reply. Full codes can be pasted privately and expire in about three minutes. On disconnect select the peer, sync now and repeat both exchanges.
- **WebDAV** — reuse the same backup connection or create a shared writable HTTPS folder. Enter the final URL, username and app password. Check PUT/GET and scan the invitation once. Only short-lived encrypted signaling is stored here, not a vault backup.
- **Self-hosted WebSocket** — follow [the deployment guide](/en/reference/webrtc-deployment#docker) for DNS, TLS and RTC_TOKEN. Start signal and Caddy. Enter wss://rtc.example.org/rtc with your domain and the same token value without Bearer on both devices, then scan the invitation.

## Paired but offline

No servers are preset. Leave fields blank for direct connections. Across NAT try stun:turn.example.org:3478, then turn:turn.example.org:3478?transport=udp with separate TURN credentials. Substitute your host. Test relay-only mode. Signaling cannot queue offline vault data. Check both timestamps and a sample entry.

## References

- [WebRTC setup and server deployment · 中文](/en/reference/webrtc-deployment)
- [Docker Compose · WebSocket](/en/reference/webrtc-deployment#docker)
- [STUN · TURN](/en/reference/webrtc-deployment#turn)
- [WebRTC integration for KMP and browser extensions · 中文](/en/reference/webrtc-integration)

[← Monica User Wiki](/en/reference/catalogue)
