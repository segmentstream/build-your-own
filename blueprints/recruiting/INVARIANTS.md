# Recruiting invariants

Run the [decision tests](code/ready-for-debrief.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Copying candidate fields into a calendar invites wider access. Share a time and a permission-checked reference only.

1. **Panel ready.** Pass `["a","b"],["a","b"]` to `readyForDebrief` and expect `true`.
2. **Duplicate card.** Pass `["a","b"],["a","a"]` to `readyForDebrief` and expect `false`.
3. **Preserve the business outcome.** Submit two versions of one interviewer’s card. Withhold peer feedback until the other interviewer submits. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `openDebrief` with a valid Opening reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `openDebrief` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
