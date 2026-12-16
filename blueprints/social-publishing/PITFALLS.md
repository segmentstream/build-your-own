# Social publishing pitfalls

## A plausible result can still be wrong

A shared campaign status hides partial success. Display receipts per account and version.

Reproduce before rollout. Publish to one channel and simulate a timeout on the second. Never repeat the first delivery.

## Retries after a change

A retry of `planPlacement` can return a newer CampaignPost than the reviewer saw. Bind `authorizePlacement` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Delivery through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
