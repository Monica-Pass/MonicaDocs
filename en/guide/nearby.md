---
title: "Nearby sync and one-way transfers"
date: 2027-01-02 09:00:00
permalink: /en/guide/nearby
categories:
  - Backup and sync
---

# Nearby sync and one-way transfers

**Monica Android · 1.0.335**

## Sync can start as soon as you pair

1. Keep both apps unlocked in front on the same reachable Wi-Fi. In **Settings → Database & Backup** → Nearby sync → Sync database choose local or available MDBX on each end. This vault sends and receives. KeePass and Bitwarden sync separately.
2. Default is bidirectional. For migration set the old device to Send only and the new one to Receive only before pairing. Direction covers all peers on that device. Two senders or two receivers cannot sync. Update older clients before one-way use.
3. In Add device show the pairing QR on one and scan on the other. Check the peer. Auto-sync defaults to real time. A 1–1440 minute interval is shared with peers. Changing direction cancels the transfer and keeps pairing.

## Paired but missing data

Check the last successful sync time and a test entry. If pending or preparation failed, check vault selection, guest isolation, locks and missing files. Finish editing and sync now. Non-exportable keys may transfer only metadata and need registration again. Unpairing retains data.

## References

[What nearby sync transfers · 中文](/en/reference/lan-sync) · [Sync directions and conflicts · 中文](/en/reference/device-sync-direction)

[← Monica User Wiki](/en/reference/catalogue)
