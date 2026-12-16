# Lead qualification and routing invariants

Run the [decision tests](code/route.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Selecting the first matching rule hides conflicts. Compare all rules at the winning priority.

1. **Existing owner.** Pass `"a",[["b",2]]` to `route` and expect `"a"`.
2. **Ambiguous territory.** Pass `null,[["a",2],["b",2]]` to `route` and expect `null`.
3. **Winning priority.** Pass `null,[["a",1],["b",2]]` to `route` and expect `"b"`.
4. **Preserve the business outcome.** Send the same lead through a form and chat. Existing ownership survives both arrivals. Exercise the sequence with local doubles and inspect the saved records.
5. **Scope survives direct access.** Call `assignLead` with a valid RoutingRule reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
6. **Retries cannot repeat a decision.** Call `assignLead` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
7. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
