# Cohort and lifetime value analysis

## 1. Purpose

Measure returning customers and lifetime net sales by acquisition cohort using a consistent order history.
Build the first review screen for the growth analyst. Start with [marketing-analytics](../marketing-analytics/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| OrderFact | `source` | `buyerKey` (text), `purchased` (date), `currency` (text), `netMinor` (int) |
| RefundFact | `source` | `order` (OrderFact), `amountMinor` (int) |
| CohortSnapshot | `key` | `period` (text), `cutoff` (instant) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `stageOrders` (growth analyst). Accept the source key and permitted input fields. Deduplicate paid order identities and link refunds to their original orders. Resolve customer merges before finding first purchase.
- `publishCohort` (a reviewer). Require the subject reference, expected revision and recorded decision. Compare cohort totals to the same currency and cutoff in the order ledger. Flag incomplete history.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The growth analyst sees assigned work and can call `stageOrders`. A reviewer can inspect the source and call `publishCohort` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On late orders recompute the buyer’s first date and all affected periods. Keep prior published cutoffs reproducible.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Comparing young and mature cohorts at different ages biases retention. Align observation windows and mark immature cells.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter OrderFact records by scope, reviewer and pending decision. Open one by `source`.
- Detail. Show the source, related CohortSnapshot records, changes since review and any failed check. Offer `publishCohort` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `netPerBuyer` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the OrderFact relationships. Verify that a second account cannot enumerate them.
2. Implement `stageOrders` and the [decision](code/net-per-buyer.ts). Replay the first [fixture](code/net-per-buyer.test.ts) against the real action.
3. Add `publishCohort`, review and recovery. Import a previously missing earlier order. Move the buyer and every repeat purchase to the earlier cohort.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `netPerBuyer`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the OrderFact before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
