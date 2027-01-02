---
title: "Compare and selectively merge KDBX offline"
date: 2027-01-02 09:00:00
permalink: /en/guide/kdbx
categories:
  - Vault management
---

# Compare and selectively merge KDBX offline

**Monica Android · 1.0.335**

## Prepare copies of the same version

Download both files and attachments first. Both must use the same KDBX version, 3.1, 4.0 or 4.1. Convert copies to a common version in a trusted client if needed. This workflow excludes .kdb, hardware challenge-response, MDBX and Bitwarden.

1. **Settings → Database & Backup** → Local KeePass Database → select a vault → Manage database contents → More → Compare and merge. Choose the second vault. For picker files supply the required password and/or key file again.
2. Compare and filter for items requiring a decision. Identity uses UUIDs. Check fields, history, attachments and deletions before choosing each version. Passkey items are indivisible and cannot use Keep both.
3. Set a new password, generate and save to a new file. Wait for saved and verified, then reopen and inspect. Originals and cloud bindings stay separate. Compare again after locking, interruption or a source change.

## References

[KDBX comparison and merge details · 中文](/en/reference/kdbx-compare)

[← Monica User Wiki](/en/reference/catalogue)
