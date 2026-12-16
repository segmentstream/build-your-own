# Materials library invariants

Run the [decision tests](code/fits.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A thumbnail hides physical scale. Store source units and verify dimensions against a trusted specification.

1. **Quarter turn fits.** Pass `80,120,120,90,true` to `fits` and expect `true`.
2. **Original orientation exceeds depth.** Pass `80,120,120,90,false` to `fits` and expect `false`.
3. **Preserve the business outcome.** Rotate a rectangular piece by a quarter turn. Reject it when the depth exceeds the remaining space. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `selectVariant` with a valid Material reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `selectVariant` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
