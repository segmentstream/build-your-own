# Equity and options invariants

Run the [decision tests](code/vested.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A fully diluted view can count exercised units twice. Reconcile grants against exercises and cancellations separately.

1. **Catch up at cliff.** Pass `120n,3n,3n,12n` to `vested` and expect `30n`.
2. **Before cliff.** Pass `120n,2n,3n,12n` to `vested` and expect `0n`.
3. **Preserve the business outcome.** Exercise a vested option once. Decrease the option balance and add issued shares without double counting ownership. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `recordEvent` with a valid ShareClass reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `recordEvent` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
