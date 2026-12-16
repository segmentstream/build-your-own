# Partner program

Review partner applications, attribute a converted customer and calculate an eligible reward basis.

**Alternative to** PartnerStack, Rewardful, FirstPromoter for this workflow. Preview.

## What you get

- Validate the signed agreement window and reject self-referrals.
- Lock the buyer and plan, resolve competing claims and link one eligible conversion.
- For each settled sale or reversal create a linked adjustment draft.
- Use the earliest verified introduction inside the agreement window.
- Check the result with a worked example (valid introduction).

## Run the code

[Decision](code/eligible.ts) · [Tests](code/eligible.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/partner-program/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the partner-program blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Submit a referral for the partner’s own company and verify no reward accrues.
```

## How it fits

Start with [crm](../crm/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [sales-commissions](../sales-commissions/).

## Limits

A finance professional should review payouts, refunds and tax treatment. Transfers stay external.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
