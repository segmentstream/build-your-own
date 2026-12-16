# Insurance agency operations interview

Ask together and skip decisions already supplied.

1. When should renewal work begin? This sets the operating rule. Use a reviewed lead time per product line. Alternative — Derive earlier deadlines from carrier notice requirements and business calendars.
2. Which source owns `key` for PolicyTerm? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the renewal coordinator? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Receive a quote for an expiring term. Keep the renewal outstanding until binding evidence is reviewed. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Licensed professionals must decide coverage and claims. Keep underwriting and carrier submissions external. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `recordResponse` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
