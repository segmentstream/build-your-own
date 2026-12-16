# Time and attendance pitfalls

## A plausible result can still be wrong

Subtracting local clock labels miscounts repeated hours. Retain offsets and original instants.

Reproduce before rollout. End a shift after midnight across a clock change. Match actual elapsed minutes less breaks.

## Retries after a change

A retry of `recordPunch` can return a newer Shift than the reviewer saw. Bind `approveTime` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Timesheet through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
