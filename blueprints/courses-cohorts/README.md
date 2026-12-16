# Courses and cohorts

Enroll learners into a dated cohort, track required lessons and prepare completion certificates.

**Alternative to** Teachable, Kajabi for this workflow. Preview.

## What you get

- Verify an accepted invitation or payment entitlement and freeze the required curriculum.
- Require all mandatory lessons, passed assessments and active enrollment before recording an award.
- On enrollment refund withdraw future lesson access and flag any issued award for policy review.
- Keep each enrollment on its original edition.
- Check the result with a worked example (all required).

## Run the code

[Decision](code/complete.ts) · [Tests](code/complete.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/courses-cohorts/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the courses-cohorts blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Replay the same lesson completion twice. A different missing lesson still blocks certification.
```

## How it fits

Start with [Foundation](../../foundation/FOUNDATION.md). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [membership-classes](../membership-classes/), [digital-delivery](../digital-delivery/).

## Limits

Keep payment and refund processing external. Verify accreditation and certificate wording independently.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
