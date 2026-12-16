# Property management invariants

Run the [decision tests](code/overlap.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Unit-based access can expose a previous resident’s requests. Bind tenant views to lease identity and dates.

1. **Turnover day.** Pass `1,5,5,9` to `overlap` and expect `false`.
2. **Conflicting leases.** Pass `1,6,5,9` to `overlap` and expect `true`.
3. **Preserve the business outcome.** Start a new lease on the previous lease’s exclusive end day. Keep past tenant records inaccessible to the new tenant. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `closeStatement` with a valid Unit reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `closeStatement` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
