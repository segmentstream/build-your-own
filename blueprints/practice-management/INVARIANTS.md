# Practice scheduling and packages invariants

Run the [decision tests](code/credits.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A calendar description can reveal sensitive information. Use opaque references and keep reminders generic.

1. **Final credit held.** Pass `4,3,1` to `credits` and expect `0`.
2. **Overcommitted.** Pass `4,3,2` to `credits` and expect `null`.
3. **Preserve the business outcome.** Attempt two simultaneous holds against the last credit. At most one can commit. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `completeVisit` with a valid PackagePass reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `completeVisit` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
