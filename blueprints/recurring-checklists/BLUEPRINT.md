# Recurring checklists

## 1. Purpose

Create recurring duties from versioned checklists and keep evidence of each completed occurrence.
Build the first review screen for the operations lead. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Checklist | `code` | `version` (int), `zone` (text), `cadence` (text) |
| Occurrence | `slot` | `checklist` (Checklist), `owner` (User), `due` (instant) |
| StepResult | `key` | `occurrence` (Occurrence), `step` (text), `evidence` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `scheduleDuty` (operations lead). Accept the source key and permitted input fields. Resolve the local due date and create one occurrence per template, site and scheduled slot.
- `closeDuty` (a reviewer). Require the subject reference, expected revision and recorded decision. Check all required steps against the pinned version. Preserve waived steps with author and reason.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The operations lead sees assigned work and can call `scheduleDuty`. A reviewer can inspect the source and call `closeDuty` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On each schedule tick fill missing slots up to a bounded horizon. Report overdue items once per escalation level.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A retry keyed by execution time creates duplicate duties. Key by the planned slot and site.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Checklist records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related StepResult records, changes since review and any failed check. Offer `closeDuty` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `missing` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Checklist relationships. Verify that a second account cannot enumerate them.
2. Implement `scheduleDuty` and the [decision](code/missing.ts). Replay the first [fixture](code/missing.test.ts) against the real action.
3. Add `closeDuty`, review and recovery. Edit the template after a checklist opens. Existing work still requires its original steps.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `missing`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Checklist before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
