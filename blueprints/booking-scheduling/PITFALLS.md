# Booking and scheduling pitfalls

## A plausible result can still be wrong

A calendar free/busy response can go stale between display and commit. Recheck under a shared lock and reconcile external conflicts.

Reproduce before rollout. Race two guests for the same room and different hosts. Exactly one confirms. A repeated move keeps the same booking.

## Retries after a change

A retry of `holdSlot` can return a newer Resource than the reviewer saw. Bind `confirmSlot` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Hold through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
