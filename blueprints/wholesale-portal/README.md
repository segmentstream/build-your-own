# Wholesale buyer portal

Show company-specific prices and validate wholesale orders against buyer authority and pack sizes.

**Alternative to** Shopify B2B, Pepperi, OrderEase for this workflow. Preview.

## What you get

- Resolve the buyer company from active grants before loading its price list.
- Recheck access, pack multiples, minimum order, credit status and the current tariff before accepting.
- On grant or tariff changes expire cached quotes and require confirmation of changed baskets.
- Require full packs per SKU and one order minimum.
- Check the result with a worked example (whole packs).

## Run the code

[Decision](code/valid-packs.ts) · [Tests](code/valid-packs.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/wholesale-portal/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the wholesale-portal blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Switch companies in a second tab before checkout. Block the first basket from using the second company’s terms.
```

## How it fits

Start with [product-orders](../product-orders/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [crm](../crm/), [inventory](../inventory/).

## Limits

Verify credit terms with finance. Keep payment capture and inventory allocation separately controlled.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
