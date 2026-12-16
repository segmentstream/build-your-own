# Receivables follow-up pitfalls

## A plausible result can still be wrong

Payment feeds can lag the bank. Flag stale reconciliation dates and hold dispatch.

Reproduce before rollout. Apply a full payment after drafting. A queued reminder must stop.

## Retries after a change

A retry of `prepareReminder` can return a newer CollectionCase than the reviewer saw. Bind `releaseReminder` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Reminder through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
