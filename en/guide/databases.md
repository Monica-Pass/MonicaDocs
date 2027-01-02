---
title: "Choose an edition and vault"
date: 2027-01-02 09:00:00
permalink: /en/guide/databases
categories:
  - Vault management
---

# Choose an edition and vault

**Monica Android · 1.0.335**

## Start where your data lives

- **Local** is simplest on one device. Unlock Monica with its master password. Before moving, follow [Encrypted backup and a migration rehearsal](/en/guide/backup).
- **MDBX** separates Monica vaults. Under **Settings → Database & Backup** → MDBX database manager create or open a .mdbx. Test a copy with its own password on the destination. Keep the original and its attachment directory.
- For **KeePass**, open .kdbx under Local KeePass Database with its original password and/or key file. Edits write to the selected vault. Test on copies and compare two revisions with [Compare and selectively merge KDBX offline](/en/guide/kdbx).
- For an existing server account see [Bitwarden and Vaultwarden personal vaults](/en/guide/bitwarden). Both editions offer Folder and WebDAV backups. Built-in Google Drive and OneDrive connections are exclusive to the standard edition.

## Choosing a local MDBX profile

**Multi** is preselected. These are Argon2id memory costs. Unlocking needs additional memory. Test locking, reopening and attachments on the least capable device.

- **Sky · 8 MB** — faster unlock on constrained devices, lowest memory cost.
- **Multi · 64 MB** — recommended for everyday use.
- **Power · 256 MB** — more memory and slower unlock.

Android cannot open Glitter. Keep the original and open it with a compatible client. Android will not downgrade or convert it automatically.

## References

[MDBX cross-client storage contract · 中文](/en/reference/mdbx-contract)

[MDBX diagnostics, snapshots and conflicts](/en/guide/mdbx)

[← Monica User Wiki](/en/reference/catalogue)
