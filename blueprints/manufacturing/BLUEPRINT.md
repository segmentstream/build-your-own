# Light manufacturing

## 1. Purpose

Turn a versioned bill of materials into a production batch with component traceability and recorded yield.
Build the first review screen for the production planner. Start with [inventory](../inventory/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Recipe | `revision` | `outputSku` (text), `yieldUnits` (int) |
| Ingredient | `line` | `recipe` (Recipe), `sku` (text), `units` (int) |
| Batch | `code` | `recipe` (Recipe), `produced` (int) |
| Consumption | `key` | `batch` (Batch), `lot` (StockLot), `units` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `planBatch` (production planner). Accept the source key and permitted input fields. Expand components for the requested quantity and reserve required lots. Reject circular recipes.
- `completeBatch` (a reviewer). Require the subject reference, expected revision and recorded decision. Record actual input lots, scrap, labor and finished quantity. Reconcile input cost and output valuation.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The production planner sees assigned work and can call `planBatch`. A reviewer can inspect the source and call `completeBatch` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At batch close release unused holds and append consumption and output movements once per batch.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Rounding component demand down can leave the final batch incomplete. Round batch count before expanding materials.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Recipe records by scope, reviewer and pending decision. Open one by `revision`.
- Detail. Show the source, related Consumption records, changes since review and any failed check. Offer `completeBatch` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `requiredUnits` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Recipe relationships. Verify that a second account cannot enumerate them.
2. Implement `planBatch` and the [decision](code/required-units.ts). Replay the first [fixture](code/required-units.test.ts) against the real action.
3. Add `completeBatch`, review and recovery. Change the recipe after picking components. Preserve the old requirements and lot trace for the running batch.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `requiredUnits`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Recipe before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
