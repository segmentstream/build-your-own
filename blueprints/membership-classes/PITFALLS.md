# Membership and classes pitfalls

## A plausible result can still be wrong

A cached roster can admit a suspended account. Recheck at entry and when rendering private materials.

Reproduce before rollout. Freeze the first waiting pass before a seat opens. Offer the seat to the next eligible member.

## Retries after a change

A retry of `reviewApplication` can return a newer Application than the reviewer saw. Bind `assignSeat` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Seat through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
