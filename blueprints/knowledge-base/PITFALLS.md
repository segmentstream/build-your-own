# Knowledge base pitfalls

## A plausible result can still be wrong

Filtering only the final link still leaks restricted paragraphs. Filter before retrieval and before output.

Reproduce before rollout. Withdraw one source after indexing. No cached snippet from it may appear in the next answer.

## Retries after a change

A retry of `indexEdition` can return a newer Article than the reviewer saw. Bind `publishEdition` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Citation through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
