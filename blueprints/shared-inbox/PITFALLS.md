# Shared inbox pitfalls

## A plausible result can still be wrong

Sending from a merged conversation can expose private mail to a group. Pin the destination to a verified thread and preview its audience.

Reproduce before rollout. Approve an email, receive a correction in chat and try to send. Require review of the changed deal timeline.

## Retries after a change

A retry of `ingestMessage` can return a newer Thread than the reviewer saw. Bind `claimReply` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Draft through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
