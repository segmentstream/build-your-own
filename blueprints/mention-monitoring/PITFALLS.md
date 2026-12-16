# Mention monitoring pitfalls

## A plausible result can still be wrong

Grouping by text collapses distinct conversations. Preserve source identities even for identical copy.

Reproduce before rollout. Receive one post through two keyword watches. Create one review with two match reasons.

## Retries after a change

A retry of `captureMention` can return a newer Watch than the reviewer saw. Bind `triageMention` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Disposition through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
