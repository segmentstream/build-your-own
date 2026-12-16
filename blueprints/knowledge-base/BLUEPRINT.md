# Knowledge base

## 1. Purpose

Answer questions from approved articles while preserving citations and source permissions.
Build the first review screen for the editor. Start with [drive](../drive/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Article | `slug` | `steward` (User) |
| Edition | `key` | `article` (Article), `sourceDigest` (text), `audience` (text), `expires` (instant) |
| Citation | `locator` | `edition` (Edition), `section` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `indexEdition` (editor). Accept the source key and permitted input fields. Split an approved document by section and attach the source edition and permission reference to each chunk.
- `publishEdition` (a reviewer). Require the subject reference, expected revision and recorded decision. Verify every citation and expiry before switching the active edition.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The editor sees assigned work and can call `indexEdition`. A reviewer can inspect the source and call `publishEdition` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On withdrawal invalidate indexed fragments and answer caches by edition. Recheck grants on retrieval.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Filtering only the final link still leaks restricted paragraphs. Filter before retrieval and before output.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Article records by scope, reviewer and pending decision. Open one by `slug`.
- Detail. Show the source, related Citation records, changes since review and any failed check. Offer `publishEdition` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `canCite` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Article relationships. Verify that a second account cannot enumerate them.
2. Implement `indexEdition` and the [decision](code/can-cite.ts). Replay the first [fixture](code/can-cite.test.ts) against the real action.
3. Add `publishEdition`, review and recovery. Withdraw one source after indexing. No cached snippet from it may appear in the next answer.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `canCite`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Article before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
