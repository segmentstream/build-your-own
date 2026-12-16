# Digital product delivery

Issue a buyer-specific download for a paid digital product and revoke future access after a refund.

**Alternative to** Gumroad, SendOwl, Payhip for this workflow. Preview.

## What you get

- Validate settlement with the provider and match the order line to the licensed edition.
- Check current entitlement and verified buyer before issuing a short-lived access grant.
- On refund revoke derived grants and purge cached download authorization.
- Pin the purchased version and keep private copies isolated by buyer.
- Check the result with a worked example (paid buyer).

## Run the code

[Decision](code/download.ts) · [Tests](code/download.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/digital-delivery/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the digital-delivery blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Replay a valid download request after refund. Reject it even before the original link expires.
```

## How it fits

Start with [drive](../drive/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [membership-classes](../membership-classes/), [product-orders](../product-orders/).

## Limits

Payment verification, tax and content licensing require specialist review. Delivered copies cannot be recalled.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
