# Editorial CMS and changelog

Review page revisions, schedule an edition and derive a public changelog from published material.

**Alternative to** Webflow CMS, Contentful, Headway for this workflow. Preview.

## What you get

- Validate the locale, unique route, sanitized content and asset references.
- Compare the approved edition with the staged bytes and atomically replace the public pointer.
- After publication rebuild indexes and the changelog for that edition.
- Each locale has an independent approved edition.
- Check the result with a worked example (draft skipped).

## Run the code

[Decision](code/visible.ts) · [Tests](code/visible.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/editorial-cms/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the editorial-cms blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Schedule a post and save another draft before publication. Never expose unreviewed content.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [social-publishing](../social-publishing/), [knowledge-base](../knowledge-base/).

## Limits

Hosting, cache invalidation and sanitization require integration tests. Keep draft previews access-controlled.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
