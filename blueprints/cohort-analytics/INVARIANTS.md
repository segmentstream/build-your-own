# Cohort and lifetime value analysis invariants

Run the [decision tests](code/net-per-buyer.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Comparing young and mature cohorts at different ages biases retention. Align observation windows and mark immature cells.

1. **Retain all original buyers.** Pass `[100n,50n,-50n],2n` to `netPerBuyer` and expect `{net:100n,buyers:2n}`.
2. **Empty cohort.** Pass `[],0n` to `netPerBuyer` and expect `null`.
3. **Preserve the business outcome.** Import a previously missing earlier order. Move the buyer and every repeat purchase to the earlier cohort. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `publishCohort` with a valid OrderFact reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `publishCohort` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
