# Hotel and short-stay operations pitfalls

## A plausible result can still be wrong

Counting elapsed hours breaks local night totals around clock changes. Use property-local date ordinals.

Reproduce before rollout. A middle night is unavailable. Refuse the full stay and release every tentative night.

## Retries after a change

A retry of `holdStay` can return a newer Room than the reviewer saw. Bind `checkIn` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal RoomNight through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
