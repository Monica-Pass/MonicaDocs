<!-- Monica-Pass/Mdbx @ 97366f2e300e016d97a4965e5bc2eb9c565cdbaf · docs/TIGA-GLITTER.md -->

Glitter is an additive Tiga profile. Sky, Multi and Power retain their preset
values, serialized enum positions and policy version 2. Glitter uses Tiga policy
version 4 inside MDBX-3. The retired experimental policy version 3 and its
`tiga-glitter-v1` extension are unsupported. Open rejects those files before
writable access. Clients must preserve the originals and create new v4 vaults.

Client integration is separate from engine capability. Monica Android and
Monica CLI currently defer Glitter integration; they do not create, open or
synchronize Glitter databases. Existing files must not be silently downgraded,
converted or deleted. The native engine retains Glitter creation, authenticated
opening and encrypted backup primitives for clients that explicitly integrate
them. These primitives do not imply product-level local or cloud support.

## Persistent protection

- Every unlock wrapper must combine the password and security-key material.
  Password-only, PIN and security-key-only wrappers are rejected.
- Glitter v4 supports exactly Argon2id with 512 MiB, 10 iterations, 4 lanes,
  a 32-byte result, and 16–64 byte salts. These are also resource ceilings:
  "stronger" unbudgeted values reject before any KDF. Generic strength-floor
  comparison alone never establishes support or compliance.
- Key-file material must contain at least 32 bytes. Generate random key files
  and keep recovery copies separate from the vault. Hardware binding and
  biometrics are optional client features, never required unlock factors.
- Passwords must be nonempty after trimming and are normalized with trim + NFC.
  The native contract does not impose a 16-character or distinct-byte heuristic.
- The header MAC covers exactly one `tiga-glitter-ml-kem-1024-v1` marker in the
  critical extension list. Earlier readers reject the new marker.
- Existing vaults cannot be relabeled Glitter. A new vault is required. Profile
  downgrade, weaker sparse overrides and policy exceptions cannot weaken its
  floor. The same rule applies to incoming synchronization state.

### Key hierarchy and envelope

Each vault has one random 32-byte salt and up to eight independently randomized
`glitter-argon2id-ml-kem-1024-v1` credential slots. The engine checks every
slot's type, profile, budget, common salt and envelope shape before derivation.
The SQL count and byte limits apply in the same read snapshot as the rows.
KDF JSON is limited to 4096 bytes. Unlock checks the vault identity and slots
again in a transaction before attaching the session.

1. Argon2id takes the normalized UTF-8 password and key file, each prefixed by
   its little-endian u64 byte length. One attempt runs Argon2id once and wipes
   its working memory. The output supplies the salt for the wrapping-key HKDF.
2. HKDF-SHA-512 derives the ML-KEM-1024 recipient seed from the key file, vault
   salt and vault ID. Its two 32-byte halves feed the FIPS 203 key generator.
   The key file supplies the recipient secret, so its randomness and separate
   storage are essential. The database stores neither seed nor private key.
3. Each enrollment encapsulates a fresh shared secret. HKDF-SHA-256 combines it
   with the Argon2id result, the full KEM ciphertext and the vault ID to derive
   a 256-bit wrapping key. The exact domain labels are in
   [glitter.rs](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/crates/mdbx-crypto/src/glitter.rs). Each 1688-byte slot holds
   the 8-byte `MDBXGQ1\0` prefix, a 1568-byte ML-KEM ciphertext and a 112-byte
   committed XChaCha20-Poly1305 envelope for the random 32-byte vault key.
   Unlock reuses the recipient key across slots and requires successful AEAD
   authentication with `mdbx-vault-key-wrap:glitter-ml-kem-1024-v1`.
4. The vault key wraps an independently random 256-bit data key from the first
   epoch onward. HKDF-SHA-512 separates the root and epoch keys by vault, purpose
   and epoch ID. Records, attachments, metadata and history use their respective
   XChaCha20-Poly1305 keys. Field operations need no KEM or password derivation.
   Rotation preserves previous epoch keys for existing ciphertext and clears
   cached titles and leases. Enrollment and rotation preserve session deadlines.

## Client API

Direct atomic creation:

```text
create_vault_with_password_security_key(
    path, password, key_material, device_id, Glitter, device_context)
```

Portable authenticated opening:

```text
open_vault_with_password_security_key(path, password, key_material, device_id)
```

Creation accepts an ordinary `Standard` context without screen/clipboard/hardware
assertions. Context-aware opening remains available; explicitly `Unknown`
contexts fail closed. Native no-context initialize/setup/open APIs select a
Standard portable client. Password-only creation still rejects Glitter before
reserving a file; other errors remove the pending database and SQLite sidecars.
No password-only bootstrap state is exposed by the atomic FFI creation API.

Glitter retains Power's export/print prohibition, combined-factor administration,
audit protection and 10-second clipboard lifetime. It uses Multi's ordinary
session: 600-second idle timeout, 7200-second absolute lifetime, background lock,
and a separate 300-second fresh-authentication window for secret reveal/copy.
The runtime enforces the authenticated session and a nonrenewable monotonic
absolute deadline, not a blanket 60-second hardware ticket. Expired disclosure
freshness requests reauthentication without invalidating metadata browsing.
Keyring/session replacement and lock wipe local acceleration.
`read_session_remaining_secs` remains a disclosure-lifetime hint (including the
freshness window); it never authorizes disclosure or renews the session, and is
not used as the runtime's general handle-lifetime gate.
The handle retains its original Glitter identity: coherently changing the live
file to legacy mode/version/extension metadata locks it closed, rather than
adopting weaker operations. Policy resolution and compatibility getters retain
the same sticky identity checks.

Complete-payload compatibility getters are disabled for Glitter. Clients use
object/relation/label summaries and explicit policy-authorized reveal. Legacy
entry move/restore methods also return existing plaintext and are disabled;
use mutation APIs that return only identifiers or summaries. Historical commit
diff previews and Adapter migration plans are disabled until they support each
affected object's disclosure policy. Commit history and snapshot structure
metadata remain available. Other Tiga profiles retain these compatibility APIs.

## Bounded warm metadata acceleration

Only Glitter reuses title metadata in connection-local memory: up to 64 MiB /
32,768 authenticated title envelopes plus a separate 32 MiB / 256 object-summary
page budget. Eviction, lock, session/key replacement and expiry zero retained
title buffers. No payload, disclosure result or authorization decision is cached.

Summary-page keys include the complete validated query, collection, type, page
size and cursor. SQLite `data_version` detects commits by other connections;
`total_changes()` invalidates local writes even after rollback. A session/key
generation stamp also rejects insertion of a page read under an older session.
Misses are cached
only when both counters remain unchanged across the read. Transactions bypass
page reuse, preserving their own SQL snapshot. Native runtime authorization is
still checked on every call, and cached pages cannot extend the original
monotonic authentication deadline. Diagnostics aggregate both caches' counters,
retained bytes, entry counts and budgets (at most 96 MiB combined).

This optimization targets repeated paged title browsing. It does not promise
faster cold unlock or faster workloads with constant writes/cache invalidation.

## Scope and validation

This contract does not keep decrypted vault keys inside a TEE, prove that the
running application is uncompromised, enforce an external rollback anchor, or
guarantee recovery after either required credential is lost. Clients must explain
key-file backup and memory costs. Cold unlock is intentionally expensive; runtime performance
must be measured independently of KDF cost.

Run focused tests with:

```text
cargo test --workspace glitter -- --test-threads=1
cargo run --release -p mdbx-ffi --example glitter_benchmark -- 3000 3
```

The suite exercises real 512 MiB password derivation, file creation, writes,
reopen under another device ID, portable backup copies, backup credentials,
incorrect/missing factors, every weak wrapper field, sync downgrade attempts,
and a coherent header-reset attack. Synthetic lifecycle tests separately prove
post-60-second browsing, normal idle/max expiry, separate disclosure freshness,
lock/cache invalidation and session-generation cache binding. Optional biometric
features need their own platform tests; no hardware guarantee is inferred here.

### Desktop benchmark (2026-12-25)

On Windows x86-64 (Core i7-12800HX, Rust 1.86 release), three runs with 3,000
entries and pages of 200 gave the following medians for Glitter v4. Each run
verified the updated password after editing and again after reopening with the
backup credential. Times exclude UI and network.

| Operation | Median |
| --- | ---: |
| Cold unlock, one credential | 4.26 s |
| Unlock with the second of two credentials | 4.14 s |
| Batch insert, 3,000 entries | 1.13 s |
| First full title scan | 118.94 ms |
| Update 50 entries | 22.86 ms |

Cold unlock ranged from 3.88 to 5.35 seconds. Both unlock paths perform one
512 MiB Argon2id derivation. Across 60 cached full scans (20 per run), nearest-rank
P50 was 2.23 ms and P95 was 3.56 ms. These scans measure title cache reuse.
Mobile performance and concurrent edits during remote key rotation need separate
validation.
