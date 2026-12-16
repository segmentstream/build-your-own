# Field service pitfalls

## A plausible result can still be wrong

Treating mobile retries as new parts inflates invoices. Key usage by visit and device event.

Reproduce before rollout. Two jobs fit on a calendar but travel makes the second late. Refuse the assignment.

## Retries after a change

A retry of `assignVisit` can return a newer WorkOrder than the reviewer saw. Bind `approveVisit` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal PartUse through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
