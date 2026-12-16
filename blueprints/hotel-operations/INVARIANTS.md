# Hotel and short-stay operations invariants

Run the [decision tests](code/free-stay.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Counting elapsed hours breaks local night totals around clock changes. Use property-local date ordinals.

1. **Same day turnover.** Pass `2,4,[1,4]` to `freeStay` and expect `true`.
2. **Middle night occupied.** Pass `2,5,[3]` to `freeStay` and expect `false`.
3. **Preserve the business outcome.** A middle night is unavailable. Refuse the full stay and release every tentative night. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `checkIn` with a valid Room reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `checkIn` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
