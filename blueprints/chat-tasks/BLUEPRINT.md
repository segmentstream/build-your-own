# Tasks from chat

## 1. Purpose

Capture a task in a conversation, assign work and return a verified progress report to an authorized destination.
Build the first review screen for the dispatcher. Start with [company-agent](../company-agent/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| WorkItem | `messageKey` | `requester` (User), `assignee` (User), `scope` (text) |
| Attempt | `key` | `item` (WorkItem), `generation` (int), `state` (text) |
| WorkReport | `receipt` | `attempt` (Attempt), `evidence` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `captureTask` (dispatcher). Accept the source key and permitted input fields. Deduplicate the source message, clarify acceptance criteria and bind the private return destination.
- `acceptReport` (a reviewer). Require the subject reference, expected revision and recorded decision. Check the current attempt and reporting identity. Validate evidence before recording completion.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The dispatcher sees assigned work and can call `captureTask`. A reviewer can inspect the source and call `acceptReport` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On reassignment invalidate old attempts. On a final report recheck audience and offer a private status update.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Chat membership changes after assignment. Avoid posting detailed results to an earlier group without rechecking visibility.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter WorkItem records by scope, reviewer and pending decision. Open one by `messageKey`.
- Detail. Show the source, related WorkReport records, changes since review and any failed check. Offer `acceptReport` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `currentReport` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the WorkItem relationships. Verify that a second account cannot enumerate them.
2. Implement `captureTask` and the [decision](code/current-report.ts). Replay the first [fixture](code/current-report.test.ts) against the real action.
3. Add `acceptReport`, review and recovery. Reassign an unfinished task and deliver a late success from the old assignee. Keep the new attempt active.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `currentReport`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the WorkItem before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
