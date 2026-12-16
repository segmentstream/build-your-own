# Data import kit invariants

Run the [decision tests](code/plan.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A row offset shifts when the source changes. Use a stable ordered cursor and immutable snapshot.

1. **New identity.** Pass `new Map(),"a","v1"` to `plan` and expect `"insert"`.
2. **Replay.** Pass `new Map([["a","v1"]]),"a","v1"` to `plan` and expect `"skip"`.
3. **Source changed.** Pass `new Map([["a","v1"]]),"a","v2"` to `plan` and expect `"conflict"`.
4. **Preserve the business outcome.** Crash after a committed batch and replay it. Keep one destination record per source identity and send no historical messages. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `applyBatch` with a valid ImportRun reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `applyBatch` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
