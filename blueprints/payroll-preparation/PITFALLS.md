# Payroll preparation pitfalls

## A plausible result can still be wrong

Run-level access can expose everyone’s pay. Enforce access on each statement, attachment and export.

Reproduce before rollout. Open two workers’ statements under one run. Each worker can fetch only their own statement and no peer totals.

## Retries after a change

A retry of `collectInputs` can return a newer Employment than the reviewer saw. Bind `approveDraft` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal PayLine through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
