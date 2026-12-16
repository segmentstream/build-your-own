# Light manufacturing

Turn a versioned bill of materials into a production batch with component traceability and recorded yield.

**Alternative to** Katana, MRPeasy, Odoo Manufacturing for this workflow. Preview.

## What you get

- Expand components for the requested quantity and reserve required lots.
- Record actual input lots, scrap, labor and finished quantity.
- At batch close release unused holds and append consumption and output movements once per batch.
- Plan complete batches and show excess output.
- Check the result with a worked example (round to whole batches).

## Run the code

[Decision](code/required-units.ts) · [Tests](code/required-units.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/manufacturing/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the manufacturing blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Change the recipe after picking components. Preserve the old requirements and lot trace for the running batch.
```

## How it fits

Start with [inventory](../inventory/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [product-orders](../product-orders/).

## Limits

Verify real yields and operational quality controls separately. Have finance review cost allocation.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
