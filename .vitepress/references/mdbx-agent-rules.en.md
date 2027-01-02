<!-- Monica-Pass/Monica @ 714d09f08dd6abdf6d2fbb417dc80cf67e45c9aa · mdbx/docs/00-agent-rules.md -->

[简体中文](/reference/mdbx-agent-rules) · [Index](./mdbx-spec-index) · [Integration guide](./mdbx-integration)

1. Identify the client, build variant and source. Use the [cross-client contract](./mdbx-contract) for data semantics and the target repository, bindings, runtime and tests for availability. Early plans and SQL are historical references.
2. Use the existing repository to operate on the vault. Enforce Tiga authorization, source identity and revision checks. Discard late results after lock, source changes or cancellation. Preserve legacy data, unknown fields, stable IDs, attachments, history and deletion evidence. Restrict writes when lossless handling is uncertain.
3. Distinguish local commit, cache projection and remote publication. Test reopen, failure and recovery with synthetic data. Report source checks, actual runs and unverified cases separately. Update examples, version differences and acceptance checks with interface changes.

See the [upstream rules](https://github.com/Monica-Pass/Mdbx/blob/8933dc84224c11c43e97ed58e6ea05247ab39a32/docs/00-agent-rules.md) for engine development.
