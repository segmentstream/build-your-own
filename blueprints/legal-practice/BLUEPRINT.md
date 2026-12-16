# Legal practice intake

## 1. Purpose

Screen new matters for conflicts before opening a restricted case file, deadline calendar and time register.
Build the first review screen for the intake specialist. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Matter | `code` | `lead` (User), `state` (text) |
| PartyLink | `pair` | `matter` (Matter), `partyRef` (text), `side` (text) |
| Clearance | `key` | `matter` (Matter), `rosterDigest` (text), `decision` (text) |
| Deadline | `key` | `matter` (Matter), `due` (instant), `verifiedBy` (User) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `screenMatter` (intake specialist). Accept the source key and permitted input fields. Collect minimal party references and check aliases against the restricted conflict index. Return a review flag only.
- `openMatter` (a reviewer). Require the subject reference, expected revision and recorded decision. Require independent clearance of the exact party roster and an explicit team assignment before creating a file.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The intake specialist sees assigned work and can call `screenMatter`. A reviewer can inspect the source and call `openMatter` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

When a party changes suspend clearance and request a new review. Require a second check on critical dates.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Even a search suggestion can reveal another client. Return a generic review state to intake staff.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Matter records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Deadline records, changes since review and any failed check. Offer `openMatter` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `clearance` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Matter relationships. Verify that a second account cannot enumerate them.
2. Implement `screenMatter` and the [decision](code/clearance.ts). Replay the first [fixture](code/clearance.test.ts) against the real action.
3. Add `openMatter`, review and recovery. Clear a matter and then add an adverse party. Block opening until the expanded roster is checked.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `clearance`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Matter before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
