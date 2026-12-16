# Model evaluation

Compare model revisions on frozen synthetic cases and block a rollout when required behavior regresses.

**Alternative to** Braintrust, LangSmith, promptfoo for this workflow. Preview.

## What you get

- Pin the model identifier, prompt, parameters and dataset.
- Match cases by fixture and rubric version.
- On provider version changes replay the approved suite within a fixed budget and queue new failures.
- Require all mandatory cases to pass and fail closed on missing results.
- Check the result with a worked example (preserved behavior).

## Run the code

[Decision](code/regressions.ts) · [Tests](code/regressions.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/model-evaluation/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the model-evaluation blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Drop a failing result from the candidate run. The incomplete set cannot win by average score.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [sales-coaching](../sales-coaching/), [incident-response](../incident-response/).

## Limits

Live evaluation costs and human judgment need separate controls. Use synthetic prompts and stubbed providers locally.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
