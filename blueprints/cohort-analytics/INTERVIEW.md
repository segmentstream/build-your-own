# Cohort and lifetime value analysis interview

Ask together and skip decisions already supplied.

1. How should refunds affect cohorts? This sets the operating rule. Restate the original purchase cohort while preserving the as-of cutoff. Alternative — Show a separate cash movement view by refund date.
2. Which source owns `source` for OrderFact? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the growth analyst? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Import a previously missing earlier order. Move the buyer and every repeat purchase to the earlier cohort. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? The example measures net sales per acquired buyer. Attribution, identity matching and margin require separate validation. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `publishCohort` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
