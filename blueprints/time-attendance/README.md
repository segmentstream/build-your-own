# Time and attendance

Compare planned shifts with actual attendance, unpaid breaks and reviewed corrections.

**Alternative to** Deputy, When I Work, Homebase, Clockify for this workflow. Preview.

## What you get

- Check member assignment and deduplicate device events.
- Resolve overlaps and breaks, then freeze paid intervals with the correction reason.
- At shift end flag unmatched arrivals.
- Use elapsed minutes between UTC instants and report by the local start date.
- Check the result with a worked example (shift spans day boundary).

## Run the code

[Decision](code/minutes.ts) · [Tests](code/minutes.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/time-attendance/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the time-attendance blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
End a shift after midnight across a clock change. Match actual elapsed minutes less breaks.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [payroll-preparation](../payroll-preparation/), [projects-time](../projects-time/).

## Limits

Have a local specialist review overtime, breaks and record retention. This produces reviewed time inputs only.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
