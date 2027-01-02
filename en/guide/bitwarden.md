---
title: "Bitwarden and Vaultwarden personal vaults"
date: 2027-01-02 09:00:00
permalink: /en/guide/bitwarden
categories:
  - Vault management
---

# Bitwarden and Vaultwarden personal vaults

**Monica Android · 1.0.335**

## Connect to the right server

1. Open **Settings → Database & Backup** → Bitwarden sync. Activate Plus if the entry is marked Plus. Choose the original US or EU region. For Vaultwarden choose self-hosted and enter the HTTPS base URL. Override API and Identity endpoints only as directed by the administrator.
2. Use the server login, its vault password and two-step verification. For new-account errors check the additional build in [First install and first login](/en/guide/quickstart). In Accounts and sync check status, sync manually and verify a test login from a second client.

## Conflicts and sign-in requests

Compare both versions in Sync queue or Sync issues. Defer uncertain choices. Check completed, conflicting and failed counts. Before approving your own request compare account, device, IP and fingerprint phrase. Approval uses the Monica master password. Reject unfamiliar requests.

This guide covers personal vaults. Self-hosted support depends on the server version. Check organizations, collections, SSO and enterprise device trust with the server and official client. For PRF see [Passkeys, PRF and hardware keys](/en/guide/passkeys).

> **Version 1.0.336 (336 had not been released at the time of writing).** When Monica detects a stable Vaultwarden release of 1.38.0 or later, new accounts use Bitwarden V2 registration. Existing accounts need no conversion.

[← Monica User Wiki](/en/reference/catalogue)
