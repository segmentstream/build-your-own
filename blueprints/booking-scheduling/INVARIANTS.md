# Booking and scheduling invariants

Run the [decision tests](code/available.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A calendar free/busy response can go stale between display and commit. Recheck under a shared lock and reconcile external conflicts.

1. **Adjacent slots are disjoint.** Pass `10, 20, [[0,10],[20,30]]` to `available` and expect `true`.
2. **A containing request conflicts.** Pass `10, 40, [[20,30]]` to `available` and expect `false`.
3. **Zero duration is invalid.** Pass `10, 10, []` to `available` and expect `false`.
4. **Preserve the business outcome.** Race two guests for the same room and different hosts. Exactly one confirms. A repeated move keeps the same booking. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `confirmSlot` with a valid Resource reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `confirmSlot` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
