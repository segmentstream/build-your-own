# Incident response interview

Ask together and skip decisions already supplied.

1. Which alerts should page someone? This sets the operating rule. Route new episodes to a human triage queue and collapse repeats within the same service. Alternative — Use a reviewed on-call rotation for urgent signals with a tested fallback if delivery fails.
2. Which source owns `sourceKey` for Signal? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the responder? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Replay an old healthy event after a newer failure. Keep the incident open and preserve the escalation deadline. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Keep monitoring and reliable paging infrastructure. Drill delayed events and provider outages before relying on automation. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `resolveIncident` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
