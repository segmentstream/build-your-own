# Restaurant operations

Route kitchen tickets by station and reconcile menu modifiers, ingredient consumption and shift totals.

**Alternative to** Toast, Square for Restaurants for this workflow. Preview.

## What you get

- Validate modifier combinations and freeze station routing and ingredient quantities per line.
- Record actual portions and stock consumption.
- On shift close reconcile tenders and tips to the register.
- Reserve on send and consume on preparation.
- Check the result with a worked example (partial preparation).

## Run the code

[Decision](code/voided.ts) · [Tests](code/voided.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/restaurant-operations/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the restaurant-operations blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Cancel one prepared and one untouched dish. Release only the untouched ingredients and record waste for the other.
```

## How it fits

Start with [inventory](../inventory/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [manufacturing](../manufacturing/), [pos-settlement](../pos-settlement/), [time-attendance](../time-attendance/).

## Limits

Keep terminal integration and food safety procedures separate. Verify gratuity and tax rules with specialists.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
