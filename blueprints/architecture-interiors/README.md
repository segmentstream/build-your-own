# Architecture and interiors

Coordinate room selections, drawings and client delivery against an exact revision of a design model.

**Alternative to** Programa, Houzz Pro, Studio Designer, Autodesk Docs for this workflow. Preview.

## What you get

- Verify the model file digest, coordinate system and units.
- Compare the model, choice set and sheet digests with the signed-off manifest.
- After a revision change invalidate queued renders and approvals.
- Present two finish options on the same camera and scale.
- Check the result with a worked example (all inputs match).

## Run the code

[Decision](code/can-issue.ts) · [Tests](code/can-issue.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/architecture-interiors/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the architecture-interiors blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Approve one finish and change only the chair placement. Keep the old PDF in history and block the new package until review.
```

## How it fits

Start with [drive](../drive/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [materials-library](../materials-library/), [design-review](../design-review/).

## Limits

Keep CAD, geometry checks and rendering in specialist tools. Have a qualified designer verify dimensions and rights before construction use.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
