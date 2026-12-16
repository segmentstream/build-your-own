# Receivables follow-up

## 1. Purpose

Prioritize overdue invoices and suspend collection drafts when receipts, disputes or payment promises change.
Build the first review screen for the credit controller. Start with [bookkeeping](../bookkeeping/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| CollectionCase | `key` | `invoiceRef` (text), `due` (date), `owner` (User) |
| Promise | `key` | `caseRef` (CollectionCase), `until` (date) |
| Reminder | `step` | `caseRef` (CollectionCase), `basisMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `prepareReminder` (credit controller). Accept the source key and permitted input fields. Recompute the open balance from allocations and credits and check outstanding disputes.
- `releaseReminder` (a reviewer). Require the subject reference, expected revision and recorded decision. Verify legal entity, current balance, approved wording and billing contact before reserving delivery.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The credit controller sees assigned work and can call `prepareReminder`. A reviewer can inspect the source and call `releaseReminder` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At business day start queue the next eligible step once per invoice. Invalidate stale drafts on settlement.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Payment feeds can lag the bank. Flag stale reconciliation dates and hold dispatch.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter CollectionCase records by scope, reviewer and pending decision. Open one by `key`.
- Detail. Show the source, related Reminder records, changes since review and any failed check. Offer `releaseReminder` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `due` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the CollectionCase relationships. Verify that a second account cannot enumerate them.
2. Implement `prepareReminder` and the [decision](code/due.ts). Replay the first [fixture](code/due.test.ts) against the real action.
3. Add `releaseReminder`, review and recovery. Apply a full payment after drafting. A queued reminder must stop.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `due`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the CollectionCase before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
