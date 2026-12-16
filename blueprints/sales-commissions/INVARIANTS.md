# Sales commissions invariants

Run the [decision tests](code/adjustment.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Rounding each partial payment separately drifts from lifetime earnings. Compute cumulative minor units before subtracting prior credit.

1. **First earning.** Pass `1000n,500n,0n` to `adjustment` and expect `50n`.
2. **Partial refund.** Pass `600n,500n,50n` to `adjustment` and expect `-20n`.
3. **Replay.** Pass `600n,500n,30n` to `adjustment` and expect `0n`.
4. **Preserve the business outcome.** Refund a sale after the seller changes teams. Reverse the original split exactly once. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `approveStatement` with a valid Plan reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `approveStatement` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
