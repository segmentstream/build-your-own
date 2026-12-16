# Incident response invariants

Run the [decision tests](code/escalate.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Identical messages can describe different services. Include environment and service in grouping and give each recurrence a fresh episode.

1. **Deadline reached.** Pass `10,10,"open",2,[1]` to `escalate` and expect `true`.
2. **Duplicate wake.** Pass `11,10,"open",2,[1,2]` to `escalate` and expect `false`.
3. **Acknowledgement cancels page.** Pass `11,10,"acknowledged",2,[]` to `escalate` and expect `false`.
4. **Preserve the business outcome.** Replay an old healthy event after a newer failure. Keep the incident open and preserve the escalation deadline. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `resolveIncident` with a valid Signal reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `resolveIncident` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
