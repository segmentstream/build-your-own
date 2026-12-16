# Cloud cost allocation invariants

Run the [decision tests](code/split-cost.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Excluding untagged resources artificially raises margin. Publish residual costs alongside allocated totals.

1. **Rounding remainder.** Pass `101n,[1n,1n]` to `splitCost` and expect `{shares:[50n,50n],residual:1n}`.
2. **No usage.** Pass `100n,[0n]` to `splitCost` and expect `{shares:[0n],residual:100n}`.
3. **Preserve the business outcome.** Load a charge with no measured usage. Preserve the entire amount as unallocated. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `approveAllocation` with a valid Charge reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `approveAllocation` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
