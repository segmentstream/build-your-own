# Cloud cost allocation interview

Ask together and skip decisions already supplied.

1. Where should shared costs go? This sets the operating rule. Weight by metered units and leave zero-usage pools unallocated. Alternative — Use documented cost-center percentages with effective dates.
2. Which source owns `line` for Charge? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the cost analyst? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Load a charge with no measured usage. Preserve the entire amount as unallocated. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Validate metering and accounting policy separately. Billing exports and anomaly alerts require integrations. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `approveAllocation` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
