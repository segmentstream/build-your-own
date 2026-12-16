# Real estate brokerage

Coordinate listings, private showings and competing offers with clear representation boundaries.

**Alternative to** Follow Up Boss, Real Geeks for this workflow. Preview.

## What you get

- Check listing availability, representation and viewing permission before reserving a slot.
- Verify the current signed revision, seller audience and expiry.
- On withdrawal cancel pending presentations and request review of upcoming viewings.
- Limit each offer to authorized representatives and its intended seller.
- Check the result with a worked example (active offer).

## Run the code

[Decision](code/present.ts) · [Tests](code/present.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/real-estate/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the real-estate blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Withdraw a listing while an offer is queued. Block presentation and exclude competing buyer details.
```

## How it fits

Start with [crm](../crm/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [booking-scheduling](../booking-scheduling/), [sales-commissions](../sales-commissions/).

## Limits

Licensed advisers should review disclosures, representation and commissions. Keep closing and escrow external.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
