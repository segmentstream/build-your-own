# Partner program pitfalls

## A plausible result can still be wrong

Merging duplicate companies can turn a referral into self-credit. Repeat eligibility checks before payout.

Reproduce before rollout. Submit a referral for the partner’s own company and verify no reward accrues.

## Retries after a change

A retry of `registerReferral` can return a newer PartnerAgreement than the reviewer saw. Bind `confirmAttribution` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Reward through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
