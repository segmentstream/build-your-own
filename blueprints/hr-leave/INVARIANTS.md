# HR and time off invariants

Run the [decision tests](code/leave-minutes.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Displaying leave reasons in team calendars exposes private information. Publish availability changes alone.

1. **Exclude holiday.** Pass `[240,480,0],new Set([1])` to `leaveMinutes` and expect `240`.
2. **Invalid shift.** Pass `[-1],new Set()` to `leaveMinutes` and expect `null`.
3. **Preserve the business outcome.** Book leave across a holiday on a part-time schedule. Debit scheduled working minutes only. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `approveLeave` with a valid StaffContract reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `approveLeave` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
