# Data import kit choices

## How should concurrent edits be handled?

**Default.** Freeze writes at a documented high-water mark.

**Alternative.** Replay a bounded delta stream with source versions and a final parity check.

Repeat this scenario with the chosen rule and record the expected difference in the project tests. Crash after a committed batch and replay it. Keep one destination record per source identity and send no historical messages.

## Intake

Start with one reviewed source for ImportRun. When two tools feed the same process, namespace `batch` by origin and require a confirmed mapping before merging records. Keep ambiguous matches out of `applyBatch`.

## Rollout

Begin with an internal preview. Run against a second system only after the owner has agreed how to compare outcomes and which system can write. Design adapters per source and rehearse rollback. Keep private exports outside version control and test on generated fixtures.
