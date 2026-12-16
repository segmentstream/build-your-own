# Model evaluation invariants

Run the [decision tests](code/regressions.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Comparing different fixture sets hides regressions. Pin the dataset digest and record each omitted case.

1. **Preserved behavior.** Pass `new Map([["a",true]]),new Map([["a",true]])` to `regressions` and expect `[]`.
2. **Missing and regressed.** Pass `new Map([["a",true],["b",true]]),new Map([["b",false]])` to `regressions` and expect `["a","b"]`.
3. **Preserve the business outcome.** Drop a failing result from the candidate run. The incomplete set cannot win by average score. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `compareRuns` with a valid Suite reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `compareRuns` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
