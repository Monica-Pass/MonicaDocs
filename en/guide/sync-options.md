---
title: "Backup or sync?"
date: 2027-01-02 09:00:00
permalink: /en/guide/sync-options
categories:
  - Backup and sync
---

# Backup or sync?

**Monica Android · 1.0.335**

## Choose by goal

Open **Settings → Database & Backup** and choose a workflow.

- For rollback, deletion or a new phone use [Encrypted backup and a migration rehearsal](/en/guide/backup). Keep multiple dates. Manual folder copies are retained, automatic ones rotate according to settings.
- For NAS snapshots use [WebDAV encrypted backups and restore](/en/reference/webdav-backup-specification). Restore the uploaded ZIP explicitly. Open remote KDBX/MDBX files through their own vault manager.
- When both devices are online use [Nearby sync and one-way transfers](/en/guide/nearby) on the same LAN or [WebRTC across networks](/en/guide/webrtc) across networks. **Version 1.0.336 (336 had not been released at the time of writing).** For a hosted account see [Bitwarden and Vaultwarden personal vaults](/en/guide/bitwarden).

## Verify direction with a test entry

Back up each end. Enable one sync route and create a harmless entry on A. Verify it on B. For two-way sync edit it on B and check A. Sync can propagate mistakes and deletions. Stop editing and compare both copies on conflict.

[← Monica User Wiki](/en/reference/catalogue)
