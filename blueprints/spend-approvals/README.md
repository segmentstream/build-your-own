# Spend and approvals

Reserve budget for expenses and advances, then reconcile card receipts and cash returns.

**Alternative to** Expensify, Spendesk, Pleo, Ramp for this workflow. Preview.

## What you get

- Check the category, amount, currency and receipt digest.
- Lock the budget, include existing reservations and require a different approver with the right limit.
- Match card events to receipts by merchant, currency and reference.
- Require independent review for every claim.
- Check the result with a worked example (exact remaining budget).

## Run the code

[Decision](code/reserve.ts) · [Tests](code/reserve.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/spend-approvals/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the spend-approvals blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Submit two requests that fit individually but exceed the remaining budget together. Reserve only one.
```

## How it fits

Start with [bookkeeping](../bookkeeping/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [bill-intake](../bill-intake/).

## Limits

An accountant should review expense policy and tax treatment. Card issuance and cash movement remain external.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
