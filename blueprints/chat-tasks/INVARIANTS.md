# Tasks from chat invariants

Run the [decision tests](code/current-report.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Chat membership changes after assignment. Avoid posting detailed results to an earlier group without rechecking visibility.

1. **Active attempt.** Pass `2,2,"a","a",false` to `currentReport` and expect `true`.
2. **Late attempt.** Pass `2,1,"a","a",false` to `currentReport` and expect `false`.
3. **Duplicate completion.** Pass `2,2,"a","a",true` to `currentReport` and expect `false`.
4. **Preserve the business outcome.** Reassign an unfinished task and deliver a late success from the old assignee. Keep the new attempt active. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `acceptReport` with a valid WorkItem reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `acceptReport` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
