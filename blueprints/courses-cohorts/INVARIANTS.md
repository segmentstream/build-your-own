# Courses and cohorts invariants

Run the [decision tests](code/complete.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A progress percentage can hide an unmet prerequisite. Check the exact mandatory set.

1. **All required.** Pass `["a","b"],["a","b"],true` to `complete` and expect `true`.
2. **Duplicate lesson.** Pass `["a","b"],["a","a"],true` to `complete` and expect `false`.
3. **Preserve the business outcome.** Replay the same lesson completion twice. A different missing lesson still blocks certification. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `issueCertificate` with a valid Cohort reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `issueCertificate` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
