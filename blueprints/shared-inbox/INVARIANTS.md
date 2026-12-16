# Shared inbox invariants

Run the [decision tests](code/may-claim.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Sending from a merged conversation can expose private mail to a group. Pin the destination to a verified thread and preview its audience.

1. **Owner can claim current draft.** Pass `"rep","rep",2,2,"mail","mail"` to `mayClaim` and expect `true`.
2. **Transfer invalidates owner.** Pass `"rep","peer",2,2,"mail","mail"` to `mayClaim` and expect `false`.
3. **Cross-channel change.** Pass `"rep","rep",2,3,"mail","mail"` to `mayClaim` and expect `false`.
4. **Recipient changed.** Pass `"rep","rep",2,2,"group","mail"` to `mayClaim` and expect `false`.
5. **Preserve the business outcome.** Approve an email, receive a correction in chat and try to send. Require review of the changed deal timeline. Exercise the sequence with local doubles and inspect the saved records.
6. **Scope survives direct access.** Call `claimReply` with a valid Thread reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
7. **Retries cannot repeat a decision.** Call `claimReply` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
8. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
