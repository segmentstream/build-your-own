# Construction projects invariants

Run the [decision tests](code/committed.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. An RFI answer can be mistaken for authorization to spend. Require a distinct signed change order.

1. **Signed reduction.** Pass `100n,[[-10n,true],[20n,false]]` to `committed` and expect `90n`.
2. **Pending increase.** Pass `100n,[[50n,false]]` to `committed` and expect `100n`.
3. **Preserve the business outcome.** Attach a proposed change to a drawing. The committed total stays unchanged until approval. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `approveChange` with a valid Package reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `approveChange` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
