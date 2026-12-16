# Model evaluation

## 1. Purpose

Compare model revisions on frozen synthetic cases and block a rollout when required behavior regresses.
Build the first review screen for the evaluation lead. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Suite | `revision` | `promptDigest` (text), `rubric` (text) |
| Evaluation | `key` | `suite` (Suite), `model` (text), `settings` (text) |
| Outcome | `pair` | `evaluation` (Evaluation), `fixture` (text), `passed` (flag), `latencyMs` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `runSuite` (evaluation lead). Accept the source key and permitted input fields. Pin the model identifier, prompt, parameters and dataset. Capture missing results as errors.
- `compareRuns` (a reviewer). Require the subject reference, expected revision and recorded decision. Match cases by fixture and rubric version. Review regressions individually before accepting a baseline.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The evaluation lead sees assigned work and can call `runSuite`. A reviewer can inspect the source and call `compareRuns` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On provider version changes replay the approved suite within a fixed budget and queue new failures.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Comparing different fixture sets hides regressions. Pin the dataset digest and record each omitted case.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Suite records by scope, reviewer and pending decision. Open one by `revision`.
- Detail. Show the source, related Outcome records, changes since review and any failed check. Offer `compareRuns` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `regressions` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Suite relationships. Verify that a second account cannot enumerate them.
2. Implement `runSuite` and the [decision](code/regressions.ts). Replay the first [fixture](code/regressions.test.ts) against the real action.
3. Add `compareRuns`, review and recovery. Drop a failing result from the candidate run. The incomplete set cannot win by average score.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `regressions`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Suite before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
