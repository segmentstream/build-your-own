# Point-of-sale settlement

Reconcile register shifts and calculate brand balances from sales, returns and consignment agreements.

**Alternative to** Shopify POS reports, Lightspeed Reports, ConsignCloud for this workflow. Preview.

## What you get

- Verify source sequence, tender and signed transaction lines.
- Reconcile counted cash and noncash tenders separately before allocating each brand’s net proceeds.
- At shift close compare control totals and queue differences.
- Allocate line discounts to that line’s brand before the agreed split.
- Check the result with a worked example (cash sale and return).

## Run the code

[Decision](code/cash-gap.ts) · [Tests](code/cash-gap.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/pos-settlement/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the pos-settlement blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Return an item from an earlier shift. Reverse the original brand share once and keep the earlier statement intact.
```

## How it fits

Start with [bookkeeping](../bookkeeping/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [inventory](../inventory/).

## Limits

Keep the payment terminal and acquirer reports. An accountant must verify fees, taxes and settlement terms.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
