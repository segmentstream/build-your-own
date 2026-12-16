# Editorial CMS and changelog pitfalls

## A plausible result can still be wrong

A public search index can reveal draft titles. Generate it exclusively from released editions.

Reproduce before rollout. Schedule a post and save another draft before publication. Never expose unreviewed content.

## Retries after a change

A retry of `stagePage` can return a newer Page than the reviewer saw. Bind `publishPage` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Publication through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
