# Supplier bill intake

## 1. Purpose

File incoming supplier invoices, check duplicates across channels and prepare a reviewed bill.
Build the first review screen for the accounts clerk. Start with [bookkeeping](../bookkeeping/), [drive](../drive/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Intake | `digest` | `edition` (text), `sender` (text) |
| BillCandidate | `key` | `intake` (Intake), `vendor` (Company), `invoiceNo` (text), `entity` (Company), `currency` (text), `grossMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `extractBill` (accounts clerk). Accept the source key and permitted input fields. Keep the original file edition and propose vendor and totals with field evidence.
- `acceptBill` (a reviewer). Require the subject reference, expected revision and recorded decision. Check the legal entity, supplier reference, arithmetic and any existing bill before creating a draft.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The accounts clerk sees assigned work and can call `extractBill`. A reviewer can inspect the source and call `acceptBill` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On a new file compare the byte digest and business key separately. Route changed copies to an exception queue.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A forwarded invoice can contain fraudulent bank instructions. Require independent vendor verification for bank changes.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Intake records by scope, reviewer and pending decision. Open one by `digest`.
- Detail. Show the source, related BillCandidate records, changes since review and any failed check. Offer `acceptBill` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `classify` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Intake relationships. Verify that a second account cannot enumerate them.
2. Implement `extractBill` and the [decision](code/classify.ts). Replay the first [fixture](code/classify.test.ts) against the real action.
3. Add `acceptBill`, review and recovery. Upload a scan and a PDF of the same bill. Route the second to review even when file digests differ.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `classify`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Intake before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
