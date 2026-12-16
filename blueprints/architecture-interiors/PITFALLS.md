# Architecture and interiors pitfalls

## A plausible result can still be wrong

A view labelled latest can mix old dimensions with a new model. Compare immutable editions even when filenames match.

Reproduce before rollout. Approve one finish and change only the chair placement. Keep the old PDF in history and block the new package until review.

## Retries after a change

A retry of `importRevision` can return a newer DesignProject than the reviewer saw. Bind `issueSet` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Drawing through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
