# Wholesale buyer portal invariants

Run the [decision tests](code/valid-packs.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Caching by SKU alone exposes negotiated prices. Include company and term edition and prevent shared caching.

1. **Whole packs.** Pass `[[12n,6n],[10n,5n]]` to `validPacks` and expect `true`.
2. **Partial pack.** Pass `[[11n,6n]]` to `validPacks` and expect `false`.
3. **Preserve the business outcome.** Switch companies in a second tab before checkout. Block the first basket from using the second company’s terms. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `submitBasket` with a valid BuyerGrant reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `submitBasket` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
