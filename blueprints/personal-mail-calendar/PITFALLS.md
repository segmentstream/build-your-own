# Personal mail and calendar pitfalls

## A plausible result can still be wrong

A user-owned credential can still feed a shared answer. Check the destination before reading and again before rendering. Keep the digest out of shared memory, traces and analytics.

Reproduce before rollout. Connect two test members. Ask for the other inbox through a group bot and get no content. Disconnect one calendar and verify the combined digest stops for that member.

## Retries after a change

A retry of `requestBrief` can return a newer PersonalRequest than the reviewer saw. Bind `reviewDraft` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal ShareIntent through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
