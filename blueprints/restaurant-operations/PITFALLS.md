# Restaurant operations pitfalls

## A plausible result can still be wrong

Reprinting a ticket can duplicate food preparation. Preserve the original kitchen identity on reprints.

Reproduce before rollout. Cancel one prepared and one untouched dish. Release only the untouched ingredients and record waste for the other.

## Retries after a change

A retry of `sendOrder` can return a newer MenuItem than the reviewer saw. Bind `finishTicket` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal KitchenTicket through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
