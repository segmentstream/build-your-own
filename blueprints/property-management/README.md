# Property management

Manage unit leases, rent schedules, maintenance and owner statements with separate tenant access.

**Alternative to** AppFolio, Buildium for this workflow. Preview.

## What you get

- Check exclusive occupancy dates and approved rent terms before generating due rows.
- Verify allocations, maintenance charges and ownership periods before releasing an owner statement.
- At each due date reconcile payments and flag arrears for review.
- Allocate one lease per unit for each date.
- Check the result with a worked example (turnover day).

## Run the code

[Decision](code/overlap.ts) · [Tests](code/overlap.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/property-management/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the property-management blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Start a new lease on the previous lease’s exclusive end day. Keep past tenant records inaccessible to the new tenant.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [receivables](../receivables/), [field-service](../field-service/).

## Limits

Review deposits, notices and rental rules with local professionals. Keep trust funds separate.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
