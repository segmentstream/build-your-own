# Restaurant operations invariants

Run the [decision tests](code/voided.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Reprinting a ticket can duplicate food preparation. Preserve the original kitchen identity on reprints.

1. **Partial preparation.** Pass `3n,1n` to `voided` and expect `{release:2n,waste:1n}`.
2. **Invalid quantity.** Pass `2n,3n` to `voided` and expect `null`.
3. **Preserve the business outcome.** Cancel one prepared and one untouched dish. Release only the untouched ingredients and record waste for the other. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `finishTicket` with a valid MenuItem reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `finishTicket` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
