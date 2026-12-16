# Partner program invariants

Run the [decision tests](code/eligible.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Merging duplicate companies can turn a referral into self-credit. Repeat eligibility checks before payout.

1. **Valid introduction.** Pass `"a","b",2,1,5,4` to `eligible` and expect `true`.
2. **Self credit.** Pass `"a","a",2,1,5,4` to `eligible` and expect `false`.
3. **Expired agreement.** Pass `"a","b",2,1,5,5` to `eligible` and expect `false`.
4. **Preserve the business outcome.** Submit a referral for the partner’s own company and verify no reward accrues. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `confirmAttribution` with a valid PartnerAgreement reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `confirmAttribution` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
