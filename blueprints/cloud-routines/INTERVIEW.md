# Cloud routines interview

Ask together and skip decisions already supplied.

1. Which tasks can leave the workspace? This sets the operating rule. Start with a read-only review in a disposable repository. Return findings and test evidence. Alternative — Allow a patch on a dedicated branch with a restricted runner. Ask separately for a merge or deployment.
2. Which source owns `key` for RoutineTask? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the task requester? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Lose the response after the provider accepts the task. An automatic retry must stop at reconciliation. A second requester cannot claim the receipt. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? A trigger supplies a launch receipt. Verify completion separately. Check provider access, cost controls and repository permissions before enabling a runner. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `authorizeRun` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
