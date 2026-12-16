# Projects and billable time

## 1. Purpose

Track project budgets, time entries and retainer consumption before preparing invoice lines.
Build the first review screen for the project manager. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Project | `code` | `customer` (Company), `budgetMinutes` (int) |
| TimeEntry | `key` | `project` (Project), `worker` (User), `minutes` (int), `billable` (flag) |
| Retainer | `period` | `project` (Project), `included` (int) |
| InvoiceLink | `pair` | `entry` (TimeEntry), `invoiceRef` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `logTime` (project manager). Accept the source key and permitted input fields. Check project assignment, overlapping entries and billable category. Freeze the applicable rate.
- `approveTime` (a reviewer). Require the subject reference, expected revision and recorded decision. Verify the time period and remaining retainer. Reserve each approved entry for at most one invoice line.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The project manager sees assigned work and can call `logTime`. A reviewer can inspect the source and call `approveTime` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At period close compare approved time against budget and prepare overage drafts with source links.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Applying the full retainer per invoice underbills overages. Track cumulative approved minutes by period.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Project records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related InvoiceLink records, changes since review and any failed check. Offer `approveTime` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `overage` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Project relationships. Verify that a second account cannot enumerate them.
2. Implement `logTime` and the [decision](code/overage.ts). Replay the first [fixture](code/overage.test.ts) against the real action.
3. Add `approveTime`, review and recovery. Invoice two batches in the same period. Consume included minutes once across both batches.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `overage`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Project before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
