# Supplier bill intake invariants

Run the [decision tests](code/classify.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A forwarded invoice can contain fraudulent bank instructions. Require independent vendor verification for bank changes.

1. **New bill.** Pass `false,false,false` to `classify` and expect `"candidate"`.
2. **Second scan.** Pass `false,true,true` to `classify` and expect `"compare-copies"`.
3. **Altered total.** Pass `false,true,false` to `classify` and expect `"investigate"`.
4. **Preserve the business outcome.** Upload a scan and a PDF of the same bill. Route the second to review even when file digests differ. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `acceptBill` with a valid Intake reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `acceptBill` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
