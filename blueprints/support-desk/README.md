# Support desk

Follow a customer ticket from first response through engineering escalation, release verification and reopening.

**Alternative to** Zendesk, Intercom, Freshdesk, Help Scout for this workflow. Preview.

## What you get

- Deduplicate by channel and submission.
- Link a scrubbed reproduction to an engineering issue.
- After release verification queue one review per ticket and release.
- Use elapsed minutes from submission to the first human reply.
- Check the result with a worked example (linking preserves the queue).

## Run the code

[Decision](code/ticket-state.ts) · [Tests](code/ticket-state.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/support-desk/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the support-desk blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Link two tickets to one issue. Confirm one fix and reopen the other. Only the second returns to the queue.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [shared-inbox](../shared-inbox/), [knowledge-base](../knowledge-base/), [product-feedback](../product-feedback/), [incident-response](../incident-response/).

## Limits

Keep message delivery and issue tracking connected separately. Validate routing, SLA calendars and escalation coverage before switching support queues.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
