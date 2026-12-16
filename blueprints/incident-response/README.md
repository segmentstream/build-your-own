# Incident response

Group repeated alerts into an incident with an owner, an acknowledgement deadline and a verified recovery.

**Alternative to** incident.io, PagerDuty, Rootly for this workflow. Preview.

## What you get

- Validate source and timestamp.
- Require an assigned responder, a recovery check newer than the last failure and a disposition.
- At each deadline recheck the active episode and acknowledgement.
- Route new episodes to a human triage queue and collapse repeats within the same service.
- Check the result with a worked example (deadline reached).

## Run the code

[Decision](code/escalate.ts) · [Tests](code/escalate.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/incident-response/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the incident-response blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Replay an old healthy event after a newer failure. Keep the incident open and preserve the escalation deadline.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [support-desk](../support-desk/), [chat-tasks](../chat-tasks/).

## Limits

Keep monitoring and reliable paging infrastructure. Drill delayed events and provider outages before relying on automation.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
