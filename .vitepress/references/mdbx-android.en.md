<!-- Monica-Pass/Mdbx @ 97366f2e300e016d97a4965e5bc2eb9c565cdbaf · docs/android/README.md -->

[简体中文 and Kotlin examples](/reference/mdbx-android) · [Client guide](./mdbx-engine-client) · [UniFFI](./mdbx-ffi)

## Identify the actual client

This comparison covers [MDBX a026c02](https://github.com/Monica-Pass/Mdbx/tree/a026c0269e9305621d46c2ba13a4afcb58a196f6) and [Monica b788e48](https://github.com/Monica-Pass/Monica/tree/b788e48b2d68c73299985048491ea35850a11bbb/Monica%20for%20Android). Check each distribution independently. In `mdbx-engine`, compare `MDBX3_RUNTIME_PROVENANCE.json`, `NATIVE_INTEGRATION_332_SOURCE_MANIFEST.json`, `build.gradle`, `src/main/java/uniffi/mdbx_ffi/mdbx_ffi.kt` and the libraries packaged per ABI. After loading, inspect `mdbxRuntimeManifest()` and `mdbxBuildCapabilityManifest()`.

| Area | Observed difference and action |
| --- | --- |
| Upstream history additions | The sampled Kotlin bindings expose `listCommitHistory`, `listCommitHistoryV2` and `listCommitDiff`. Bringing in grouped writes, activity, field-name details and entry recovery requires matching native sources and regenerated bindings. The old diff can include plaintext previews. |
| Client extensions | The sampled app also depends on `getVaultRevision`, guarded native writes and `restoreCompleteBackup`. The upstream revision lacks those methods. Preserve downstream changes and check every required symbol before replacing a library. |
| Version checks | The [frozen ABI](./mdbx-abi) covers earlier bindings. Compile the target bindings, load each supported ABI and exercise the product calls separately. |

## Follow an operation

Under `app/src/main/java/takagi/ru/monica/repository/`, start with `MdbxRepositoryRouter.repositoryFor`. It routes Rust vaults to `Mdbx2Repository` and directs legacy users to upgrade. `Mdbx2VaultSessionExecutor` owns per-vault coordination and authorization. Use `withNativeReadVault` for eligible reads, `withAutofillReadVault` for request-scoped autofill and the appropriate user mutation path for writes. Release owned handles only. Revoke access on lock, background or vault switch and discard late callbacks.

`MdbxPasswordEditor` loads the baseline, validates source and revision, prepares `MdbxOperationJournal`, commits through `commitNativeOperation` and reads back the result. Preserve the application database ID, physical vault and object IDs, folder mapping and replica policy. Track local commit and external publication independently. Retry publication from the receipt after upload failure. F-Droid excludes OneDrive. Monica offers Sky, Multi and Power. Preserve unsupported Glitter vaults intact.

`Mdbx2Repository.listDeltaHistory` reads at most 120 raw commits in pages of up to 100. To reach older history, pass cursors through to `MdbxManagerScreen`. Check `MdbxPasswordEditorPayload` before offering field restore. The app prefers `password_plain` over legacy `password` and recognizes both `custom_fields` and `customFields`. Restoring one literal key can leave the effective value unchanged.

For Kotlin examples, integration tests and acceptance cases, see the [Android walkthrough](/reference/mdbx-android). Verify migration, stale edits, revoked disclosure, crash recovery, external publication and cross-page history with synthetic data on each target variant.
