# Insurance agency operations

Track policy terms, carrier responses, claim follow-ups and renewal work without inferring coverage.

**Alternative to** Applied Epic renewals, AgencyBloc renewals for this workflow. Preview.

## What you get

- Confirm the exact policy term and contact permission.
- Check carrier evidence and effective dates before marking a successor term confirmed.
- Each day queue unconfirmed renewals inside the review window and overdue claim follow-ups.
- Use a reviewed lead time per product line.
- Check the result with a worked example (lead boundary).

## Run the code

[Decision](code/renewal.ts) · [Tests](code/renewal.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/insurance-agency/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the insurance-agency blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Receive a quote for an expiring term. Keep the renewal outstanding until binding evidence is reviewed.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [crm](../crm/), [sales-commissions](../sales-commissions/).

## Limits

Licensed professionals must decide coverage and claims. Keep underwriting and carrier submissions external.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
