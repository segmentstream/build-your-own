# Time and attendance invariants

Run the [decision tests](code/minutes.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Subtracting local clock labels miscounts repeated hours. Retain offsets and original instants.

1. **Shift spans day boundary.** Pass `1400,1520,20` to `minutes` and expect `100`.
2. **Break exceeds shift.** Pass `20,40,30` to `minutes` and expect `null`.
3. **Preserve the business outcome.** End a shift after midnight across a clock change. Match actual elapsed minutes less breaks. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `approveTime` with a valid Shift reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `approveTime` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
