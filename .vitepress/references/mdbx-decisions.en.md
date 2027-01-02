<!-- Monica-Pass/Mdbx @ 97366f2e300e016d97a4965e5bc2eb9c565cdbaf · docs/adr/0001-generic-object-compatibility-layer.md -->

## ADR-0001: Generic Object Compatibility Layer {#adr-0001}

- Status: Accepted
- Date: 2026-07-20

### Context

MDBX began with password-oriented names: `projects`, `entries`, and a closed `EntryType` enum. MDBX2 is defined as an advanced encrypted database core rather than a password schema. The physical schema already has useful generic properties: stable collection ownership, authenticated encrypted payload bytes, payload schema versions, attachments, commit history, synchronization, conflicts, snapshots, recovery, audit, and key rotation.

Renaming or replacing the physical tables would create a second source of truth and complicate MDBX1 upgrades. Keeping the closed enum also blocks bookmark, mail, Steam `mafile`, and future ObjectRecords. The current read path additionally converts unknown stored types to `Login`, which destroys domain meaning.

### Decision

MDBX2 adds a Generic Object Module whose Interface uses `Collection`, `ObjectRecord`, `ObjectTypeId`, `ObjectRelation`, and `ObjectLabel` from `CONTEXT.md`.

The Implementation continues to use the MDBX1 `projects` and `entries` tables as compatibility storage. Physical names are treated as an internal adapter detail. Existing EntryRepo and UniFFI methods remain as the Legacy Password Adapter.

The mandatory core owns encryption at rest, integrity context, key epochs, commits, synchronization, conflicts, recovery, audit, migration, and generic object persistence. Password, bookmark, mail, Steam, import, export, presentation, and derived indexing behavior belongs to optional adapters or capabilities.

ObjectTypeId becomes extensible. Legacy short identifiers remain stable; new extensions use namespaced identifiers. Unknown valid identifiers round-trip exactly and remain opaque.

Relations and object labels are additive first-class tables with their own stable IDs, causal metadata, tombstones, snapshot state, and synchronization projection. Domain-specific query indexes remain rebuildable adapter data and do not replace encrypted ObjectRecords.

Optional importers, exporters, benchmarks, and domain indexes use Cargo capability features. Core reading, MDBX1 migration, encryption, commit history, and sync compatibility remain mandatory.

### Module Depth

The Generic Object Module owns encryption, validation, commits, heads, object versions, tombstones, snapshots, and sync projection behind one Interface. The Legacy Password Adapter and future domain adapters call this Module instead of duplicating those invariants.

The deletion test supports this design: deleting the Generic Object Module would spread storage invariants across every domain adapter. Deleting a thin domain adapter removes only that domain's interpretation and optional index behavior.

### Consequences

Existing MDBX1 files and APIs remain usable. New domains avoid schema forks and password-type fallbacks. Physical table names remain visible to migrations and diagnostics, while application code gains clearer domain language.

The compatibility adapter adds a semantic layer and requires careful tests proving that legacy and generic methods see the same records. Extension-specific indexes require explicit rebuild and version rules. Builds that omit a critical extension must reject unsafe writes instead of silently degrading behavior.

<!-- Monica-Pass/Mdbx @ 97366f2e300e016d97a4965e5bc2eb9c565cdbaf · docs/adr/0016-bounded-adapter-payload-migrations.md -->

## ADR-0016: Bounded Adapter Payload Migrations {#adr-0016}

- Status: Accepted
- Date: 2026-07-20
- Security amendment: ADR-0033 requires Tiga authorization before planning and during execution.

### Context

MDBX2 stores opaque ObjectRecord payloads for password, bookmark, mail, Steam `mafile`, and future domains. Each ObjectTypeId owns an independent PayloadSchemaVersion. The storage core can authenticate, version, synchronize, snapshot, and recover these bytes without knowing their application meaning.

Domain evolution still requires transforming old payloads. Placing that transformation in the core would couple MDBX to every application domain. Letting each client update rows independently would bypass capability checks, history, object versions, branch heads, synchronization metadata, and atomic rollback. Updating every object as a separate operation would also produce noisy history.

The protocol must distinguish two unrelated forms of migration. MDBX file-format and SQLite schema migration remain deterministic storage-core behavior and preserve MDBX1 compatibility. Adapter payload migration advances an ObjectTypeId contract after the vault has opened and authenticated its fields.

### Decision

MDBX provides a two-stage payload migration protocol.

`PayloadMigrationRepo::create_plan` reads one consistent SQLite snapshot. The request identifies a Collection, ObjectTypeId, exact source and target schema versions, branch, and item limit. The core verifies the CollectionProfile and registered ExtensionCapabilityIds, then returns a bounded plan containing decrypted source payloads.

Each plan binds:

1. A random plan and operation identity.
2. Collection identity and exact ObjectTypeId.
3. Exact source and target PayloadSchemaVersion.
4. Stable branch identity, name, and head commit.
5. CollectionProfile digest, including its Adapter-owned payload and declarations.
6. Every object identity, head commit, source payload digest, and source bytes.

The Adapter interprets only the source bytes and returns one target payload for every planned object. It cannot add objects, omit objects, change object identity, or choose a different target version during execution.

`PayloadMigrationRepo::execute` validates plan structure and output bounds, starts one immediate write transaction, and rechecks every binding. It then applies all target payloads through `EntryRepo::update` inside `CommitContext::run_operation`. The nested updates share one `change` commit whose structured summary marks `payload` and `payload_schema_version` for every object. The operation intent hash binds the complete plan and canonical target outputs, so a completed retry returns the original commit while altered retry content is rejected.

Plans are memory values and are never stored in the vault. They contain decrypted domain data and are intentionally invalidated by any bound state change.

### Resource Contract

One plan contains at most 256 objects. Each source or target payload is at most 1 MiB. Total source bytes and total target bytes are each at most 8 MiB. A plan may report remaining matching objects so large migrations proceed as several explicit bounded operations.

### Failure Semantics

The complete operation fails and rolls back when any object is missing, deleted, moved, retyped, changed, already migrated, or has a different payload digest. The same rule applies when the branch head or CollectionProfile changes, a required Adapter capability disappears, output coverage differs from the plan, or any resource limit is exceeded.

Synchronization and snapshot formats require no new fields. Successful execution creates ordinary Entry rows, one commit, and ordinary ObjectVersions, so existing MDBX2 synchronization and recovery behavior applies. MDBX1 physical `entries` storage remains unchanged.

### Consequences

The core remains independent from domain payload syntax while enforcing the security and history properties shared by all domains. Mail, bookmark, password, and Steam adapters can evolve separately without receiving raw SQL authority.

Long migrations produce one commit per bounded plan instead of one commit per object. A client may present the whole activity as one application task while preserving explicit transaction and memory limits.

An Adapter must remain available from plan creation through execution and must treat source payload bytes as sensitive plaintext. Clients should avoid logging, caching, or persisting plans outside protected process memory.

<!-- Monica-Pass/Mdbx @ 97366f2e300e016d97a4965e5bc2eb9c565cdbaf · docs/adr/0024-policy-before-plaintext-object-disclosure.md -->

## ADR-0024: Policy before plaintext object disclosure {#adr-0024}

### Status

Accepted

### Context

MDBX1 complete-entry reads decrypt title and payload together. Keeping those APIs is necessary for compatibility, but using them for policy resolution or default details means plaintext can be produced before the caller knows whether Tiga allows disclosure. It also makes a corrupt payload mask an authorization denial with an earlier crypto error.

MDBX2 already has payload-free paginated object summaries, but it lacked a by-ID summary read and a single storage service that owned the sequence of policy evaluation, auditing, and payload decryption. Entry policy resolution also loaded complete entries, while parent project policy resolution decrypted project title and summary fields.

### Decision

MDBX2 separates object selection from object disclosure.

`EntryRepo` and `ProjectRepo` provide crate-internal policy-context projections containing only hierarchy, Tiga override, deletion, and clock fields required by policy work. Stored override strings are parsed strictly and unknown values fail closed. Tiga policy resolution and policy-change tracking use these projections instead of complete decrypted records.

`ObjectSummaryRepo::get` returns one `ObjectSummary`, including a deleted object, without selecting `payload_ct`. It remains a presentation metadata API and may decrypt the optional title.

`ObjectDisclosureService` is the generic plaintext boundary. It evaluates `TigaOperation::RevealSecret` for `TigaScope::Entry`, rejects non-allow decisions as `StorageError::Authorization`, rejects deleted objects, and only then calls the compatible complete-entry read. The allowed evaluation, object read, and success audit share one immediate transaction. A denial commits its audit event without executing the plaintext action. An active-session entry point renews idle activity only after successful disclosure.

The disclosure boundary is resource-bounded. `ObjectDisclosureLimits` defaults to an 8 MiB plaintext payload and accepts explicit values only from 1 byte through the 64 MiB hard ceiling. After authorization and deletion checks, storage queries SQLite `length(payload_ct)` without loading the BLOB. Ciphertext larger than the selected plaintext limit plus a 128 KiB envelope allowance fails as `StorageError::ResourceLimit`. The allowance covers the current 80-byte committed AEAD envelope and the maximum representable field-key epoch wrapper with room for compatible envelope evolution. After authenticated decryption, storage checks the actual plaintext length again before returning it.

The reference CLI uses metadata-only get by default and requires `entry get --reveal` to enter the disclosure service.

### Compatibility

Existing `EntryRepo::get_by_id`, list APIs, MDBX1 data, and callers keep their complete-record behavior. This ADR does not silently place authorization inside those low-level compatibility methods because many internal migrations, exports, and legacy clients already control their own authorization boundary.

New client and FFI surfaces should expose summary reads and authorized disclosure rather than presenting the compatible complete-record APIs as safe defaults.

UniFFI implements this decision additively through `get_object_summary`, `reveal_object`, `reveal_object_with_device_context`, and `MdbxObjectDisclosureResult`. Existing reveal methods use the default limit. `default_object_disclosure_limits`, `reveal_object_with_limits`, and `reveal_object_with_device_context_and_limits` let a client select a smaller resource profile or a controlled larger one. Existing `get_object`, `list_objects`, and `list_entries` remain complete-record compatibility methods.

### Consequences

Tiga denials are decided before payload decryption, policy resolution survives unrelated ciphertext corruption, and default details no longer extend secret lifetime. Clients receive the authorization decision together with plaintext and remain responsible for enforcing constraints such as screen-capture protection.

Titles are still decrypted for metadata presentation. A title-free locked view remains a separate encrypted-index problem. Compatibility APIs can still reveal plaintext when called directly, so code review and future public bindings must preserve the disclosure boundary.

Object payload is consequently the bounded structured-data plane, not the universal large-content plane. Bookmark fields, password records, message headers, normalized small bodies, and `mafile` documents can live in payloads. Large mail bodies, raw MIME/EML, saved-page archives, and file bytes should use attachment or encrypted blob-provider streaming APIs and be referenced from the object. The current whole-payload AEAD format is not presented as streaming decryption.

<!-- Monica-Pass/Mdbx @ 97366f2e300e016d97a4965e5bc2eb9c565cdbaf · docs/adr/0035-process-local-extension-profile-registry.md -->

## ADR-0035: Process-Local Extension Profile Registry {#adr-0035}

- Status: Accepted
- Date: 2026-07-25

### Context

MDBX2 is a generic encrypted database whose password, mail, bookmark, and
Steam behavior belongs in optional domain Adapters. A loaded Adapter needs a
bounded way to declare the Collection types, custom Object types, relation
kinds, capabilities, optional indexes, import/export paths, and presentation
hints that it understands.

The build capability manifest only reports code compiled into the current
binary. A persisted `CollectionProfile` describes one Collection, while the
existing process-local capability set only gates writes. Neither surface can
answer which loaded Adapter owns a namespaced semantic identifier. Persisting
the loaded-Adapter inventory in a vault, snapshot, or synchronization message
would also make an optional client component part of the durable format and
would weaken unknown-data compatibility when that component is absent.

### Decision

`mdbx-core` defines a canonical, versioned `ExtensionProfile`. Every declared
identifier must belong to the extension's namespace. Extension Adapters cannot
claim MDBX1 legacy ObjectTypeIds. Optional index, import/export Adapter, and
presentation-hint identifiers use `ExtensionFeatureId`, which is deliberately
separate from the write-gating `ExtensionCapabilityId`. Descriptor collections
are bounded, sorted, and deduplicated.

Each `VaultConnection` owns an in-memory `ExtensionRegistry` containing at most
256 profiles. Exact duplicate registration is idempotent. A changed profile for
an existing extension, duplicate ownership, malformed input, or a resource
limit leaves the previous registry unchanged. Bulk replacement is atomic, and
unregistration rebuilds all ownership indexes. Opening or reopening a vault
starts with an empty registry; clients register the Adapters loaded into that
process through the native or UniFFI facade.

Profile registration and capability activation are independent semantic
planes. Registration describes what an Adapter claims to understand;
`set_extension_capabilities` declares which write-gating capabilities are
currently executable. Registration does not activate a capability, accept a
critical extension, negotiate synchronization, expose raw SQL, grant key
access, or authorize a Tiga operation.

When a registered descriptor owns a `CollectionTypeId`, a user-visible
`CollectionProfile` write must declare only ObjectTypeIds and required
capabilities contained in that descriptor. Later user mutations revalidate the
stored contract and the active capability set. A descriptor that is absent
does not erase, rewrite, or reinterpret stored data. Opaque reads,
synchronization, backup, restore, and recovery retain their existing behavior,
including preservation of unknown extension data.

### Compatibility

The registry adds no table, column, schema migration, snapshot field,
synchronization field, or critical extension. It does not change MDBX1 physical
representations or existing method signatures. Older and generated clients that
never register a profile retain their previous behavior, and removing an
Adapter from a later build does not delete its Collections or Objects.

All Adapter mutations continue through repository APIs and, where required,
the `OperationCoordinator` and Tiga policy boundary. The registry may tighten
validation for a loaded Adapter's user writes, but it cannot broaden storage or
security authority.

### Consequences

Mail, bookmark, Steam, and future domain packages can publish one discoverable
semantic contract without coupling their implementation to the MDBX schema.
Conflicting ownership fails before a partial registration becomes visible, and
feature-trimmed builds can omit an Adapter while retaining opaque data safety.

Clients must register profiles again after every open or process restart and
must activate capabilities separately. The registry is not a durable catalog
or a peer-negotiation protocol; either responsibility would require a distinct
versioned design.

<!-- Monica-Pass/Mdbx @ 97366f2e300e016d97a4965e5bc2eb9c565cdbaf · docs/adr/0046-resumable-encrypted-blob-transfer.md -->

## ADR-0046: Resumable encrypted Blob transfer and Provider leases {#adr-0046}

### Status

Accepted

### Context

MDBX synchronization already carries encrypted `external-hash-ref` metadata, but it does not carry the referenced ciphertext. Mail attachments, web archives, Steam `mafile` data, and other large generic objects therefore require a separate Provider data path. Reading a complete Blob through the original `get` interface would make memory use proportional to object size. Garbage collection can also race another process that is copying an otherwise unreferenced object.

### Decision

MDBX2 adds the optional `EncryptedBlobTransferStore` capability without changing the required methods of `EncryptedBlobStore`. Transfer-capable Providers expose bounded offset reads, ordered durable chunk writes, stable namespace identity, and expiring per-Blob leases. Read/write-only custom Providers remain source-compatible and can omit this capability.

`BlobTransferService` limits total bytes, chunk size, and chunks processed per call. Each call returns a checkpoint binding the source namespace, destination namespace, Blob ID, declared size, and durable destination offset. A caller can persist the checkpoint and continue in another process. The destination accepts only the next exact offset. Completion verifies the ciphertext SHA-256 against the content-addressed Blob ID before publishing the object. Repeating a completed transfer is idempotent.

The filesystem Provider stores incomplete bodies and leases in sibling sidecar directories so Blob inventory remains a strict digest-prefix tree. Partial writes are synchronized before the checkpoint advances. Lease acquisition uses exclusive creation, supports renewal by the same owner, rejects a different live owner, and permits takeover after expiry. Both source and destination are leased for each transfer call. Leases are released on successful, incomplete, and failed calls; a process crash leaves an expiring record.

Checkpoint persistence and Provider writes cannot form one atomic transaction. If a crash leaves the durable partial body ahead of the saved checkpoint, the source replays old chunks. The filesystem Provider compares replayed ciphertext with the already staged range before accepting it. If the complete content-addressed object was published before the checkpoint update, its exact size and SHA-256 identity make the stale replay idempotent.

Garbage collection asks the manageable Provider whether each Blob is leased and refuses deletion while a lease is active. The filesystem `delete` implementation repeats that check immediately before removing the file, covering a lease acquired after planning.

### Compatibility

No database table, attachment reference, bundle, or synchronization format changes. MDBX1 migration and MDBX2 readers are unaffected. Core builds retain the generic transfer contracts and service; the filesystem implementation remains controlled by `filesystem-blob-store`.

### Consequences

Database state and Blob bodies remain separate synchronization streams, but both can now converge without loading a large object into memory. A checkpoint is a consistency binding, not an authorization credential. Providers that need stronger multi-host coordination can implement the same contracts with object-store conditional writes or distributed leases.

The default CLI exposes `blob transfer <blob-id> --size <bytes> --destination <provider-root> --checkpoint <path>`. It processes a bounded number of chunks per invocation, writes a versioned `mdbx-cli-blob-transfer-checkpoint-v1` file atomically, preserves the lease owner across invocations, and removes the checkpoint only after the destination object is complete.
