# Sales coaching pitfalls

## A plausible result can still be wrong

Showing model names biases reviewers. Shuffle blind labels and preserve the hidden pairing.

Reproduce before rollout. Fail the accuracy criterion while improving tone. Block promotion of the variant.

## Retries after a change

A retry of `startRound` can return a newer Scenario than the reviewer saw. Bind `acceptLesson` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Mark through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
