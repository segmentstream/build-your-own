# Equity and options

Reconstruct ownership and vested options at a chosen date from approved corporate events.

**Alternative to** Carta, Pulley, Ledgy for this workflow. Preview.

## What you get

- Link the decision document and security class.
- Check available units and corporate approvals before appending a dated event.
- At each reporting date replay approved events in effective order and flag unmatched units.
- Use complete monthly periods with catch-up at the cliff for the example.
- Check the result with a worked example (catch up at cliff).

## Run the code

[Decision](code/vested.ts) · [Tests](code/vested.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/equity/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the equity blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Exercise a vested option once. Decrease the option balance and add issued shares without double counting ownership.
```

## How it fits

Start with [drive](../drive/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [bookkeeping](../bookkeeping/).

## Limits

Have counsel verify rights, dates and approvals. Keep statutory filings, valuation and taxes separate.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
