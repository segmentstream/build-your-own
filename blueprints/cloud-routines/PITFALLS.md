# Cloud routines pitfalls

## A plausible result can still be wrong

A workflow retry can start a second paid session. Commit a single launch claim before calling the provider. Treat timeouts and crashes after reservation as uncertain.

Reproduce before rollout. Lose the response after the provider accepts the task. An automatic retry must stop at reconciliation. A second requester cannot claim the receipt.

## Retries after a change

A retry of `prepareRun` can return a newer RoutineTask than the reviewer saw. Bind `authorizeRun` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Result through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
