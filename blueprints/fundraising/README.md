# Nonprofit fundraising

Track pledges, settled gifts and restricted fund allocations without counting commitments as cash.

**Alternative to** Bloomerang, DonorPerfect for this workflow. Preview.

## What you get

- Verify settlement and donor restrictions before linking a pledge.
- Check that approved fund allocations equal the settled gift in a single currency before drafting a receipt.
- On reversal prepare a matching adjustment and flag issued receipts for review.
- Show pledges separately from actual receipts.
- Check the result with a worked example (partial gift).

## Run the code

[Decision](code/outstanding.ts) · [Tests](code/outstanding.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/fundraising/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the fundraising blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Record a partial installment. Increase cash only by the settled amount and leave the remaining pledge open.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [bookkeeping](../bookkeeping/), [email-marketing](../email-marketing/).

## Limits

Specialists should review restricted funds, gift aid and tax receipts. Keep payment collection separate.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
