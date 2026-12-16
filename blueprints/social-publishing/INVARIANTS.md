# Social publishing invariants

Run the [decision tests](code/pending.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A shared campaign status hides partial success. Display receipts per account and version.

1. **Only fresh placement.** Pass `["a","b","c"],["a"],["b"]` to `pending` and expect `["c"]`.
2. **Repeated destination.** Pass `["a","a"],[],[]` to `pending` and expect `["a"]`.
3. **Preserve the business outcome.** Publish to one channel and simulate a timeout on the second. Never repeat the first delivery. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `authorizePlacement` with a valid CampaignPost reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `authorizePlacement` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
