# Recurring checklists invariants

Run the [decision tests](code/missing.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A retry keyed by execution time creates duplicate duties. Key by the planned slot and site.

1. **Complete.** Pass `["a","b"],["a","b"]` to `missing` and expect `[]`.
2. **Duplicate completion.** Pass `["a","b"],["a","a"]` to `missing` and expect `["b"]`.
3. **Preserve the business outcome.** Edit the template after a checklist opens. Existing work still requires its original steps. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `closeDuty` with a valid Checklist reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `closeDuty` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
