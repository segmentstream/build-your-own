# Nonprofit fundraising pitfalls

## A plausible result can still be wrong

Household rollups can duplicate a gift. Keep one legal donor per receipt and separate recognition credits.

Reproduce before rollout. Record a partial installment. Increase cash only by the settled amount and leave the remaining pledge open.

## Retries after a change

A retry of `recordGift` can return a newer Campaign than the reviewer saw. Bind `allocateGift` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Allocation through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
