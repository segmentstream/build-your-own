# Real estate brokerage pitfalls

## A plausible result can still be wrong

A shared deal timeline can leak another offer. Enforce offer-level permissions on search, exports and messages.

Reproduce before rollout. Withdraw a listing while an offer is queued. Block presentation and exclude competing buyer details.

## Retries after a change

A retry of `scheduleShowing` can return a newer Listing than the reviewer saw. Bind `presentOffer` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Offer through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
