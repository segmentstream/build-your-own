# Cloud cost allocation

## 1. Purpose

Allocate a cloud invoice across products by measured usage and flag unexplained margin changes.
Build the first review screen for the cost analyst. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Charge | `line` | `period` (text), `service` (text), `currency` (text), `amountMinor` (int) |
| UsageBucket | `key` | `line` (Charge), `product` (text), `units` (int) |
| CostShare | `key` | `bucket` (UsageBucket), `amountMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `importCharges` (cost analyst). Accept the source key and permitted input fields. Deduplicate invoice lines and align meter windows with the billing period.
- `approveAllocation` (a reviewer). Require the subject reference, expected revision and recorded decision. Compare direct tags and shared weights, then reconcile assigned and unallocated costs to each invoice.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The cost analyst sees assigned work and can call `importCharges`. A reviewer can inspect the source and call `approveAllocation` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On a late credit revise the allocation and compare product margin to the prior accepted version.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Excluding untagged resources artificially raises margin. Publish residual costs alongside allocated totals.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Charge records by scope, reviewer and pending decision. Open one by `line`.
- Detail. Show the source, related CostShare records, changes since review and any failed check. Offer `approveAllocation` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `splitCost` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Charge relationships. Verify that a second account cannot enumerate them.
2. Implement `importCharges` and the [decision](code/split-cost.ts). Replay the first [fixture](code/split-cost.test.ts) against the real action.
3. Add `approveAllocation`, review and recovery. Load a charge with no measured usage. Preserve the entire amount as unallocated.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `splitCost`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Charge before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
