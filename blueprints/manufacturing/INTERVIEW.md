# Light manufacturing interview

Ask together and skip decisions already supplied.

1. Can a recipe run in fractions? This sets the operating rule. Plan complete batches and show excess output. Alternative — Scale measured components with an explicit rounding rule per unit.
2. Which source owns `revision` for Recipe? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the production planner? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Change the recipe after picking components. Preserve the old requirements and lot trace for the running batch. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Verify real yields and operational quality controls separately. Have finance review cost allocation. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `completeBatch` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
