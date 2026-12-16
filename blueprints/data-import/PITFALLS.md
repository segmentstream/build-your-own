# Data import kit pitfalls

## A plausible result can still be wrong

A row offset shifts when the source changes. Use a stable ordered cursor and immutable snapshot.

Reproduce before rollout. Crash after a committed batch and replay it. Keep one destination record per source identity and send no historical messages.

## Retries after a change

A retry of `planImport` can return a newer ImportRun than the reviewer saw. Bind `applyBatch` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Checkpoint through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
