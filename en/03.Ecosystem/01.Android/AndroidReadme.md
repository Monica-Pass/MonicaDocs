---
title: Android Introduction
date: 2025-06-01 23:00:00
permalink: /ecosystem/AndroidReadme
---

# Monica for Android

> Monica’s local password vault client for Android  
> Android 8.0+ · Jetpack Compose · MDBX / Bitwarden / KeePass · AutoFill · TOTP · WebDAV

::: navCard
```yaml
- name: Monica for Android
  desc: Local-first password vault client for Android
  link: https://github.com/Monica-Pass/Monica
  img: https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png
  badge: Repository
  badgeType: tip
```
:::

[![Release](https://img.shields.io/github/v/release/Monica-Pass/Monica?style=flat-square)](https://github.com/Monica-Pass/Monica/releases)

[![Downloads](https://img.shields.io/github/downloads/Monica-Pass/Monica/total?style=flat-square)](https://github.com/Monica-Pass/Monica/releases)

[![Last Commit](https://img.shields.io/github/last-commit/Monica-Pass/Monica?style=flat-square)](https://github.com/Monica-Pass/Monica/commits)

[![License](https://img.shields.io/badge/License-GPL--3.0-blue?style=flat-square)](https://github.com/Monica-Pass/Monica/blob/main/LICENSE)

::: note Abstract
Monica for Android is the native Android client in the Monica password vault ecosystem. It follows a <mark>local-first</mark> philosophy and focuses on delivering a secure, controllable, and recoverable password management experience on Android phones.

Key capabilities: `Local Vault`, `Bitwarden aggregation`, `KeePass compatibility`, `AutoFill`, `TOTP`, `WebDAV`.
:::

Monica for Android is a local password vault that brings together **Bitwarden** and **KeePass**. With local storage as its core principle, it helps you manage accounts, passwords, 2FA, private notes, and sensitive attachments from one place on Android, while also supporting optional WebDAV backup, restore, and cross-platform data sync.

The current product direction centers on **local-first, Bitwarden compatibility, KeePass aggregation, full MDBX adoption, and Android 8.0+**. Development is focused on local encrypted vaults, native AutoFill, TOTP, biometrics, Passkey, WebDAV backup and restore, and multi-type item management.

---

## Who Is It For? ✅

Monica for Android is a good fit for users who:

- Want a **local-first** password management solution and do not want core credentials hosted with third-party cloud services.
- Use Bitwarden while also maintaining KeePass (`.kdbx`) data and want one unified entry point.
- Need AutoFill, biometric unlock, and TOTP management in day-to-day Android usage.
- Want to use their own WebDAV infrastructure for offline-friendly or low-latency backup and restore across devices.

## Current Features 🎯

### Local Vault

- Create, open, and lock local encrypted vaults
- Follow a local-first strategy to reduce reliance on external services
- Support both MDBX and traditional encrypted database formats

### Multi-Ecosystem Aggregation

- **Bitwarden compatibility**: supports Bitwarden API sync, import/export, and account association
- **KeePass compatibility**: native read/write support for `.kdbx` files plus import and migration
- **MDBX local format**: Monica’s self-developed nested encrypted database format with version history and conflict detection

### Multi-Type Item Management

- Basic CRUD for logins, secure notes, bank cards, identity documents, TOTP, and more
- Attachment storage for each item
- Favorites, tags, and folder-based organization

### Favorites and Search

- Favorites-first views
- Fast lookup by title, domain, and tag
- Full-text search support

### TOTP and Secondary Verification

- Import via `otpauth://` URI
- QR-code import from camera or gallery
- Code generation with real-time refresh

### Native Android Integration

- **AutoFill**: system-level credential filling compatible with most apps and browsers
- **Biometrics**: Face ID / fingerprint unlock via `BiometricPrompt`
- **Passkey / Credential Provider**: Passkey support on Android 14+
- **Background backup**: scheduled WebDAV auto backup using `WorkManager`

### WebDAV Backup and Restore

- Upload, download, and integrity verification with SHA-256
- Restore preview and version selection
- Pre-restore validation

## Current Status ⚡

- The project is under active development and ongoing maintenance
- Broad device support from Android 8.0 through Android 15; some newer features such as Passkey require Android 14+

## Development Notes 👨‍💻

### Technical Architecture

```text
UI Layer (Compose)
    ↓
ViewModel / ViewModel State
    ↓
Repository Pattern
    ↓
Room Database + Keystore + Biometric
    ↓
Bitwarden API / KeePass Library / MDBX FFI
    ↓
WebDAV / Encryption / Security
```

### Core Tech Stack ⚙️

- **UI framework**: <mark>Jetpack Compose</mark> + Material 3 + Navigation Compose
- **Data layer**: Room (SQLite ORM) + DAO + Repository
- **State management**: ViewModel + Kotlin Flow + DataStore Preferences
- **Dependency injection**: Koin (application starts in `MonicaApplication`)
- **Security capabilities**: Android Keystore, EncryptedSharedPreferences, BiometricPrompt
- **Background jobs**: WorkManager (`AutoBackupWorker` for automated WebDAV backups)
- **Networking and protocols**: Retrofit + OkHttp (Bitwarden API), kotpass (KeePass), sardine-android (WebDAV)
- **Async framework**: Coroutines + Flow
- **Scanning and recognition**: CameraX + ML Kit (QR codes), Credentials API (Passkey)

### Project Layers (Code Structure) 📁

- `takagi/ru/monica/ui`: Compose pages and UI components
- `takagi/ru/monica/data`: Room entities, DAO, database migrations
- `takagi/ru/monica/repository`: data access encapsulation and aggregation
- `takagi/ru/monica/security`: encryption, keys, and authentication
- `takagi/ru/monica/bitwarden`: Bitwarden API, encryption, sync, and ViewModel logic
- `takagi/ru/monica/autofill_ng`: AutoFill services and flows
- `takagi/ru/monica/passkey`: Android 14+ Credential Provider integration
- `takagi/ru/monica/workers`: background tasks such as automated WebDAV backup

### Security and data protection

- Sensitive local fields use AES-256-GCM. Room storage uses field encryption; titles, websites, usernames and other metadata are not all guaranteed to be encrypted. This is not whole-database encryption.
- Local master-password verification and MDK password wrapping use PBKDF2-HMAC-SHA256 with 600,000 iterations. Historical 100,000-iteration credentials without KDF metadata upgrade only after successful original-password verification, preserving the MDK and record ciphertext. Local Argon2id markers and unknown parameters are rejected. Bitwarden, KDBX and MDBX retain their own formats and KDFs.
- Portable encrypted ZIP: compatible V1 uses PBKDF2-HMAC-SHA256 with 100,000 iterations; enhanced V2 uses 600,000. Both use AES-256-GCM. V1 is the default; V2 requires selection. CSV is plaintext. Keep an independent backup and its password, and test restoration.
- Android Keystore protects the relevant local key material; hardware backing depends on the device. An unlocked process handles plaintext. Root, injected code and a compromised operating system are outside any reliable confidentiality guarantee.
- Local use needs no cloud account, but the app declares network permissions. Besides configured sync, backups and updates, website icons can send domains to Google S2, and breach checks send the first five hexadecimal SHA-1 characters to Pwned Passwords. Displaying a page or an automatic task can initiate requests.
- Preserve original data if the key environment fails. The original master password and valid recovery material may restore the original MDK. Forgotten-password recovery through security questions additionally requires fresh system device-credential confirmation (Android 11+) and a readable original key wrapper. Neither path recreates permanently lost keys.

### Build

Build with JDK 17 and the repository Gradle Wrapper. Read SDK, plugin and dependency versions from the Android project’s `app/build.gradle`, `build.gradle` and `gradle/wrapper/gradle-wrapper.properties`.

### Quick Build Commands

Build the debug APK:

```bash
./gradlew :app:assembleDebug
```

Run unit tests:

```bash
./gradlew test
```

Run Android instrumentation tests (requires a connected device or emulator):

```bash
./gradlew connectedAndroidTest
```

---

## Roadmap 🚦

### Stable Release Priorities

- MDBX local Vault core capabilities
- Bitwarden-compatible import and sync
- KeePass `.kdbx` read/write support
- Multi-type item management
- Android AutoFill support
- TOTP and QR codes
- WebDAV backup and restore

### In Ongoing Development

- Deeper biometric experience improvements (Face / fingerprint)
- Passkey device validation (Android 14+)
- Offline search performance optimization
- Full MDBX migration and compatibility

### Future Capabilities

- More cloud sync services (OneDrive, Google Drive, etc.)
- Browser extension integration
- Data sync with the iOS version
- Advanced encryption and security auditing
- Widgets and quick access

---

## Acknowledgements 🙏

Monica’s design, compatibility work, and parts of its feature direction were inspired and supported by the following excellent open-source projects and software:

- [Keyguard](https://github.com/AChep/keyguard-app) - Reference for password manager interaction design and user experience on Android
- [Bitwarden](https://bitwarden.com/) - An important reference for open-source password management ecosystems, vault models, and sync capabilities
- [KeePass](https://keepass.info/) - A key foundation for the local vault philosophy and `.kdbx` ecosystem compatibility
- [Stratum Auth](https://github.com/stratumauth/app) - Reference for authenticator UX, icon assets, and related compatibility support

---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=Monica-Pass/Monica&type=Date)](https://star-history.com/#Monica-Pass/Monica&Date)

---

## License

Copyright (c) 2025 JoyinJoester

Monica for Android is open-sourced under the [GNU General Public License v3.0](https://github.com/Monica-Pass/Monica/blob/main/LICENSE).

## Third-Party Icon Attribution

- This project bundles icon assets from the [Stratum Auth app](https://github.com/stratumauth/app) (version [v1.4.0](https://github.com/stratumauth/app/releases/tag/v1.4.0), directories [icons](https://github.com/stratumauth/app/tree/v1.4.0/icons) / [extraicons](https://github.com/stratumauth/app/tree/v1.4.0/extraicons), GPL-3.0)
- Trademark rights for brand names and logos belong to their respective owners
