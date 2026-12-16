# Lead qualification and routing

Qualify incoming leads against explicit territory rules and preserve an existing account owner.

**Alternative to** MadKudu, HubSpot Lead Scoring, Chili Piper for this workflow. Preview.

## What you get

- Deduplicate the submission and record the verified region and current account owner.
- Check active membership and reject tied routes.
- On an unassigned lead evaluate the current rules once.
- Keep the current eligible owner.
- Check the result with a worked example (existing owner).

## Run the code

[Decision](code/route.ts) · [Tests](code/route.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/lead-routing/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the lead-routing blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Send the same lead through a form and chat. Existing ownership survives both arrivals.
```

## How it fits

Start with [crm](../crm/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [shared-inbox](../shared-inbox/), [booking-scheduling](../booking-scheduling/).

## Limits

Keep enrichment providers separate. Audit fairness and consent before using additional signals.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
