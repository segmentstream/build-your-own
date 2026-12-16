# Cohort and lifetime value analysis pitfalls

## A plausible result can still be wrong

Comparing young and mature cohorts at different ages biases retention. Align observation windows and mark immature cells.

Reproduce before rollout. Import a previously missing earlier order. Move the buyer and every repeat purchase to the earlier cohort.

## Retries after a change

A retry of `stageOrders` can return a newer OrderFact than the reviewer saw. Bind `publishCohort` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal CohortSnapshot through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
