# Product feedback

## 1. Purpose

Collect in-app suggestions, combine duplicate requests and follow up with each reporter privately.
Build the first review screen for the product analyst. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Suggestion | `token` | `reporter` (Contact), `submitted` (instant) |
| Topic | `code` | `owner` (User), `status` (text) |
| Endorsement | `pair` | `topic` (Topic), `reporter` (Contact) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `captureIdea` (product analyst). Accept the source key and permitted input fields. Accept one submission per app event and keep its original audience.
- `mergeTopics` (a reviewer). Require the subject reference, expected revision and recorded decision. Move unique endorsements to the chosen topic and retain redirects for old references.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The product analyst sees assigned work and can call `captureIdea`. A reviewer can inspect the source and call `mergeTopics` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On a release queue one follow-up draft per opted-in reporter and topic.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Publishing raw suggestions exposes contextual details. Write a separate curated public summary.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Suggestion records by scope, reviewer and pending decision. Open one by `token`.
- Detail. Show the source, related Endorsement records, changes since review and any failed check. Offer `mergeTopics` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `supporters` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Suggestion relationships. Verify that a second account cannot enumerate them.
2. Implement `captureIdea` and the [decision](code/supporters.ts). Replay the first [fixture](code/supporters.test.ts) against the real action.
3. Add `mergeTopics`, review and recovery. Merge two topics with a common supporter. The resulting topic counts that supporter once.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `supporters`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Suggestion before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
