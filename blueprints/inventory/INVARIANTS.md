# Inventory and purchasing invariants

Run the [decision tests](code/reorder.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Counting ordered goods as physical stock creates false availability. Include them only in purchase planning.

1. **Allow for open purchases.** Pass `8n,3n,2n,10n` to `reorder` and expect `3n`.
2. **Inconsistent count.** Pass `2n,3n,5n,10n` to `reorder` and expect `null`.
3. **Preserve the business outcome.** Reserve the last units twice concurrently. Only one reservation succeeds and no movement disappears. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `receiveStock` with a valid StockLot reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `receiveStock` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
