# Bank reconciliation

Extend the journal with bank statement controls, transfer pairing and reviewed matching exceptions.

**Alternative to** Xero reconciliation, QuickBooks reconciliation for this workflow. Preview.

## What you get

- Verify the opening balance, signed movements and closing balance.
- Lock the line and candidate ledger rows, compare remaining amounts and prohibit reuse of a settled balance.
- On import propose opposite transfer legs across owned accounts.
- Suggest only a unique exact match with a verified reference and currency.
- Check the result with a worked example (signed movements).

## Run the code

[Decision](code/reconciles.ts) · [Tests](code/reconciles.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/bank-reconciliation/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the bank-reconciliation blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Import both sides of an internal transfer. Clear the two bank legs without creating sales or expenses.
```

## How it fits

Start with [bookkeeping](../bookkeeping/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [bill-intake](../bill-intake/), [receivables](../receivables/).

## Limits

Use the existing bookkeeping journal and matching actions. An accountant should verify transfer fees and statement controls.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
