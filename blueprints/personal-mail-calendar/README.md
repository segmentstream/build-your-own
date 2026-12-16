# Personal mail and calendar

Let a signed-in member ask about their own Gmail and Google Calendar, find free time and review a reply in private.

**Alternative to** Personal inbox assistants, Calendar assistants for this workflow. Preview.

## What you get

- Resolve the signed-in member from the principal.
- Show recipients, time zone, destination calendar and exact text to the owner in private.
- On request use the member's own handles.
- Return a private digest to the owner.
- Check the result with a worked example (interactive private request).

## Run the code

[Decision](code/can-brief.ts) · [Tests](code/can-brief.test.ts) · [Setup](../../examples/README.md)

[Second example](code/owned.ts) · [Tests](code/owned.test.ts)

Exercise two user-owned handles with the SDK test transport. The test pins the transport owner. Verify authentication, provider scopes and consent in the linked app.

`npm test -- blueprints/personal-mail-calendar/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the personal-mail-calendar blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Connect two test members. Ask for the other inbox through a group bot and get no content. Disconnect one calendar and verify the combined digest stops for that member.
```

## How it fits

Start with [company-agent](../company-agent/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [booking-scheduling](../booking-scheduling/), [shared-inbox](../shared-inbox/).

## Limits

Review deployed code and permissions with the workspace builders. They control how user credentials are used. Use separate consent for writes and background work.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
