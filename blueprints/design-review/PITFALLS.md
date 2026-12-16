# Visual review and delivery pitfalls

## A plausible result can still be wrong

An annotation can point to a different object after cropping. Anchor coordinates to an exact image and dimensions.

Reproduce before rollout. Receive a late render after the camera moves. Keep it in history without replacing the current preview.

## Retries after a change

A retry of `submitRender` can return a newer Study than the reviewer saw. Bind `releaseRender` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal Signoff through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
