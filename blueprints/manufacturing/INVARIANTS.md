# Light manufacturing invariants

Run the [decision tests](code/required-units.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Rounding component demand down can leave the final batch incomplete. Round batch count before expanding materials.

1. **Round to whole batches.** Pass `11n,10n,3n` to `requiredUnits` and expect `6n`.
2. **Missing yield.** Pass `10n,0n,3n` to `requiredUnits` and expect `null`.
3. **Preserve the business outcome.** Change the recipe after picking components. Preserve the old requirements and lot trace for the running batch. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `completeBatch` with a valid Recipe reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `completeBatch` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
