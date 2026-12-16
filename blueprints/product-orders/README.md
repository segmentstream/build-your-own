# Catalog and orders

Publish product variants, capture an order at a known price and let buyers track only their own orders.

**Alternative to** Shopify, Ecwid, WooCommerce for this workflow. Preview.

## What you get

- Resolve an active SKU per selection and load current prices server-side.
- Reprice the complete cart, confirm any change with the buyer and reserve stock before confirming.
- After confirmation send a unique fulfillment request per order line.
- Quote again at checkout and freeze the accepted amount on each line.
- Check the result with a worked example (partial order).

## Run the code

[Decision](code/remaining.ts) · [Tests](code/remaining.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/product-orders/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the product-orders blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Change the catalog price after order confirmation. Historical totals stay fixed and another buyer cannot open the order.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [inventory](../inventory/), [wholesale-portal](../wholesale-portal/), [digital-delivery](../digital-delivery/).

## Limits

Payments, tax calculation and carrier integration require separate configuration and professional review.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
