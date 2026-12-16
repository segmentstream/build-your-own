# Cloud cost allocation pitfalls

## A plausible result can still be wrong

Excluding untagged resources artificially raises margin. Publish residual costs alongside allocated totals.

Reproduce before rollout. Load a charge with no measured usage. Preserve the entire amount as unallocated.

## Retries after a change

A retry of `importCharges` can return a newer Charge than the reviewer saw. Bind `approveAllocation` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal CostShare through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
