# Lead qualification and routing pitfalls

## A plausible result can still be wrong

Selecting the first matching rule hides conflicts. Compare all rules at the winning priority.

Reproduce before rollout. Send the same lead through a form and chat. Existing ownership survives both arrivals.

## Retries after a change

A retry of `qualifyLead` can return a newer RoutingRule than the reviewer saw. Bind `assignLead` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Assignment through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
