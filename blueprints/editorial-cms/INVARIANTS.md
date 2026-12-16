# Editorial CMS and changelog invariants

Run the [decision tests](code/visible.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A public search index can reveal draft titles. Generate it exclusively from released editions.

1. **Draft skipped.** Pass `5,[{id:"a",start:1,approved:true},{id:"b",start:2,approved:false}]` to `visible` and expect `"a"`.
2. **Future release hidden.** Pass `5,[{id:"a",start:6,approved:true}]` to `visible` and expect `null`.
3. **Preserve the business outcome.** Schedule a post and save another draft before publication. Never expose unreviewed content. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `publishPage` with a valid Page reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `publishPage` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
