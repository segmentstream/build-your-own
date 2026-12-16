# Model evaluation pitfalls

## A plausible result can still be wrong

Comparing different fixture sets hides regressions. Pin the dataset digest and record each omitted case.

Reproduce before rollout. Drop a failing result from the candidate run. The incomplete set cannot win by average score.

## Retries after a change

A retry of `runSuite` can return a newer Suite than the reviewer saw. Bind `compareRuns` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Outcome through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
