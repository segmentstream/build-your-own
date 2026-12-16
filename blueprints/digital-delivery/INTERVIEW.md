# Digital product delivery interview

Ask together and skip decisions already supplied.

1. Which edition does a purchase include? This sets the operating rule. Pin the purchased version and keep private copies isolated by buyer. Alternative — Grant updates within an explicit maintenance window and record each edition issued.
2. Which source owns `code` for ProductEdition? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the fulfillment operator? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Replay a valid download request after refund. Reject it even before the original link expires. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Payment verification, tax and content licensing require specialist review. Delivered copies cannot be recalled. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `issueDownload` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
