# Spend and approvals pitfalls

## A plausible result can still be wrong

Ignoring outstanding advances makes the budget look available twice. Include them until settled.

Reproduce before rollout. Submit two requests that fit individually but exceed the remaining budget together. Reserve only one.

## Retries after a change

A retry of `submitSpend` can return a newer Budget than the reviewer saw. Bind `approveSpend` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Evidence through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
