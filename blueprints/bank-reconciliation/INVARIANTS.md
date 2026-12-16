# Bank reconciliation invariants

Run the [decision tests](code/reconciles.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Blindly pairing equal amounts can hide unrelated transactions. Check account ownership, direction, reference and date.

1. **Signed movements.** Pass `100n,new Map([["a",-30n],["b",10n]]),2,80n` to `reconciles` and expect `true`.
2. **Collapsed duplicate line.** Pass `100n,new Map([["a",0n]]),2,100n` to `reconciles` and expect `false`.
3. **Preserve the business outcome.** Import both sides of an internal transfer. Clear the two bank legs without creating sales or expenses. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `confirmMatch` with a valid Statement reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `confirmMatch` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
