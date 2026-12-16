# Contract revenue schedules

Map contract obligations to invoice dates and proposed revenue periods while keeping billing separate from recognition.

**Alternative to** Maxio, Chargebee RevRec, Stripe Revenue Recognition for this workflow. Preview.

## What you get

- Separate invoice milestones from service obligations and lock a reviewed calendar.
- Check that every obligation ties to its net amount and posted periods stay closed.
- At period end compare proposed and posted rows.
- Allocate evenly across full periods with the remainder in the last period.
- Check the result with a worked example (preserve remainder).

## Run the code

[Decision](code/allocate.ts) · [Tests](code/allocate.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/revenue-schedules/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the revenue-schedules blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Spread a non-divisible fee across three periods. The total must equal the original net price.
```

## How it fits

Start with [bookkeeping](../bookkeeping/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [subscription-billing](../subscription-billing/).

## Limits

An accountant must approve recognition rules and journal entries. Complex amendments require separate review.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
