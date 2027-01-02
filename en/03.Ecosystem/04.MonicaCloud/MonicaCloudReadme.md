---
title: "Monica Cloud"
permalink: /en/ecosystem/MonicaCloudReadme
article: false
---

# Monica Cloud

The self-hosted release provides a sync service and web vault. Hosted service and Android integration are still in progress. For phone transfers, see the sync guide.

[GitHub Releases · v0.1.0](https://github.com/Monica-Pass/Monica-Cloud/releases/tag/v0.1.0) · [Backup or sync?](/en/guide/sync-options)

## Project positioning

Monica Cloud targets users who need cross-device sync, remote backup, and recovery, following a "one core, two editions" model:

- **Self-hosted core**: open source (`AGPL-3.0-only`), supporting single-node SQLite or multi-replica PostgreSQL + S3-compatible object storage, with Docker Compose and Helm deployment examples
- **Managed hosting (in preparation)**: shares the exact same zero-knowledge core and client protocol with self-hosting, with no lock-in between official and self-hosted servers
- Clients derive keys and encrypt locally; the server only stores ciphertext and necessary operational metadata

## Current status

- The [Monica Cloud repository](https://github.com/Monica-Pass/Monica-Cloud) has released `v0.1.0` (Rust server + Vue 3 WebUI), supporting accounts, PBKDF2/Argon2id client key derivation, TOTP two-factor authentication, incremental sync, optimistic conflict detection, encrypted attachments, expiring/password-protected Sends, audit events, and an admin console.
- The WebUI supports local unlock, inactivity auto-lock, encrypted export/import (Monica Cloud, Bitwarden JSON/CSV, KeePass CSV), and English / Simplified Chinese localization.
- **Current boundaries**: organization sharing, WebAuthn/passkeys, TOTP recovery codes, and the managed hosting control plane / SLA are not yet available. Full client integrations (Android, desktop, browser extension) are in progress.
- Core data remains local-first; cloud features are optional enhancements, not a hard dependency.

## Relationship to the ecosystem

- Monica: provides the local-first password vault and product philosophy
- Monica Cloud: optional zero-knowledge sync and backup channel (self-hosted `v0.1.0` released; managed hosting in preparation)
