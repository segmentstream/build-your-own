# Product feedback invariants

Run the [decision tests](code/supporters.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Publishing raw suggestions exposes contextual details. Write a separate curated public summary.

1. **Shared supporter.** Pass `["a","b"],["b","c"]` to `supporters` and expect `3`.
2. **Anonymous entries excluded.** Pass `[""],[]` to `supporters` and expect `0`.
3. **Preserve the business outcome.** Merge two topics with a common supporter. The resulting topic counts that supporter once. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `mergeTopics` with a valid Suggestion reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `mergeTopics` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
