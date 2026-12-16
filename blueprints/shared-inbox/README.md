# Shared inbox

Bring email and chat conversations into a deal queue where one teammate can take over an approved draft.

**Alternative to** Front, Missive, respond.io, Kommo for this workflow. Preview.

## What you get

- Verify the channel and external thread identity.
- Require current ownership and approval of the exact channel, recipient and draft digest.
- A takeover or new inbound message increments the generation.
- Link verified contacts to a deal while keeping each channel thread intact.
- Check the result with a worked example (owner can claim current draft).

## Run the code

[Decision](code/may-claim.ts) · [Tests](code/may-claim.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/shared-inbox/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the shared-inbox blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Approve an email, receive a correction in chat and try to send. Require review of the changed deal timeline.
```

## How it fits

Start with [crm](../crm/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [company-agent](../company-agent/), [support-desk](../support-desk/).

## Limits

Use provider adapters for delivery and consent checks. Test actual channel identities and message ordering.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
