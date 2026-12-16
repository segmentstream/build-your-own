# Shared inbox interview

Ask together and skip decisions already supplied.

1. Which conversations belong together? This sets the operating rule. Link verified contacts to a deal while keeping each channel thread intact. Alternative — Show a combined timeline only after a person confirms the shared identity and audience.
2. Which source owns `channelKey` for Thread? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the inbox operator? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Approve an email, receive a correction in chat and try to send. Require review of the changed deal timeline. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Use provider adapters for delivery and consent checks. Test actual channel identities and message ordering. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `claimReply` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
