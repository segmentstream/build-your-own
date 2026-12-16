# Insurance agency operations invariants

Run the [decision tests](code/renewal.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A sent proposal can be mistaken for active coverage. Distinguish offered, accepted and confirmed terms.

1. **Lead boundary.** Pass `30,30,false` to `renewal` and expect `"prepare"`.
2. **Unconfirmed expiry.** Pass `-1,30,false` to `renewal` and expect `"urgent-review"`.
3. **Preserve the business outcome.** Receive a quote for an expiring term. Keep the renewal outstanding until binding evidence is reviewed. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `recordResponse` with a valid PolicyTerm reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `recordResponse` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
