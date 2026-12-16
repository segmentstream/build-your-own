# Booking and scheduling

Offer available appointments across people and rooms, hold a slot and move a confirmed booking without losing the old slot on failure.

**Alternative to** Calendly, Acuity Scheduling, Chili Piper, Fresha for this workflow. Preview.

## What you get

- Resolve a local time with an explicit offset.
- Verify the hold owner and expiry, then reserve every resource together.
- Expire holds by token and deadline.
- One booking per resource.
- Check the result with a worked example (adjacent slots are disjoint).

## Run the code

[Decision](code/available.ts) · [Tests](code/available.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/booking-scheduling/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the booking-scheduling blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Race two guests for the same room and different hosts. Exactly one confirms. A repeated move keeps the same booking.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [crm](../crm/), [membership-classes](../membership-classes/).

## Limits

Connect calendar and conferencing providers separately. Test daylight saving gaps and external write retries before going live.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
