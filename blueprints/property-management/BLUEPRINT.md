# Property management

## 1. Purpose

Manage unit leases, rent schedules, maintenance and owner statements with separate tenant access.
Build the first review screen for the property manager. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Unit | `code` | `owner` (Contact) |
| Lease | `reference` | `unit` (Unit), `tenant` (Contact), `starts` (date), `ends` (date) |
| RentDue | `key` | `lease` (Lease), `due` (date), `amountMinor` (int) |
| Repair | `key` | `unit` (Unit), `state` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `registerLease` (property manager). Accept the source key and permitted input fields. Check exclusive occupancy dates and approved rent terms before generating due rows.
- `closeStatement` (a reviewer). Require the subject reference, expected revision and recorded decision. Verify allocations, maintenance charges and ownership periods before releasing an owner statement.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The property manager sees assigned work and can call `registerLease`. A reviewer can inspect the source and call `closeStatement` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At each due date reconcile payments and flag arrears for review. Route maintenance separately from financial records.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Unit-based access can expose a previous resident’s requests. Bind tenant views to lease identity and dates.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Unit records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Repair records, changes since review and any failed check. Offer `closeStatement` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `overlap` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Unit relationships. Verify that a second account cannot enumerate them.
2. Implement `registerLease` and the [decision](code/overlap.ts). Replay the first [fixture](code/overlap.test.ts) against the real action.
3. Add `closeStatement`, review and recovery. Start a new lease on the previous lease’s exclusive end day. Keep past tenant records inaccessible to the new tenant.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `overlap`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Unit before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
