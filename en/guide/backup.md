---
title: "Encrypted backup and a migration rehearsal"
date: 2027-01-02 09:00:00
permalink: /en/guide/backup
categories:
  - Backup and sync
---

# Encrypted backup and a migration rehearsal

**Monica Android · 1.0.335**

## Prepare two copies on the old phone

1. Pause edits. Open **Settings → Database & Backup** → Folder backup, grant a dedicated folder and set a separately stored backup password. Back up now, check the time and complete file. Alternatively use Export Data → Full backup (ZIP) with encryption.
2. Review failures and skips, especially passkeys, photos and attachments. Keep a second copy off the phone. Confirm cloud uploads from another device even after a successful local readback. Preserve external vault files, key files and account recovery codes separately.

## Rehearse a merge on the new phone

1. Set up Monica with sync paused. Folder history belongs to the original installation. Copy the ZIP to the new phone and select Monica ZIP in Import Data. Check the file and restore options. For WebDAV, select the backup in the remote list and tap Restore. Enter the password used when creating the backup.
2. Folder and WebDAV default to Merge Into Monica Local Library. Existing entries stay. Only local duplicates are checked. Cross-source checking may skip an item found in KeePass or Bitwarden. Keep defaults for the rehearsal and decide separately about replacing settings.
3. **Replace Monica Local Library** overwrites local data only. Back up the destination first. Use partial archives only for merging. Stop on omissions, old ZIP parsing errors or wrong passwords. Keep both devices and try a verified complete backup.

## When is it safe to retire the old phone?

Read the report and counts. Restart and open passwords, folders and attachments. Test OTP and real sign-in. Prepare an alternate login for [Passkeys, PRF and hardware keys](/en/guide/passkeys). Create and verify a new backup before retiring the original.

> **Version 1.0.336 (336 had not been released at the time of writing).** In the standard edition, if only some passkeys fail to export during a manual Google Drive or OneDrive backup, review the failures and retry or confirm a separate encrypted partial backup. Keep the last full backup. Partial backups support merging only.

## References

[Encrypted ZIP backups V1 and V2](/en/reference/backup-zip)

[← Monica User Wiki](/en/reference/catalogue)
