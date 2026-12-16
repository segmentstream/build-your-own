# Bank reconciliation interview

Ask together and skip decisions already supplied.

1. Which suggestions are safe to present? This sets the operating rule. Suggest only a unique exact match with a verified reference and currency. Alternative — Rank partial allocations for human review while enforcing remaining balances.
2. Which source owns `key` for Statement? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the reconciliation clerk? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Import both sides of an internal transfer. Clear the two bank legs without creating sales or expenses. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Use the existing bookkeeping journal and matching actions. An accountant should verify transfer fees and statement controls. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `confirmMatch` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
