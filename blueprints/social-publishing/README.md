# Social publishing

Plan a campaign across channels and publish only the approved version for each account.

**Alternative to** Buffer, Hootsuite, Later for this workflow. Preview.

## What you get

- Validate media rights and account-specific limits.
- Bind the account, content digest and delivery time to the decision.
- At the scheduled instant recheck permissions and reserve each placement separately.
- Review each account separately.
- Check the result with a worked example (only fresh placement).

## Run the code

[Decision](code/pending.ts) · [Tests](code/pending.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/social-publishing/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the social-publishing blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Publish to one channel and simulate a timeout on the second. Never repeat the first delivery.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [editorial-cms](../editorial-cms/), [mention-monitoring](../mention-monitoring/).

## Limits

Provider publishing APIs, moderation policies and live rate limits require separate integration.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
