# Receivables follow-up

Prioritize overdue invoices and suspend collection drafts when receipts, disputes or payment promises change.

**Alternative to** Chaser, Upflow, Kolleno for this workflow. Preview.

## What you get

- Recompute the open balance from allocations and credits and check outstanding disputes.
- Verify legal entity, current balance, approved wording and billing contact before reserving delivery.
- At business day start queue the next eligible step once per invoice.
- Pause until the promise date has passed or a dispute is resolved.
- Check the result with a worked example (past due).

## Run the code

[Decision](code/due.ts) · [Tests](code/due.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/receivables/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the receivables blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Apply a full payment after drafting. A queued reminder must stop.
```

## How it fits

Start with [bookkeeping](../bookkeeping/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [shared-inbox](../shared-inbox/).

## Limits

Review collection terms with a qualified adviser. Keep mail transport and bank feeds connected separately.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
