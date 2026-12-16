# Sales coaching

Compare responses to fictional sales conversations using a common rubric and turn reviewed lessons into guidance.

**Alternative to** Mindtickle, Seismic Learning, Second Nature for this workflow. Preview.

## What you get

- Freeze the rubric and generate the same invented customer objections for both variants.
- Compare only complete paired results and inspect critical misses before approving a playbook change.
- After both variants finish queue blind review per scenario and rubric version.
- Review each factual promise as a required criterion.
- Check the result with a worked example (mandatory criterion passes).

## Run the code

[Decision](code/qualifies.ts) · [Tests](code/qualifies.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/sales-coaching/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the sales-coaching blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Fail the accuracy criterion while improving tone. Block promotion of the variant.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [crm](../crm/), [model-evaluation](../model-evaluation/).

## Limits

Keep real calls and employee performance decisions out of the exercise. Validate the rubric independently.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
