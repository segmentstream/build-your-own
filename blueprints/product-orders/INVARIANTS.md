# Catalog and orders invariants

Run the [decision tests](code/remaining.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Resolving orders through the current catalog changes historical statements. Keep immutable line snapshots.

1. **Partial order.** Pass `10n,4n,1n` to `remaining` and expect `5n`.
2. **Overdelivery.** Pass `10n,9n,2n` to `remaining` and expect `null`.
3. **Preserve the business outcome.** Change the catalog price after order confirmation. Historical totals stay fixed and another buyer cannot open the order. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `acceptOrder` with a valid Product reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `acceptOrder` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
