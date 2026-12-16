# Receivables follow-up invariants

Run the [decision tests](code/due.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Payment feeds can lag the bank. Flag stale reconciliation dates and hold dispatch.

1. **Past due.** Pass `5,3,100n,false,null` to `due` and expect `true`.
2. **Promise day.** Pass `5,3,100n,false,5` to `due` and expect `false`.
3. **Paid.** Pass `5,3,0n,false,null` to `due` and expect `false`.
4. **Preserve the business outcome.** Apply a full payment after drafting. A queued reminder must stop. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `releaseReminder` with a valid CollectionCase reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `releaseReminder` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
