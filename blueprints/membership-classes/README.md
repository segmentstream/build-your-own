# Membership and classes

Review club applications, invite members and allocate class seats against active passes.

**Alternative to** Circle, Mighty Networks, Memberstack, Mindbody, Glofox for this workflow. Preview.

## What you get

- Verify eligibility, issue a single-use invitation and bind the accepted membership to the verified member.
- Lock the session and pass.
- After cancellation offer the seat to the earliest eligible waitlisted member.
- Use an active pass and an ordered waitlist.
- Check the result with a worked example (skip frozen pass).

## Run the code

[Decision](code/promote.ts) · [Tests](code/promote.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/membership-classes/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the membership-classes blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Freeze the first waiting pass before a seat opens. Offer the seat to the next eligible member.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [booking-scheduling](../booking-scheduling/), [digital-delivery](../digital-delivery/).

## Limits

Keep recurring payments separate. Review cancellation and renewal terms before charging members.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
