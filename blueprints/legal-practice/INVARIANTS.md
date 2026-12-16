# Legal practice intake invariants

Run the [decision tests](code/clearance.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Even a search suggestion can reveal another client. Return a generic review state to intake staff.

1. **Current clearance.** Pass `"a","a",0,true` to `clearance` and expect `true`.
2. **New party.** Pass `"a","b",0,true` to `clearance` and expect `false`.
3. **Preserve the business outcome.** Clear a matter and then add an adverse party. Block opening until the expanded roster is checked. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `openMatter` with a valid Matter reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `openMatter` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
