# Point-of-sale settlement invariants

Run the [decision tests](code/cash-gap.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Treating card sales as drawer cash creates false shortages. Reconcile each tender independently.

1. **Cash sale and return.** Pass `100n,[50n,-20n],130n` to `cashGap` and expect `0n`.
2. **Short drawer.** Pass `100n,[50n],140n` to `cashGap` and expect `-10n`.
3. **Preserve the business outcome.** Return an item from an earlier shift. Reverse the original brand share once and keep the earlier statement intact. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `approveSettlement` with a valid RegisterShift reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `approveSettlement` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
