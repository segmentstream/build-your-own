# Knowledge base

Answer questions from approved articles while preserving citations and source permissions.

**Alternative to** Guru, Helpjuice, Confluence, Notion for this workflow. Preview.

## What you get

- Split an approved document by section and attach the source edition and permission reference to each chunk.
- Verify every citation and expiry before switching the active edition.
- On withdrawal invalidate indexed fragments and answer caches by edition.
- Require access to every cited edition.
- Check the result with a worked example (all sources visible).

## Run the code

[Decision](code/can-cite.ts) · [Tests](code/can-cite.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/knowledge-base/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the knowledge-base blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Withdraw one source after indexing. No cached snippet from it may appear in the next answer.
```

## How it fits

Start with [drive](../drive/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [company-agent](../company-agent/), [support-desk](../support-desk/).

## Limits

Choose a search engine separately. Evaluate relevance, citation accuracy and permission changes on representative fixtures.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
