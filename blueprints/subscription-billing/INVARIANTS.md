# Subscription billing invariants

Run the [decision tests](code/prorate.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Using the latest plan price to recompute history changes credits. Preserve both price editions.

1. **Midpoint downgrade.** Pass `200n,100n,15n,30n` to `prorate` and expect `-50n`.
2. **Outside period.** Pass `200n,100n,31n,30n` to `prorate` and expect `null`.
3. **Preserve the business outcome.** Replay a mid-period downgrade. The same credit appears once and the original invoice stays intact. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `approveProration` with a valid PlanRate reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `approveProration` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
