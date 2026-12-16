# Projects and billable time

Track project budgets, time entries and retainer consumption before preparing invoice lines.

**Alternative to** Asana, Harvest, Toggl Track for this workflow. Preview.

## What you get

- Check project assignment, overlapping entries and billable category.
- Verify the time period and remaining retainer.
- At period close compare approved time against budget and prepare overage drafts with source links.
- Reset included minutes each period.
- Check the result with a worked example (crossing allowance).

## Run the code

[Decision](code/overage.ts) · [Tests](code/overage.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/projects-time/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the projects-time blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Invoice two batches in the same period. Consume included minutes once across both batches.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [time-attendance](../time-attendance/), [bookkeeping](../bookkeeping/), [chat-tasks](../chat-tasks/).

## Limits

An accountant should verify tax and invoicing policy. Keep payment and ledger release separately approved.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
