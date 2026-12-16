# Membership and classes invariants

Run the [decision tests](code/promote.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A cached roster can admit a suspended account. Recheck at entry and when rendering private materials.

1. **Skip frozen pass.** Pass `2,1,["a","b"],new Set(["b"])` to `promote` and expect `"b"`.
2. **Full class.** Pass `2,2,["b"],new Set(["b"])` to `promote` and expect `null`.
3. **Preserve the business outcome.** Freeze the first waiting pass before a seat opens. Offer the seat to the next eligible member. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `assignSeat` with a valid Application reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `assignSeat` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
