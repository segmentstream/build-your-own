# Support desk pitfalls

## A plausible result can still be wrong

Marking an issue done closes unresolved requests. Keep engineering status separate and hide other reporters and internal notes even in search.

Reproduce before rollout. Link two tickets to one issue. Confirm one fix and reopen the other. Only the second returns to the queue.

## Retries after a change

A retry of `openTicket` can return a newer Ticket than the reviewer saw. Bind `linkIssue` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Reply through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
