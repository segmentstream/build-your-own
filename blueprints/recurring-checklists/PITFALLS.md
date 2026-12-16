# Recurring checklists pitfalls

## A plausible result can still be wrong

A retry keyed by execution time creates duplicate duties. Key by the planned slot and site.

Reproduce before rollout. Edit the template after a checklist opens. Existing work still requires its original steps.

## Retries after a change

A retry of `scheduleDuty` can return a newer Checklist than the reviewer saw. Bind `closeDuty` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal StepResult through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
