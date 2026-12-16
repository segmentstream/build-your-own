# Recurring checklists

Create recurring duties from versioned checklists and keep evidence of each completed occurrence.

**Alternative to** MaintainX, SafetyCulture, Asana, Process Street for this workflow. Preview.

## What you get

- Resolve the local due date and create one occurrence per template, site and scheduled slot.
- Check all required steps against the pinned version.
- On each schedule tick fill missing slots up to a bounded horizon.
- Recreate missed occurrences and flag them overdue.
- Check the result with a worked example (complete).

## Run the code

[Decision](code/missing.ts) · [Tests](code/missing.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/recurring-checklists/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the recurring-checklists blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Edit the template after a checklist opens. Existing work still requires its original steps.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [chat-tasks](../chat-tasks/), [field-service](../field-service/).

## Limits

Device evidence collection and offline synchronization need separate testing.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
