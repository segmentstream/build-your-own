# Cohort and lifetime value analysis

Measure returning customers and lifetime net sales by acquisition cohort using a consistent order history.

**Alternative to** Triple Whale, Polar Analytics, Northbeam for this workflow. Preview.

## What you get

- Deduplicate paid order identities and link refunds to their original orders.
- Compare cohort totals to the same currency and cutoff in the order ledger.
- On late orders recompute the buyer’s first date and all affected periods.
- Restate the original purchase cohort while preserving the as-of cutoff.
- Check the result with a worked example (retain all original buyers).

## Run the code

[Decision](code/net-per-buyer.ts) · [Tests](code/net-per-buyer.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/cohort-analytics/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the cohort-analytics blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Import a previously missing earlier order. Move the buyer and every repeat purchase to the earlier cohort.
```

## How it fits

Start with [marketing-analytics](../marketing-analytics/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [product-orders](../product-orders/).

## Limits

The example measures net sales per acquired buyer. Attribution, identity matching and margin require separate validation.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
