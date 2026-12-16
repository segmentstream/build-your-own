# Visual review and delivery

Collect comments on a specific render, compare revisions and release only the approved image or drawing.

**Alternative to** Frame.io, Ziflow, Autodesk Docs for this workflow. Preview.

## What you get

- Match the job to the original revision and camera.
- Require every designated reviewer to approve the same bytes and resolve blocking annotations before granting access.
- On rerender leave old comments on the old edition.
- Require unanimous approval by the named reviewers for one edition.
- Check the result with a worked example (matched edition).

## Run the code

[Decision](code/signed-off.ts) · [Tests](code/signed-off.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/design-review/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the design-review blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Receive a late render after the camera moves. Keep it in history without replacing the current preview.
```

## How it fits

Start with [drive](../drive/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [architecture-interiors](../architecture-interiors/), [materials-library](../materials-library/).

## Limits

Render engines, file storage and permission checks remain separate. Test direct and revoked file access.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
