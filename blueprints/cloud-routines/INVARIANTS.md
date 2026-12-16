# Cloud routines invariants

Run the [decision tests](code/next-step.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A workflow retry can start a second paid session. Commit a single launch claim before calling the provider. Treat timeouts and crashes after reservation as uncertain.

1. **Confirmed scope.** Pass `"ready","one","one","first","first"` to `nextStep` and expect `"reserve"`.
2. **Changed scope.** Pass `"ready","one","one","new","old"` to `nextStep` and expect `"review"`.
3. **Concurrent request.** Pass `"reserved","one","one","a","a"` to `nextStep` and expect `"reconcile"`.
4. **Timeout blocks replay.** Pass `"unknown","one","one","a","a"` to `nextStep` and expect `"reconcile"`.
5. **Receipt is enough to stop launches.** Pass `"accepted","one","one","a","a"` to `nextStep` and expect `"show-status"`.
6. **Another member cannot resume.** Pass `"ready","one","two","a","a"` to `nextStep` and expect `"deny"`.
7. **Preserve the business outcome.** Lose the response after the provider accepts the task. An automatic retry must stop at reconciliation. A second requester cannot claim the receipt. Exercise the sequence with local doubles and inspect the saved records.
8. **Scope survives direct access.** Call `authorizeRun` with a valid RoutineTask reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
9. **Retries cannot repeat a decision.** Call `authorizeRun` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
10. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
