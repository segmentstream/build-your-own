# Materials library pitfalls

## A plausible result can still be wrong

A thumbnail hides physical scale. Store source units and verify dimensions against a trusted specification.

Reproduce before rollout. Rotate a rectangular piece by a quarter turn. Reject it when the depth exceeds the remaining space.

## Retries after a change

A retry of `registerVariant` can return a newer Material than the reviewer saw. Bind `selectVariant` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Placement through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
