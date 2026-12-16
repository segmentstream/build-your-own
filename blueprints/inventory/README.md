# Inventory and purchasing

Track lot balances by location, reserve units and replenish stock from purchase orders.

**Alternative to** Zoho Inventory, inFlow, Cin7, Sortly, NetSuite inventory, Odoo Inventory for this workflow. Preview.

## What you get

- Lock location and lot, subtract active holds and reject excess demand.
- Match the purchase line and append a receipt with lot and landed cost.
- After each movement recompute available stock and suggest a reorder net of open inbound quantities.
- Pick the oldest usable lot at the location.
- Check the result with a worked example (allow for open purchases).

## Run the code

[Decision](code/reorder.ts) · [Tests](code/reorder.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/inventory/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the inventory blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Reserve the last units twice concurrently. Only one reservation succeeds and no movement disappears.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [product-orders](../product-orders/), [manufacturing](../manufacturing/), [bookkeeping](../bookkeeping/).

## Limits

Validate warehouse counts and cost methods with inventory and accounting specialists. Integrate scanners separately.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
