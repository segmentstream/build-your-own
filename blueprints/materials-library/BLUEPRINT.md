# Materials library

## 1. Purpose

Compare finish samples and furniture variants against room dimensions, placement constraints and usage rights.
Build the first review screen for the specification editor. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Material | `sku` | `supplier` (Company), `finish` (text), `unit` (text) |
| Variant | `edition` | `material` (Material), `widthMm` (int), `depthMm` (int), `rights` (text) |
| Placement | `slot` | `variant` (Variant), `room` (text), `rotation` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `registerVariant` (specification editor). Accept the source key and permitted input fields. Normalize dimensions to millimetres and pin swatch, supplier revision and reproduction rights.
- `selectVariant` (a reviewer). Require the subject reference, expected revision and recorded decision. Check the rotated footprint, clearance and intended audience before adding a selection to a project.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The specification editor sees assigned work and can call `registerVariant`. A reviewer can inspect the source and call `selectVariant` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On supplier revision flag affected selections for comparison. Preserve the approved edition until an explicit substitution.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A thumbnail hides physical scale. Store source units and verify dimensions against a trusted specification.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Material records by scope, reviewer and pending decision. Open one by `sku`.
- Detail. Show the source, related Placement records, changes since review and any failed check. Offer `selectVariant` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `fits` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Material relationships. Verify that a second account cannot enumerate them.
2. Implement `registerVariant` and the [decision](code/fits.ts). Replay the first [fixture](code/fits.test.ts) against the real action.
3. Add `selectVariant`, review and recovery. Rotate a rectangular piece by a quarter turn. Reject it when the depth exceeds the remaining space.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `fits`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Material before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
