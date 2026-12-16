# Product feedback

Collect in-app suggestions, combine duplicate requests and follow up with each reporter privately.

**Alternative to** Canny, UserVoice, Productboard for this workflow. Preview.

## What you get

- Accept one submission per app event and keep its original audience.
- Move unique endorsements to the chosen topic and retain redirects for old references.
- On a release queue one follow-up draft per opted-in reporter and topic.
- Count distinct confirmed reporters.
- Check the result with a worked example (shared supporter).

## Run the code

[Decision](code/supporters.ts) · [Tests](code/supporters.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/product-feedback/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the product-feedback blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Merge two topics with a common supporter. The resulting topic counts that supporter once.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [support-desk](../support-desk/).

## Limits

Public voting, roadmap commitments and outbound notifications need separate policies.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
