# Projects and billable time invariants

Run the [decision tests](code/overage.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Applying the full retainer per invoice underbills overages. Track cumulative approved minutes by period.

1. **Crossing allowance.** Pass `60,45,30` to `overage` and expect `15`.
2. **Allowance used.** Pass `60,90,15` to `overage` and expect `15`.
3. **Preserve the business outcome.** Invoice two batches in the same period. Consume included minutes once across both batches. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `approveTime` with a valid Project reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `approveTime` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
