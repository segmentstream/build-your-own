# Construction projects

Track requests for information, submittals, signed changes and retained balances by construction package.

**Alternative to** Procore, Buildertrend for this workflow. Preview.

## What you get

- Link the affected drawing and RFI, estimate the schedule impact and record a pending amount.
- Verify delegated authority and signed evidence before revising the committed budget.
- On certificate review reconcile prior certified work, retention and approved changes.
- Count signed changes only.
- Check the result with a worked example (signed reduction).

## Run the code

[Decision](code/committed.ts) · [Tests](code/committed.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/construction-projects/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the construction-projects blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Attach a proposed change to a drawing. The committed total stays unchanged until approval.
```

## How it fits

Start with [drive](../drive/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [design-review](../design-review/), [projects-time](../projects-time/).

## Limits

Have construction and legal professionals review scope, certification and retention before payment.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
