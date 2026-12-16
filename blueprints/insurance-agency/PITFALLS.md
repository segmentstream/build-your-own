# Insurance agency operations pitfalls

## A plausible result can still be wrong

A sent proposal can be mistaken for active coverage. Distinguish offered, accepted and confirmed terms.

Reproduce before rollout. Receive a quote for an expiring term. Keep the renewal outstanding until binding evidence is reviewed.

## Retries after a change

A retry of `prepareRenewal` can return a newer PolicyTerm than the reviewer saw. Bind `recordResponse` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal ClaimFollowup through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
