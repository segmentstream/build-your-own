# Payroll preparation

## 1. Purpose

Assemble approved time, contract terms and deductions into a private draft pay statement.
Build the first review screen for the payroll preparer. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Employment | `reference` | `worker` (User), `termsEdition` (text), `currency` (text) |
| PayRun | `period` | `cutoff` (instant) |
| PayLine | `key` | `run` (PayRun), `employment` (Employment), `kind` (text), `amountMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `collectInputs` (payroll preparer). Accept the source key and permitted input fields. Select the contract effective on each work date and deduplicate approved time entries. Flag missing terms.
- `approveDraft` (a reviewer). Require the subject reference, expected revision and recorded decision. Reconcile totals with the source register and require independent authorization before making an individual statement visible.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The payroll preparer sees assigned work and can call `collectInputs`. A reviewer can inspect the source and call `approveDraft` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At cutoff freeze the input manifest. Route subsequent corrections to an adjustment run.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Run-level access can expose everyone’s pay. Enforce access on each statement, attachment and export.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Employment records by scope, reviewer and pending decision. Open one by `reference`.
- Detail. Show the source, related PayLine records, changes since review and any failed check. Offer `approveDraft` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `netDraft` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Employment relationships. Verify that a second account cannot enumerate them.
2. Implement `collectInputs` and the [decision](code/net-draft.ts). Replay the first [fixture](code/net-draft.test.ts) against the real action.
3. Add `approveDraft`, review and recovery. Open two workers’ statements under one run. Each worker can fetch only their own statement and no peer totals.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `netDraft`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Employment before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
