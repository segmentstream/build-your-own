# Legal practice intake

Screen new matters for conflicts before opening a restricted case file, deadline calendar and time register.

**Alternative to** Clio practice intake for this workflow. Preview.

## What you get

- Collect minimal party references and check aliases against the restricted conflict index.
- Require independent clearance of the exact party roster and an explicit team assignment before creating a file.
- When a party changes suspend clearance and request a new review.
- Only the conflict reviewer sees candidate matches.
- Check the result with a worked example (current clearance).

## Run the code

[Decision](code/clearance.ts) · [Tests](code/clearance.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/legal-practice/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the legal-practice blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Clear a matter and then add an adverse party. Block opening until the expanded roster is checked.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [projects-time](../projects-time/).

## Limits

Counsel must review conflicts and deadline rules. Keep trust accounting, client funds and privileged files in approved systems.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
