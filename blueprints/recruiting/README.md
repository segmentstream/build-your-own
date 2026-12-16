# Recruiting

Coordinate applications and structured interviews while keeping scorecards independent and retention time-limited.

**Alternative to** Greenhouse, Lever, Workable for this workflow. Preview.

## What you get

- Pin the job criteria and panel members.
- Require independent submitted scorecards from all required reviewers.
- At the retention deadline queue deletion review, including derived attachments and applicable holds.
- After all required cards are submitted.
- Check the result with a worked example (panel ready).

## Run the code

[Decision](code/ready-for-debrief.ts) · [Tests](code/ready-for-debrief.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/recruiting/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the recruiting blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Submit two versions of one interviewer’s card. Withhold peer feedback until the other interviewer submits.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [booking-scheduling](../booking-scheduling/), [hr-leave](../hr-leave/).

## Limits

Review hiring, accessibility and retention policy with qualified advisers. Exclude automated hiring decisions.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
