# Data import kit

Dry-run historical imports, restore relationships and prove parity at a controlled cutover.

**Alternative to** Manual CSV migration, One-time CRM imports for this workflow. Preview.

## What you get

- Validate schema, source keys, dependencies and row counts.
- Require an approved dry-run digest, upsert parents before children and persist the cursor with committed writes.
- Resume at the last committed partition.
- Freeze writes at a documented high-water mark.
- Check the result with a worked example (new identity).

## Run the code

[Decision](code/plan.ts) · [Tests](code/plan.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/data-import/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the data-import blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Crash after a committed batch and replay it. Keep one destination record per source identity and send no historical messages.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [crm](../crm/), [email-marketing](../email-marketing/), [marketing-analytics](../marketing-analytics/).

## Limits

Design adapters per source and rehearse rollback. Keep private exports outside version control and test on generated fixtures.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
