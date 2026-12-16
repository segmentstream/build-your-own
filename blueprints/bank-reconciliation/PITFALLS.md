# Bank reconciliation pitfalls

## A plausible result can still be wrong

Blindly pairing equal amounts can hide unrelated transactions. Check account ownership, direction, reference and date.

Reproduce before rollout. Import both sides of an internal transfer. Clear the two bank legs without creating sales or expenses.

## Retries after a change

A retry of `stageStatement` can return a newer Statement than the reviewer saw. Bind `confirmMatch` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Match through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
