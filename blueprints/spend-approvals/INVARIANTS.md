# Spend and approvals invariants

Run the [decision tests](code/reserve.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Ignoring outstanding advances makes the budget look available twice. Include them until settled.

1. **Exact remaining budget.** Pass `100n,30n,20n,50n,false` to `reserve` and expect `true`.
2. **Reserved funds count.** Pass `100n,30n,20n,60n,false` to `reserve` and expect `false`.
3. **Self approval.** Pass `100n,0n,0n,10n,true` to `reserve` and expect `false`.
4. **Preserve the business outcome.** Submit two requests that fit individually but exceed the remaining budget together. Reserve only one. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `approveSpend` with a valid Budget reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `approveSpend` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
