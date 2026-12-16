# Inventory and purchasing choices

## How are lots allocated?

**Default.** Pick the oldest usable lot at the location.

**Alternative.** Prefer earliest expiry and exclude batches inside the delivery buffer.

Repeat this scenario with the chosen rule and record the expected difference in the project tests. Reserve the last units twice concurrently. Only one reservation succeeds and no movement disappears.

## Intake

Start with one reviewed source for StockLot. When two tools feed the same process, namespace `key` by origin and require a confirmed mapping before merging records. Keep ambiguous matches out of `receiveStock`.

## Rollout

Begin with an internal preview. Run against a second system only after the owner has agreed how to compare outcomes and which system can write. Validate warehouse counts and cost methods with inventory and accounting specialists. Integrate scanners separately.
