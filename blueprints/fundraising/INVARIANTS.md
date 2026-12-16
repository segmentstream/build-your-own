# Nonprofit fundraising invariants

Run the [decision tests](code/outstanding.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Household rollups can duplicate a gift. Keep one legal donor per receipt and separate recognition credits.

1. **Partial gift.** Pass `100n,[40n]` to `outstanding` and expect `60n`.
2. **Above pledge.** Pass `100n,[120n]` to `outstanding` and expect `0n`.
3. **Preserve the business outcome.** Record a partial installment. Increase cash only by the settled amount and leave the remaining pledge open. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `allocateGift` with a valid Campaign reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `allocateGift` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
