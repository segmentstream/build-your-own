# Materials library

Compare finish samples and furniture variants against room dimensions, placement constraints and usage rights.

**Alternative to** Material Bank, Programa, Fohlio for this workflow. Preview.

## What you get

- Normalize dimensions to millimetres and pin swatch, supplier revision and reproduction rights.
- Check the rotated footprint, clearance and intended audience before adding a selection to a project.
- On supplier revision flag affected selections for comparison.
- Require the exact SKU and finish.
- Check the result with a worked example (quarter turn fits).

## Run the code

[Decision](code/fits.ts) · [Tests](code/fits.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/materials-library/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the materials-library blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Rotate a rectangular piece by a quarter turn. Reject it when the depth exceeds the remaining space.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [architecture-interiors](../architecture-interiors/), [design-review](../design-review/).

## Limits

This rectangular check omits geometry collisions and installation tolerances. Verify samples and license terms professionally.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
