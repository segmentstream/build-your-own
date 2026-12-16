# Payroll preparation invariants

Run the [decision tests](code/net-draft.test.ts) at M1. Repeat them at the action boundary with server-derived inputs. They guard this workflow against the following failure. Run-level access can expose everyone’s pay. Enforce access on each statement, attachment and export.

1. **Supplied deductions.** Pass `100n,[20n,5n]` to `netDraft` and expect `75n`.
2. **Exception requires review.** Pass `100n,[110n]` to `netDraft` and expect `null`.
3. **Preserve the business outcome.** Open two workers’ statements under one run. Each worker can fetch only their own statement and no peer totals. Exercise the sequence with local doubles and inspect the saved records.
4. **Scope survives direct access.** Call `approveDraft` with a valid Employment reference from a different account. Expect rejection and no receipt. Repeat through a direct URL at M2.
5. **Retries cannot repeat a decision.** Call `approveDraft` twice for the same approved intent. Observe one outcome. Reuse its key with changed input and expect a conflict.
6. **A stale preview carries no authority.** Change the source revision before review. Expect a new preview and no external effect.

See [testing](../../docs/testing.md) for the project harness. At M2 inspect the queue and history as each role. Validate any provider boundary in a sandbox before a live pilot.
