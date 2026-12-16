# Data import kit interview

Ask together and skip decisions already supplied.

1. How should concurrent edits be handled? This sets the operating rule. Freeze writes at a documented high-water mark. Alternative — Replay a bounded delta stream with source versions and a final parity check.
2. Which source owns `batch` for ImportRun? Use a local key for manual entry. For imports, include the origin and reconcile changed versions.
3. Who works as the migration operator? Default to one assigned member. A shared queue needs explicit membership and a claim before editing.
4. What constitutes a successful handoff? Start with this check. Crash after a committed batch and replay it. Keep one destination record per source identity and send no historical messages. Add any required evidence to the decision screen.
5. What should happen when the input changes? Start with a new review. For reversible drafts allow replacement while retaining history.
6. Where should exceptions go? Default to the original reviewer. A duty rotation requires a deadline and a backup owner.
7. Which system should remain authoritative? Design adapters per source and rehearse rollback. Keep private exports outside version control and test on generated fixtures. Start with a local simulation until that boundary is settled.
8. Who may inspect the source and the result? Require a human access decision. Keep both restricted until then.
9. Who can authorize `applyBatch` and any resulting message, payment, signature or publication? Require an explicit decision for each effect. Keep dispatch disabled until approved.
10. Which records can be deleted and when? Agree retention, holds and deletion authority first. Keep the pilot synthetic until resolved.
