# Hotel and short-stay operations

Manage room nights, rate plans, check-in and housekeeping readiness across direct and channel bookings.

**Alternative to** Cloudbeds, Mews for this workflow. Preview.

## What you get

- Lock each requested local night in order and quote the nightly rate plan.
- Verify the confirmed guest, room assignment and housekeeping clearance before issuing occupancy status.
- After departure queue a cleaning task and withhold room readiness until inspection.
- Require one room available throughout.
- Check the result with a worked example (same day turnover).

## Run the code

[Decision](code/free-stay.ts) · [Tests](code/free-stay.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/hotel-operations/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the hotel-operations blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
A middle night is unavailable. Refuse the full stay and release every tentative night.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [booking-scheduling](../booking-scheduling/), [recurring-checklists](../recurring-checklists/).

## Limits

Keep channel distribution and door access separate. Review local registration and lodging taxes.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
