# Knowledge base invariants

Run the [decision tests](code/can-cite.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Filtering only the final link still leaks restricted paragraphs. Filter before retrieval and before output.

1. **All sources visible.** Pass `["a"],new Set(["a"]),new Set()` to `canCite` and expect `true`.
2. **Mixed visibility.** Pass `["a","b"],new Set(["a"]),new Set()` to `canCite` and expect `false`.
3. **Withdrawal.** Pass `["a"],new Set(["a"]),new Set(["a"])` to `canCite` and expect `false`.
4. **Preserve the business outcome.** Withdraw one source after indexing. No cached snippet from it may appear in the next answer. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `publishEdition` with a valid Article reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `publishEdition` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
