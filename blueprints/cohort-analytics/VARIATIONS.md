# Cohort and lifetime value analysis choices

## How should refunds affect cohorts?

**Default.** Restate the original purchase cohort while preserving the as-of cutoff.

**Alternative.** Show a separate cash movement view by refund date.

Repeat this scenario with the chosen rule and record the expected difference in the project tests. Import a previously missing earlier order. Move the buyer and every repeat purchase to the earlier cohort.

## Intake

Start with one reviewed source for OrderFact. When two tools feed the same process, namespace `source` by origin and require a confirmed mapping before merging records. Keep ambiguous matches out of `publishCohort`.

## Rollout

Begin with an internal preview. Run against a second system only after the owner has agreed how to compare outcomes and which system can write. The example measures net sales per acquired buyer. Attribution, identity matching and margin require separate validation.
