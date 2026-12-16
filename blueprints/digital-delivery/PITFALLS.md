# Digital product delivery pitfalls

## A plausible result can still be wrong

Long-lived direct file URLs bypass entitlement checks. Reauthorize each download through the app.

Reproduce before rollout. Replay a valid download request after refund. Reject it even before the original link expires.

## Retries after a change

A retry of `recordPurchase` can return a newer ProductEdition than the reviewer saw. Bind `issueDownload` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Download through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
