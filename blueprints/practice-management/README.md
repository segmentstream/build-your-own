# Practice scheduling and packages

Coordinate appointment packages and administrative eligibility while keeping clinical notes outside the scheduling workflow.

**Alternative to** SimplePractice scheduling, Jane scheduling for this workflow. Preview.

## What you get

- Verify an active package, available credits and current administrative eligibility.
- Check attendance and record exactly one credit adjustment or approved waiver.
- On cancellation release eligible holds.
- Consume one credit on completed attendance.
- Check the result with a worked example (final credit held).

## Run the code

[Decision](code/credits.ts) · [Tests](code/credits.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/practice-management/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the practice-management blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Attempt two simultaneous holds against the last credit. At most one can commit.
```

## How it fits

Start with [booking-scheduling](../booking-scheduling/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [membership-classes](../membership-classes/).

## Limits

Keep clinical notes, insurance claims and regulated records in approved systems. Obtain a privacy review before real use.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
