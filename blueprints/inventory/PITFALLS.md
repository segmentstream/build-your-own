# Inventory and purchasing pitfalls

## A plausible result can still be wrong

Counting ordered goods as physical stock creates false availability. Include them only in purchase planning.

Reproduce before rollout. Reserve the last units twice concurrently. Only one reservation succeeds and no movement disappears.

## Retries after a change

A retry of `reserveUnits` can return a newer StockLot than the reviewer saw. Bind `receiveStock` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal PurchaseLine through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
