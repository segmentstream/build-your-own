# Mention monitoring

Track public mentions from permitted sources, group duplicates and review possible responses.

**Alternative to** Brand24, Mention, Sprout Social for this workflow. Preview.

## What you get

- Accept a source-approved public URL and stable post identifier.
- Verify relevance and choose ignore, private escalation or draft response.
- On refresh deduplicate by source and post.
- Record an internal recommendation only.
- Check the result with a worked example (new source with same local key).

## Run the code

[Decision](code/unseen.ts) · [Tests](code/unseen.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/mention-monitoring/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the mention-monitoring blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Receive one post through two keyword watches. Create one review with two match reasons.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [social-publishing](../social-publishing/), [support-desk](../support-desk/).

## Limits

Keep data licensing and social search providers separate. Review retention and removal requirements.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
