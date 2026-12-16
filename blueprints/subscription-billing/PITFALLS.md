# Subscription billing pitfalls

## A plausible result can still be wrong

Using the latest plan price to recompute history changes credits. Preserve both price editions.

Reproduce before rollout. Replay a mid-period downgrade. The same credit appears once and the original invoice stays intact.

## Retries after a change

A retry of `scheduleChange` can return a newer PlanRate than the reviewer saw. Bind `approveProration` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Change through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
