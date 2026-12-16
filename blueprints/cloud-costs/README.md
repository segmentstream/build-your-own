# Cloud cost allocation

Allocate a cloud invoice across products by measured usage and flag unexplained margin changes.

**Alternative to** CloudZero, Vantage, Finout for this workflow. Preview.

## What you get

- Deduplicate invoice lines and align meter windows with the billing period.
- Compare direct tags and shared weights, then reconcile assigned and unallocated costs to each invoice.
- On a late credit revise the allocation and compare product margin to the prior accepted version.
- Weight by metered units and leave zero-usage pools unallocated.
- Check the result with a worked example (rounding remainder).

## Run the code

[Decision](code/split-cost.ts) · [Tests](code/split-cost.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/cloud-costs/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the cloud-costs blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Load a charge with no measured usage. Preserve the entire amount as unallocated.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [bookkeeping](../bookkeeping/).

## Limits

Validate metering and accounting policy separately. Billing exports and anomaly alerts require integrations.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
