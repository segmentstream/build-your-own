# Booking and scheduling interview

Ask together and skip decisions already supplied.

1. Can appointments overlap? This sets the operating rule. One booking per resource. Treat the end as exclusive and add cleanup time to the busy interval. Alternative — Model group capacity with a locked seat counter. Keep deposits in a separate approved payment flow.
2. Which source owns `code` for Resource? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the scheduler? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Race two guests for the same room and different hosts. Exactly one confirms. A repeated move keeps the same booking. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Connect calendar and conferencing providers separately. Test daylight saving gaps and external write retries before going live. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `confirmSlot` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
