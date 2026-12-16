# Incident response pitfalls

## A plausible result can still be wrong

Identical messages can describe different services. Include environment and service in grouping and give each recurrence a fresh episode.

Reproduce before rollout. Replay an old healthy event after a newer failure. Keep the incident open and preserve the escalation deadline.

## Retries after a change

A retry of `recordSignal` can return a newer Signal than the reviewer saw. Bind `resolveIncident` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Update through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
