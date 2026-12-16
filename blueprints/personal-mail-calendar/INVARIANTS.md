# Personal mail and calendar invariants

Run the [decision tests](code/can-brief.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. A user-owned credential can still feed a shared answer. Check the destination before reading and again before rendering. Keep the digest out of shared memory, traces and analytics.

1. **Interactive private request.** Pass `"one","one","private",[true,true],false,[false,false]` to `canBrief` and expect `true`.
2. **Two background grants.** Pass `"one","one","private",[true,true],true,[true,true]` to `canBrief` and expect `true`.
3. **Wrong recipient.** Pass `"one","two","private",[true,true],false,[true,true]` to `canBrief` and expect `false`.
4. **Group request.** Pass `"one","one","group",[true,true],false,[true,true]` to `canBrief` and expect `false`.
5. **Missing calendar.** Pass `"one","one","private",[true,false],false,[true,true]` to `canBrief` and expect `false`.
6. **One background grant.** Pass `"one","one","private",[true,true],true,[true,false]` to `canBrief` and expect `false`.
7. **Preserve the business outcome.** Connect two test members. Ask for the other inbox through a group bot and get no content. Disconnect one calendar and verify the combined digest stops for that member. Exercise the sequence with local doubles and inspect the saved records.
8. **Scope survives direct access.** Call `reviewDraft` with a valid PersonalRequest reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
9. **Retries cannot repeat a decision.** Call `reviewDraft` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
10. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
