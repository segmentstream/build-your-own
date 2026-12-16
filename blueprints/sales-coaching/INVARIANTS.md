# Sales coaching invariants

Run the [decision tests](code/qualifies.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Showing model names biases reviewers. Shuffle blind labels and preserve the hidden pairing.

1. **Mandatory criterion passes.** Pass `[4,5],[0]` to `qualifies` and expect `true`.
2. **High average hides a miss.** Pass `[3,5,5],[0]` to `qualifies` and expect `false`.
3. **Preserve the business outcome.** Fail the accuracy criterion while improving tone. Block promotion of the variant. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `acceptLesson` with a valid Scenario reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `acceptLesson` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
