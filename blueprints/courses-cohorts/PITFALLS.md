# Courses and cohorts pitfalls

## A plausible result can still be wrong

A progress percentage can hide an unmet prerequisite. Check the exact mandatory set.

Reproduce before rollout. Replay the same lesson completion twice. A different missing lesson still blocks certification.

## Retries after a change

A retry of `enrollLearner` can return a newer Cohort than the reviewer saw. Bind `issueCertificate` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Certificate through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
