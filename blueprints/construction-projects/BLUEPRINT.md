# Construction projects

## 1. Purpose

Track requests for information, submittals, signed changes and retained balances by construction package.
Build the first review screen for the contract administrator. Start with [drive](../drive/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Package | `code` | `contractor` (Company), `budgetMinor` (int) |
| Submittal | `reference` | `package` (Package), `kind` (text), `due` (date), `edition` (text) |
| ChangeOrder | `number` | `package` (Package), `deltaMinor` (int), `status` (text) |
| Certificate | `key` | `package` (Package), `grossMinor` (int), `retentionMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `submitChange` (contract administrator). Accept the source key and permitted input fields. Link the affected drawing and RFI, estimate the schedule impact and record a pending amount.
- `approveChange` (a reviewer). Require the subject reference, expected revision and recorded decision. Verify delegated authority and signed evidence before revising the committed budget.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The contract administrator sees assigned work and can call `submitChange`. A reviewer can inspect the source and call `approveChange` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On certificate review reconcile prior certified work, retention and approved changes. Route overdue RFIs separately.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. An RFI answer can be mistaken for authorization to spend. Require a distinct signed change order.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Package records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Certificate records, changes since review and any failed check. Offer `approveChange` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `committed` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Package relationships. Verify that a second account cannot enumerate them.
2. Implement `submitChange` and the [decision](code/committed.ts). Replay the first [fixture](code/committed.test.ts) against the real action.
3. Add `approveChange`, review and recovery. Attach a proposed change to a drawing. The committed total stays unchanged until approval.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `committed`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Package before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
