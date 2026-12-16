# Wholesale buyer portal interview

Ask together and skip decisions already supplied.

1. Which minimums apply? This sets the operating rule. Require full packs per SKU and one order minimum. Alternative — Allow approved sample quantities on a separate price list.
2. Which source owns `pair` for BuyerGrant? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the trade coordinator? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Switch companies in a second tab before checkout. Block the first basket from using the second company’s terms. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Verify credit terms with finance. Keep payment capture and inventory allocation separately controlled. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `submitBasket` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
