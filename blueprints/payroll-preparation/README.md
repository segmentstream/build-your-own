# Payroll preparation

Assemble approved time, contract terms and deductions into a private draft pay statement.

**Alternative to** Gusto payroll inputs, Deel payroll inputs, Personio, BambooHR for this workflow. Preview.

## What you get

- Select the contract effective on each work date and deduplicate approved time entries.
- Reconcile totals with the source register and require independent authorization before making an individual statement visible.
- At cutoff freeze the input manifest.
- Import reviewed gross pay and supplied deductions in one currency.
- Check the result with a worked example (supplied deductions).

## Run the code

[Decision](code/net-draft.ts) · [Tests](code/net-draft.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/payroll-preparation/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the payroll-preparation blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Open two workers’ statements under one run. Each worker can fetch only their own statement and no peer totals.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [time-attendance](../time-attendance/), [hr-leave](../hr-leave/).

## Limits

A payroll specialist must validate statutory calculations, filings and payments. The example checks arithmetic only.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
