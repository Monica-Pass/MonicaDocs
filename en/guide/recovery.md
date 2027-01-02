---
title: "ROM changes, root and Keystore errors"
date: 2027-01-02 09:00:00
permalink: /en/guide/recovery
categories:
  - Recovery
---

# ROM changes, root and Keystore errors

**Monica Android · 1.0.335**

> Keep the installation, ciphertext, configuration, recovery files and module settings. Avoid clearing data, uninstalling, replacing the keybox or resetting seeds. If you can sign in, first follow [Master password, recovery protection and local encryption](/en/reference/android-storage-security) and [Encrypted backup and a migration rehearsal](/en/guide/backup).

## Check the original environment

1. After reboot unlock with the device credential, open Monica and retry the check. MISSING_MASTER_KEY / PREFLIGHT means the key is currently unavailable. It does not establish permanent loss.
2. If a module such as OMK changed, restore the recorded scope used when the vault was created. Fully close and reopen Monica in the original Android profile, including the correct clone if applicable.

## Follow the protection screen

- If recovery is offered, enter the original password and confirm after reading the prompt. Sign in, read an old item, save a test item and reopen it. Master-password recovery mode requires the password on cold start and disables fingerprint and Bitwarden auto-sync. Make a new independent backup.
- For missing, revoked or damaged material keep the files and test a backup elsewhere. Use a compatible version for unfamiliar formats. If both the device key and valid recovery material are permanently gone, the password alone cannot recreate a random data key. Hardware-bound items may require re-registration.

Share only the version, Android API, Code, Phase, Attempts and recovery status. Remove accounts, paths and secrets.

## References

[Android key environments and recovery · 中文 / English](/en/reference/keystore-environment)

[← Monica User Wiki](/en/reference/catalogue)
