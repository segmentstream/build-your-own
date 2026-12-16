# Supplier bill intake choices

## How are invoice numbers normalized?

**Default.** Trim outer spaces and preserve punctuation and case.

**Alternative.** Use a reviewed supplier-specific normalization with collision reporting.

Repeat this scenario with the chosen rule and record the expected difference in the project tests. Upload a scan and a PDF of the same bill. Route the second to review even when file digests differ.

## Intake

Start with one reviewed source for Intake. When two tools feed the same process, namespace `digest` by origin and require a confirmed mapping before merging records. Keep ambiguous matches out of `acceptBill`.

## Rollout

Begin with an internal preview. Run against a second system only after the owner has agreed how to compare outcomes and which system can write. Keep payment execution separate. Have an accountant review tax, credits and posting treatment.
