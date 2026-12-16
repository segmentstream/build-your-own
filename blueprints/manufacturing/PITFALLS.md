# Light manufacturing pitfalls

## A plausible result can still be wrong

Rounding component demand down can leave the final batch incomplete. Round batch count before expanding materials.

Reproduce before rollout. Change the recipe after picking components. Preserve the old requirements and lot trace for the running batch.

## Retries after a change

A retry of `planBatch` can return a newer Recipe than the reviewer saw. Bind `completeBatch` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Consumption through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
