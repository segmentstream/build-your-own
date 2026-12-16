# Sales commissions

Calculate seller shares for paid deals and retain the original split when a refund arrives.

**Alternative to** CaptivateIQ, Spiff, QuotaPath for this workflow. Preview.

## What you get

- Require unique active sellers and shares totaling ten thousand basis points.
- Reconcile earnings against receipts and prior reversals in the same currency.
- On refund recompute cumulative entitlement using the original plan and append only the delta.
- Use net cash collected for the deal.
- Check the result with a worked example (first earning).

## Run the code

[Decision](code/adjustment.ts) · [Tests](code/adjustment.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/sales-commissions/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the sales-commissions blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Refund a sale after the seller changes teams. Reverse the original split exactly once.
```

## How it fits

Start with [crm](../crm/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [bookkeeping](../bookkeeping/), [partner-program](../partner-program/).

## Limits

Have payroll and finance specialists review eligibility, rounding and recoveries. No transfer is initiated.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
