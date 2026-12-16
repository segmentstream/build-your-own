# Projects and billable time pitfalls

## A plausible result can still be wrong

Applying the full retainer per invoice underbills overages. Track cumulative approved minutes by period.

Reproduce before rollout. Invoice two batches in the same period. Consume included minutes once across both batches.

## Retries after a change

A retry of `logTime` can return a newer Project than the reviewer saw. Bind `approveTime` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal InvoiceLink through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
