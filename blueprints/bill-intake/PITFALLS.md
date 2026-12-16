# Supplier bill intake pitfalls

## A plausible result can still be wrong

A forwarded invoice can contain fraudulent bank instructions. Require independent vendor verification for bank changes.

Reproduce before rollout. Upload a scan and a PDF of the same bill. Route the second to review even when file digests differ.

## Retries after a change

A retry of `extractBill` can return a newer Intake than the reviewer saw. Bind `acceptBill` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal BillCandidate through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
