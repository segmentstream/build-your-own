# Sales coaching

## 1. Purpose

Compare responses to fictional sales conversations using a common rubric and turn reviewed lessons into guidance.
Build the first review screen for the sales coach. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Scenario | `code` | `rubricVersion` (int) |
| PracticeRun | `token` | `scenario` (Scenario), `variant` (text) |
| Mark | `key` | `run` (PracticeRun), `criterion` (text), `score` (int), `critical` (flag) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `startRound` (sales coach). Accept the source key and permitted input fields. Freeze the rubric and generate the same invented customer objections for both variants.
- `acceptLesson` (a reviewer). Require the subject reference, expected revision and recorded decision. Compare only complete paired results and inspect critical misses before approving a playbook change.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The sales coach sees assigned work and can call `startRound`. A reviewer can inspect the source and call `acceptLesson` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

After both variants finish queue blind review per scenario and rubric version.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Showing model names biases reviewers. Shuffle blind labels and preserve the hidden pairing.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Scenario records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Mark records, changes since review and any failed check. Offer `acceptLesson` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `qualifies` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Scenario relationships. Verify that a second account cannot enumerate them.
2. Implement `startRound` and the [decision](code/qualifies.ts). Replay the first [fixture](code/qualifies.test.ts) against the real action.
3. Add `acceptLesson`, review and recovery. Fail the accuracy criterion while improving tone. Block promotion of the variant.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `qualifies`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Scenario before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
