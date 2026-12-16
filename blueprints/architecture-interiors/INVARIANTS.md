# Architecture and interiors invariants

Run the [decision tests](code/can-issue.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A view labelled latest can mix old dimensions with a new model. Compare immutable editions even when filenames match.

1. **All inputs match.** Pass `["model","oak","sheet"], ["model","oak","sheet"], true, true` to `canIssue` and expect `true`.
2. **New finish requires review.** Pass `["model","oak","sheet"], ["model","ash","sheet"], true, true` to `canIssue` and expect `false`.
3. **A revised model invalidates the set.** Pass `["a","oak","sheet"], ["b","oak","sheet"], true, true` to `canIssue` and expect `false`.
4. **Permission was withdrawn.** Pass `["a","b","c"], ["a","b","c"], true, false` to `canIssue` and expect `false`.
5. **No redistribution license.** Pass `["a","b","c"], ["a","b","c"], false, true` to `canIssue` and expect `false`.
6. **Preserve the business outcome.** Approve one finish and change only the chair placement. Keep the old PDF in history and block the new package until review. Exercise the sequence with local doubles and inspect the saved records.
7. **Scope survives direct access.** Call `issueSet` with a valid DesignProject reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
8. **Retries cannot repeat a decision.** Call `issueSet` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
9. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
