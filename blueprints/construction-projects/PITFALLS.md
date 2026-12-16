# Construction projects pitfalls

## A plausible result can still be wrong

An RFI answer can be mistaken for authorization to spend. Require a distinct signed change order.

Reproduce before rollout. Attach a proposed change to a drawing. The committed total stays unchanged until approval.

## Retries after a change

A retry of `submitChange` can return a newer Package than the reviewer saw. Bind `approveChange` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Certificate through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
