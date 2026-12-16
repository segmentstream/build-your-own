# Digital product delivery invariants

Run the [decision tests](code/download.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Long-lived direct file URLs bypass entitlement checks. Reauthorize each download through the app.

1. **Paid buyer.** Pass `"a","a","paid",1,3` to `download` and expect `true`.
2. **Refund overrides expiry.** Pass `"a","a","refunded",1,3` to `download` and expect `false`.
3. **Another buyer.** Pass `"a","b","paid",1,3` to `download` and expect `false`.
4. **Preserve the business outcome.** Replay a valid download request after refund. Reject it even before the original link expires. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `issueDownload` with a valid ProductEdition reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `issueDownload` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
