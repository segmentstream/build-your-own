# Subscription billing

Convert plan changes into reviewed invoice adjustments and track failed renewals separately from service delivery.

**Alternative to** Chargebee, Recurly for this workflow. Preview.

## What you get

- Freeze old and new prices, billing anchor and effective date.
- Verify the remaining interval, currency and rounding rule before creating an adjustment draft.
- Per renewal generate one invoice draft.
- At the next renewal with no partial-period charge.
- Check the result with a worked example (midpoint downgrade).

## Run the code

[Decision](code/prorate.ts) · [Tests](code/prorate.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/subscription-billing/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the subscription-billing blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Replay a mid-period downgrade. The same credit appears once and the original invoice stays intact.
```

## How it fits

Start with [bookkeeping](../bookkeeping/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [revenue-schedules](../revenue-schedules/), [receivables](../receivables/).

## Limits

Review taxes, proration, revenue recognition and collection terms with an accountant. Use an external payment provider.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
