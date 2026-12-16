# Point-of-sale settlement interview

Ask together and skip decisions already supplied.

1. Who absorbs discounts? This sets the operating rule. Allocate line discounts to that line’s brand before the agreed split. Alternative — Apply a separately approved store subsidy and disclose it in the statement.
2. Which source owns `key` for RegisterShift? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the settlement clerk? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Return an item from an earlier shift. Reverse the original brand share once and keep the earlier statement intact. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Keep the payment terminal and acquirer reports. An accountant must verify fees, taxes and settlement terms. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `approveSettlement` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
