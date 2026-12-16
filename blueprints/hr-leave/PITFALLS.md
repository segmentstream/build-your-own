# HR and time off pitfalls

## A plausible result can still be wrong

Displaying leave reasons in team calendars exposes private information. Publish availability changes alone.

Reproduce before rollout. Book leave across a holiday on a part-time schedule. Debit scheduled working minutes only.

## Retries after a change

A retry of `requestLeave` can return a newer StaffContract than the reviewer saw. Bind `approveLeave` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal LeavePosting through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
