# Equity and options pitfalls

## A plausible result can still be wrong

A fully diluted view can count exercised units twice. Reconcile grants against exercises and cancellations separately.

Reproduce before rollout. Exercise a vested option once. Decrease the option balance and add issued shares without double counting ownership.

## Retries after a change

A retry of `draftEvent` can return a newer ShareClass than the reviewer saw. Bind `recordEvent` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal EquityEvent through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
