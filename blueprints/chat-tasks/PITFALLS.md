# Tasks from chat pitfalls

## A plausible result can still be wrong

Chat membership changes after assignment. Avoid posting detailed results to an earlier group without rechecking visibility.

Reproduce before rollout. Reassign an unfinished task and deliver a late success from the old assignee. Keep the new attempt active.

## Retries after a change

A retry of `captureTask` can return a newer WorkItem than the reviewer saw. Bind `acceptReport` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal WorkReport through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
