# Payroll preparation interview

Ask together and skip decisions already supplied.

1. Which pay items are included? This sets the operating rule. Import reviewed gross pay and supplied deductions in one currency. Alternative — Add jurisdiction-specific rules through a separately verified payroll provider.
2. Which source owns `reference` for Employment? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the payroll preparer? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Open two workers’ statements under one run. Each worker can fetch only their own statement and no peer totals. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? A payroll specialist must validate statutory calculations, filings and payments. The example checks arithmetic only. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `approveDraft` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
