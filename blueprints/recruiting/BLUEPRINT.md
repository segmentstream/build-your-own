# Recruiting

## 1. Purpose

Coordinate applications and structured interviews while keeping scorecards independent and retention time-limited.
Build the first review screen for the hiring coordinator. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Opening | `code` | `owner` (User), `rubric` (text) |
| Application | `key` | `opening` (Opening), `candidateRef` (text), `expires` (date) |
| Scorecard | `pair` | `application` (Application), `interviewer` (User), `submitted` (flag) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `schedulePanel` (hiring coordinator). Accept the source key and permitted input fields. Pin the job criteria and panel members. Restrict candidate materials to the assigned panel.
- `openDebrief` (a reviewer). Require the subject reference, expected revision and recorded decision. Require independent submitted scorecards from all required reviewers. Keep hiring decisions with authorized people.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The hiring coordinator sees assigned work and can call `schedulePanel`. A reviewer can inspect the source and call `openDebrief` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At the retention deadline queue deletion review, including derived attachments and applicable holds.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Copying candidate fields into a calendar invites wider access. Share a time and a permission-checked reference only.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Opening records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Scorecard records, changes since review and any failed check. Offer `openDebrief` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `readyForDebrief` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Opening relationships. Verify that a second account cannot enumerate them.
2. Implement `schedulePanel` and the [decision](code/ready-for-debrief.ts). Replay the first [fixture](code/ready-for-debrief.test.ts) against the real action.
3. Add `openDebrief`, review and recovery. Submit two versions of one interviewer’s card. Withhold peer feedback until the other interviewer submits.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `readyForDebrief`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Opening before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
