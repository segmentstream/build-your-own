# Editorial CMS and changelog

## 1. Purpose

Review page revisions, schedule an edition and derive a public changelog from published material.
Build the first review screen for the publisher. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Page | `slug` | `locale` (text) |
| PageRevision | `digest` | `page` (Page), `author` (User) |
| Publication | `key` | `revision` (PageRevision), `starts` (instant), `state` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `stagePage` (publisher). Accept the source key and permitted input fields. Validate the locale, unique route, sanitized content and asset references. Render an isolated preview.
- `publishPage` (a reviewer). Require the subject reference, expected revision and recorded decision. Compare the approved edition with the staged bytes and atomically replace the public pointer.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The publisher sees assigned work and can call `stagePage`. A reviewer can inspect the source and call `publishPage` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

After publication rebuild indexes and the changelog for that edition. On withdrawal invalidate cached pages.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A public search index can reveal draft titles. Generate it exclusively from released editions.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Page records by scope, reviewer and pending decision. Open one by `slug`.
- Detail. Show the source, related Publication records, changes since review and any failed check. Offer `publishPage` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `visible` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Page relationships. Verify that a second account cannot enumerate them.
2. Implement `stagePage` and the [decision](code/visible.ts). Replay the first [fixture](code/visible.test.ts) against the real action.
3. Add `publishPage`, review and recovery. Schedule a post and save another draft before publication. Never expose unreviewed content.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `visible`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Page before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
