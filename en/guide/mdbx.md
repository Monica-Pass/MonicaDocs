---
title: "MDBX diagnostics, snapshots and conflicts"
permalink: /en/guide/mdbx
article: false
---

# MDBX diagnostics, snapshots and conflicts

**Monica Android · 1.0.335**

## Identify the vault

Open **Settings → Databases and backup → MDBX database management**. Select the vault and check its name, source and last sync, particularly when a local copy and a WebDAV copy share a name. Refresh diagnostics and note pending changes, conflicts, commits, snapshots, attachment count and size.

## Read the status

**Security check pending.** Unlock Monica, keep the vault open and run the check again. Allow the first integrity index to finish before refreshing.

**Pending uploads.** Check the remote account and path. When online, use the sync or upload action available for this vault. Refresh and check the edited entry on the other device.

**Attachment chunk errors, broken history references or an unreadable vault.** Pause writes and sync on both devices. Preserve the original, encrypted attachment directory and backups. Restore a known backup separately and open its attachments. Report the app version and counts with account and entry details redacted.

## Before making changes

Test a separate encrypted backup first. A snapshot lives in the vault, so losing the file also loses its snapshots. Create a snapshot under Snapshots. The changes-only option skips identical states. Choose a full snapshot to save another copy of the same state. Previewing structure is read-only. Check the time before selecting Restore from the snapshot menu.

[Encrypted backup and a migration rehearsal](/en/guide/backup)

## If two devices edited the same entry

Check the fields, local and incoming revisions and common base in the conflict list. Review commit history before choosing local or incoming. Leave the conflict open if you need parts of both. Reopen the vault, verify the entry and attachments and check remaining conflicts before syncing the other device.

[Choose an edition and vault](/en/guide/databases) · [User Wiki](/en/reference/catalogue)
