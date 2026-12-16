# Catalog and orders pitfalls

## A plausible result can still be wrong

Resolving orders through the current catalog changes historical statements. Keep immutable line snapshots.

Reproduce before rollout. Change the catalog price after order confirmation. Historical totals stay fixed and another buyer cannot open the order.

## Retries after a change

A retry of `buildCart` can return a newer Product than the reviewer saw. Bind `acceptOrder` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal OrderLine through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
