# Mention monitoring invariants

Run the [decision tests](code/unseen.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Grouping by text collapses distinct conversations. Preserve source identities even for identical copy.

1. **New source with same local key.** Pass `[["a","1"],["b","1"]],[["a","1"]]` to `unseen` and expect `[["b","1"]]`.
2. **Two watches.** Pass `[["a","1"],["a","1"]],[]` to `unseen` and expect `[["a","1"]]`.
3. **Preserve the business outcome.** Receive one post through two keyword watches. Create one review with two match reasons. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `triageMention` with a valid Watch reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `triageMention` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
