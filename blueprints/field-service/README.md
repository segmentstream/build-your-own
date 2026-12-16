# Field service

Schedule technician visits with travel time, capture work and parts on mobile and prepare a billable handover.

**Alternative to** Jobber, ServiceTitan, Housecall Pro for this workflow. Preview.

## What you get

- Check qualifications, arrival window, existing route and travel from adjacent jobs.
- Reconcile mobile completion evidence and parts to the authorized quote.
- After offline sync deduplicate each visit event and hold disputed versions for dispatch review.
- Use a reviewed travel allowance between stops.
- Check the result with a worked example (both transfers fit).

## Run the code

[Decision](code/fits-route.ts) · [Tests](code/fits-route.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/field-service/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the field-service blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Two jobs fit on a calendar but travel makes the second late. Refuse the assignment.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [booking-scheduling](../booking-scheduling/), [inventory](../inventory/), [sales-proposals](../sales-proposals/).

## Limits

Validate route estimates and on-site procedures separately. Review invoicing and location privacy requirements.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
