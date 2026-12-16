# Point-of-sale settlement pitfalls

## A plausible result can still be wrong

Treating card sales as drawer cash creates false shortages. Reconcile each tender independently.

Reproduce before rollout. Return an item from an earlier shift. Reverse the original brand share once and keep the earlier statement intact.

## Retries after a change

A retry of `loadShift` can return a newer RegisterShift than the reviewer saw. Bind `approveSettlement` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal BrandStatement through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
