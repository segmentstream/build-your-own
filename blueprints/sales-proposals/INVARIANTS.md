# Sales proposals invariants

Run the [decision tests](code/quote-total.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A rounded display total can hide a changed unit rate. Compare line identities, tax treatment and exact amounts before release.

1. **Combine distinct SKUs in minor units.** Pass `[[2n,3n,100n],[1n,1n,50n]],1,2` to `quoteTotal` and expect `250n`.
2. **Insufficient units.** Pass `[[2n,1n,100n]],1,2` to `quoteTotal` and expect `null`.
3. **Expiry boundary.** Pass `[[1n,1n,100n]],2,2` to `quoteTotal` and expect `null`.
4. **Preserve the business outcome.** Change a rate after PDF generation. The old bytes must never be sent as a new offer. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `approveQuote` with a valid Proposal reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `approveQuote` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
