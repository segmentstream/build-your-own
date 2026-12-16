# Time and attendance interview

Ask together and skip decisions already supplied.

1. How do shifts span midnight? This sets the operating rule. Use elapsed minutes between UTC instants and report by the local start date. Alternative — Split at local midnight for reporting and verify total elapsed time across offset changes.
2. Which source owns `slot` for Shift? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the shift coordinator? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. End a shift after midnight across a clock change. Match actual elapsed minutes less breaks. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Have a local specialist review overtime, breaks and record retention. This produces reviewed time inputs only. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `approveTime` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
