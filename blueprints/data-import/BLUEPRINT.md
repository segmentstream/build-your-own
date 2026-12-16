# Data import kit

## 1. Purpose

Dry-run historical imports, restore relationships and prove parity at a controlled cutover.
Build the first review screen for the migration operator. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| ImportRun | `batch` | `source` (text), `cutoff` (instant), `schemaVersion` (text) |
| Mapping | `sourceKey` | `destination` (text), `digest` (text) |
| Checkpoint | `partition` | `run` (ImportRun), `cursor` (text), `accepted` (int), `rejected` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `planImport` (migration operator). Accept the source key and permitted input fields. Validate schema, source keys, dependencies and row counts. Preview creates and conflicts without changing live records.
- `applyBatch` (a reviewer). Require the subject reference, expected revision and recorded decision. Require an approved dry-run digest, upsert parents before children and persist the cursor with committed writes.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The migration operator sees assigned work and can call `planImport`. A reviewer can inspect the source and call `applyBatch` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

Resume at the last committed partition. Reconcile counts, totals and orphan references before switching writers. Suppress historical notifications.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A row offset shifts when the source changes. Use a stable ordered cursor and immutable snapshot.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter ImportRun records by scope, reviewer and pending decision. Open one by `batch`.
- Detail. Show the source, related Checkpoint records, changes since review and any failed check. Offer `applyBatch` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `plan` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the ImportRun relationships. Verify that a second account cannot enumerate them.
2. Implement `planImport` and the [decision](code/plan.ts). Replay the first [fixture](code/plan.test.ts) against the real action.
3. Add `applyBatch`, review and recovery. Crash after a committed batch and replay it. Keep one destination record per source identity and send no historical messages.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `plan`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the ImportRun before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
