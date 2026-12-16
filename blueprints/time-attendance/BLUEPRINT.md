# Time and attendance

## 1. Purpose

Compare planned shifts with actual attendance, unpaid breaks and reviewed corrections.
Build the first review screen for the shift coordinator. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Shift | `slot` | `member` (User), `starts` (instant), `ends` (instant), `zone` (text) |
| Punch | `source` | `shift` (Shift), `at` (instant), `direction` (text) |
| Timesheet | `key` | `shift` (Shift), `paidMinutes` (int), `version` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `recordPunch` (shift coordinator). Accept the source key and permitted input fields. Check member assignment and deduplicate device events. Keep missing exits open.
- `approveTime` (a reviewer). Require the subject reference, expected revision and recorded decision. Resolve overlaps and breaks, then freeze paid intervals with the correction reason.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The shift coordinator sees assigned work and can call `recordPunch`. A reviewer can inspect the source and call `approveTime` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At shift end flag unmatched arrivals. Queue a revised sheet when a late punch changes a closed period.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Subtracting local clock labels miscounts repeated hours. Retain offsets and original instants.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Shift records by scope, reviewer and pending decision. Open one by `slot`.
- Detail. Show the source, related Timesheet records, changes since review and any failed check. Offer `approveTime` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `minutes` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Shift relationships. Verify that a second account cannot enumerate them.
2. Implement `recordPunch` and the [decision](code/minutes.ts). Replay the first [fixture](code/minutes.test.ts) against the real action.
3. Add `approveTime`, review and recovery. End a shift after midnight across a clock change. Match actual elapsed minutes less breaks.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `minutes`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Shift before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
