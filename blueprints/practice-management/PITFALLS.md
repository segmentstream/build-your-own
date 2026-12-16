# Practice scheduling and packages pitfalls

## A plausible result can still be wrong

A calendar description can reveal sensitive information. Use opaque references and keep reminders generic.

Reproduce before rollout. Attempt two simultaneous holds against the last credit. At most one can commit.

## Retries after a change

A retry of `reserveVisit` can return a newer PackagePass than the reviewer saw. Bind `completeVisit` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Eligibility through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
