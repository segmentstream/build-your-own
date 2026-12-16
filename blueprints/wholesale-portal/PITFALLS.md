# Wholesale buyer portal pitfalls

## A plausible result can still be wrong

Caching by SKU alone exposes negotiated prices. Include company and term edition and prevent shared caching.

Reproduce before rollout. Switch companies in a second tab before checkout. Block the first basket from using the second company’s terms.

## Retries after a change

A retry of `previewBasket` can return a newer BuyerGrant than the reviewer saw. Bind `submitBasket` to the original revision. On a mismatch show both versions and require review.

## Hidden access through related records

A filtered queue can still reveal PackRule through a direct lookup, a count or an agent tool. Check effective scope on every read and test a member outside the assignment.
