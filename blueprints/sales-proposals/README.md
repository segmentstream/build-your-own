# Sales proposals

Compare available options for a deal and prepare a time-limited quote whose PDF matches the reviewed price.

**Alternative to** PandaDoc, Qwilr, Proposify, HubSpot Quotes for this workflow. Preview.

## What you get

- Resolve requested quantities against the active price book and inventory.
- Recalculate lines from the trusted source, verify availability and expiry, then bind the PDF digest to the deal, recipient and quote version.
- Invalidate approvals on tariff or stock changes.
- Approve one option per proposal with all amounts in one currency.
- Check the result with a worked example (combine distinct SKUs in minor units).

## Run the code

[Decision](code/quote-total.ts) · [Tests](code/quote-total.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/sales-proposals/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the sales-proposals blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Change a rate after PDF generation. The old bytes must never be sent as a new offer.
```

## How it fits

Start with [crm](../crm/), [drive](../drive/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [e-signature](../e-signature/), [shared-inbox](../shared-inbox/).

## Limits

Availability checks confer no reservation. Keep booking and payment separate and have commercial terms reviewed.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
