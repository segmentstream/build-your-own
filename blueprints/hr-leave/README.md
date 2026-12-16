# HR and time off

Keep employment terms private and reconcile leave requests against effective policies and working calendars.

**Alternative to** HiBob, Personio, BambooHR for this workflow. Preview.

## What you get

- Resolve scheduled minutes by local working day, exclude holidays and flag overlap.
- Lock the applicable balance and recheck policy, manager scope and available allowance before debiting.
- On cancellation append a reversing entry once.
- Use working minutes from the employee’s effective schedule.
- Check the result with a worked example (exclude holiday).

## Run the code

[Decision](code/leave-minutes.ts) · [Tests](code/leave-minutes.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/hr-leave/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the hr-leave blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Book leave across a holiday on a part-time schedule. Debit scheduled working minutes only.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [payroll-preparation](../payroll-preparation/), [time-attendance](../time-attendance/).

## Limits

Have local employment specialists review accrual, carryover and protected leave. Keep sensitive records separately restricted.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
