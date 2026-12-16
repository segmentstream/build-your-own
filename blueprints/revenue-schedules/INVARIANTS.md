# Contract revenue schedules invariants

Run the [decision tests](code/allocate.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Recognizing an upfront payment immediately can overstate earned income. Keep separate dates for cash, billing and service.

1. **Preserve remainder.** Pass `100n,3` to `allocate` and expect `[33n,33n,34n]`.
2. **Empty calendar.** Pass `100n,0` to `allocate` and expect `null`.
3. **Preserve the business outcome.** Spread a non-divisible fee across three periods. The total must equal the original net price. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `approveSchedule` with a valid Contract reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `approveSchedule` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
