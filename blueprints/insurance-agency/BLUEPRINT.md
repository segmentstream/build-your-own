# Insurance agency operations

## 1. Purpose

Track policy terms, carrier responses, claim follow-ups and renewal work without inferring coverage.
Build the first review screen for the renewal coordinator. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| PolicyTerm | `key` | `carrier` (Company), `holder` (Contact), `ends` (date) |
| Renewal | `pair` | `term` (PolicyTerm), `owner` (User), `state` (text) |
| ClaimFollowup | `reference` | `term` (PolicyTerm), `next` (date) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `prepareRenewal` (renewal coordinator). Accept the source key and permitted input fields. Confirm the exact policy term and contact permission. Open one review per expiring term.
- `recordResponse` (a reviewer). Require the subject reference, expected revision and recorded decision. Check carrier evidence and effective dates before marking a successor term confirmed.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The renewal coordinator sees assigned work and can call `prepareRenewal`. A reviewer can inspect the source and call `recordResponse` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

Each day queue unconfirmed renewals inside the review window and overdue claim follow-ups. Compare commission statements separately.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A sent proposal can be mistaken for active coverage. Distinguish offered, accepted and confirmed terms.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter PolicyTerm records by scope, reviewer and pending decision. Open one by `key`.
- Detail. Show the source, related ClaimFollowup records, changes since review and any failed check. Offer `recordResponse` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `renewal` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the PolicyTerm relationships. Verify that a second account cannot enumerate them.
2. Implement `prepareRenewal` and the [decision](code/renewal.ts). Replay the first [fixture](code/renewal.test.ts) against the real action.
3. Add `recordResponse`, review and recovery. Receive a quote for an expiring term. Keep the renewal outstanding until binding evidence is reviewed.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `renewal`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the PolicyTerm before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
