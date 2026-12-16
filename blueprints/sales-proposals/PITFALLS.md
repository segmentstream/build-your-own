# Sales proposals pitfalls

## A plausible result can still be wrong

A rounded display total can hide a changed unit rate. Compare line identities, tax treatment and exact amounts before release.

Reproduce before rollout. Change a rate after PDF generation. The old bytes must never be sent as a new offer.

## Retries after a change

A retry of `prepareQuote` can return a newer Proposal than the reviewer saw. Bind `approveQuote` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal QuoteFile through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
