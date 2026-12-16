# Property management pitfalls

## A plausible result can still be wrong

Unit-based access can expose a previous resident’s requests. Bind tenant views to lease identity and dates.

Reproduce before rollout. Start a new lease on the previous lease’s exclusive end day. Keep past tenant records inaccessible to the new tenant.

## Retries after a change

A retry of `registerLease` can return a newer Unit than the reviewer saw. Bind `closeStatement` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Repair through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
