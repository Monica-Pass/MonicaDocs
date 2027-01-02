<!-- Monica-Pass/Monica @ 714d09f08dd6abdf6d2fbb417dc80cf67e45c9aa · mdbx/README.en.md -->

[简体中文](/reference/mdbx-client) · [Integration guide](./mdbx-integration) · [Cross-client contract (Chinese)](./mdbx-contract)

Use the [integration guide](./mdbx-integration) to locate the repository, session, generated bindings and tests for a Monica feature. Check existing encodings and preservation rules in the cross-client contract before changing a type or field. For an engine upgrade, verify source, patches, bindings and the loaded library for each Android distribution.

This directory holds client documentation. [Monica-Pass/Mdbx](https://github.com/Monica-Pass/Mdbx) maintains the Rust workspace, format specifications and generic examples. New clients should start with the [integration guide and support levels](https://github.com/Monica-Pass/Mdbx/blob/8933dc84224c11c43e97ed58e6ea05247ab39a32/CLIENT_INTEGRATION_GUIDE.md). Run Cargo commands in the engine repository. The [document index](./mdbx-spec-index) identifies early SQL, product designs and task plans.

**4ever And 4ever, 4ever Monica**: newer versions must read, preserve and upgrade older data. Keep the original and restrict operations if safe interpretation or lossless edits are unavailable.
