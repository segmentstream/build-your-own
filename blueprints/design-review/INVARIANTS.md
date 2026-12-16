# Visual review and delivery invariants

Run the [decision tests](code/signed-off.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. An annotation can point to a different object after cropping. Anchor coordinates to an exact image and dimensions.

1. **Matched edition.** Pass `["a"],new Map([["a","new"]]),"new",0` to `signedOff` and expect `true`.
2. **Prior edition.** Pass `["a"],new Map([["a","old"]]),"new",0` to `signedOff` and expect `false`.
3. **Empty panel.** Pass `[],new Map(),"new",0` to `signedOff` and expect `false`.
4. **Preserve the business outcome.** Receive a late render after the camera moves. Keep it in history without replacing the current preview. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `releaseRender` with a valid Study reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `releaseRender` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
