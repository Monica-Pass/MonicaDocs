---
title: "Passkeys, PRF and hardware keys"
date: 2027-01-02 09:00:00
permalink: /en/guide/passkeys
categories:
  - Security and privacy
---

# Passkeys, PRF and hardware keys

**Monica Android · 1.0.335**

## Keep an alternate sign-in

1. On Android 14+ enable Monica as a Credential Manager provider. Add a passkey from the site’s security settings, verify the domain, choose Monica and the vault. Test in another session before removing the old method.
2. PRF lets a site derive a value used to protect data. In **Settings → Autofill & passkeys** enable PRF for new passkeys before registration (default off). The site must request PRF and the target must support it, such as local, KeePass or MDBX. Changing the switch does not alter existing keys.
3. Hardware keys default to off. Enable when needed, select USB or NFC during registration and touch or enter a PIN when prompted. Private keys stay on the hardware. Verify the browser and signature before trusting it.

## Why a visible record can fail

- Encrypted backups can retain exportable software keys and PRF material. Copying a record cannot move a device-bound or hardware private key. Keep the old device, register a new key on the site and test PRF-protected data separately.
- Bitwarden cannot receive PRF passkeys. The standard Android edition skips the entire PRF credential when handing off to another manager. CXF support does not guarantee extension support at the destination. Transfer depends on compatible services and apps.

## References

[Android Credential Exchange and CXF · 中文](/en/reference/credential-exchange)

[← Monica User Wiki](/en/reference/catalogue)
