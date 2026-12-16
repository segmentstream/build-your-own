# Contract revenue schedules pitfalls

## A plausible result can still be wrong

Recognizing an upfront payment immediately can overstate earned income. Keep separate dates for cash, billing and service.

Reproduce before rollout. Spread a non-divisible fee across three periods. The total must equal the original net price.

## Retries after a change

A retry of `planSchedule` can return a newer Contract than the reviewer saw. Bind `approveSchedule` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Allocation through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
