# Support desk invariants

Run the [decision tests](code/ticket-state.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Marking an issue done closes unresolved requests. Keep engineering status separate and hide other reporters and internal notes even in search.

1. **Linking preserves the queue.** Pass `"open", "linked"` to `ticketState` and expect `"open"`.
2. **Confirmation needs verification.** Pass `"open", "confirmed"` to `ticketState` and expect `"open"`.
3. **A release needs a retest.** Pass `"open", "verified"` to `ticketState` and expect `"checking"`.
4. **Reporter confirms the fix.** Pass `"checking", "confirmed"` to `ticketState` and expect `"closed"`.
5. **A regression reopens a ticket.** Pass `"closed", "failed"` to `ticketState` and expect `"open"`.
6. **Preserve the business outcome.** Link two tickets to one issue. Confirm one fix and reopen the other. Only the second returns to the queue. Exercise the sequence with local doubles and inspect the saved records.
7. **Scope survives direct access.** Call `linkIssue` with a valid Ticket reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
8. **Retries cannot repeat a decision.** Call `linkIssue` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
9. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
