# Practice scheduling and packages

## 1. Purpose

Coordinate appointment packages and administrative eligibility while keeping clinical notes outside the scheduling workflow.
Build the first review screen for the practice scheduler. Start with [booking-scheduling](../booking-scheduling/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| PackagePass | `key` | `holderRef` (text), `credits` (int), `expires` (date) |
| VisitHold | `reference` | `pass` (PackagePass), `booking` (Booking), `state` (text) |
| Eligibility | `key` | `pass` (PackagePass), `checked` (date), `status` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `reserveVisit` (practice scheduler). Accept the source key and permitted input fields. Verify an active package, available credits and current administrative eligibility. Reserve a slot and a credit together.
- `completeVisit` (a reviewer). Require the subject reference, expected revision and recorded decision. Check attendance and record exactly one credit adjustment or approved waiver.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The practice scheduler sees assigned work and can call `reserveVisit`. A reviewer can inspect the source and call `completeVisit` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On cancellation release eligible holds. Refer coverage exceptions to a restricted administrative queue.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A calendar description can reveal sensitive information. Use opaque references and keep reminders generic.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter PackagePass records by scope, reviewer and pending decision. Open one by `key`.
- Detail. Show the source, related Eligibility records, changes since review and any failed check. Offer `completeVisit` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `credits` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the PackagePass relationships. Verify that a second account cannot enumerate them.
2. Implement `reserveVisit` and the [decision](code/credits.ts). Replay the first [fixture](code/credits.test.ts) against the real action.
3. Add `completeVisit`, review and recovery. Attempt two simultaneous holds against the last credit. At most one can commit.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `credits`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the PackagePass before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
