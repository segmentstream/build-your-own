# Restaurant operations interview

Ask together and skip decisions already supplied.

1. When does inventory move? This sets the operating rule. Reserve on send and consume on preparation. Alternative — Use a reviewed end-of-shift depletion batch with separate waste entries.
2. Which source owns `code` for MenuItem? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the service lead? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Cancel one prepared and one untouched dish. Release only the untouched ingredients and record waste for the other. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Keep terminal integration and food safety procedures separate. Verify gratuity and tax rules with specialists. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `finishTicket` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
