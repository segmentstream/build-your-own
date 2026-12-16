# Bank reconciliation

## 1. Purpose

Extend the journal with bank statement controls, transfer pairing and reviewed matching exceptions.
Build the first review screen for the reconciliation clerk. Start with [bookkeeping](../bookkeeping/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Statement | `key` | `account` (text), `currency` (text), `openingMinor` (int), `closingMinor` (int) |
| BankLine | `source` | `statement` (Statement), `amountMinor` (int), `reference` (text) |
| Match | `key` | `line` (BankLine), `ledgerRef` (text), `appliedMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `stageStatement` (reconciliation clerk). Accept the source key and permitted input fields. Verify the opening balance, signed movements and closing balance. Detect overlaps with prior imports.
- `confirmMatch` (a reviewer). Require the subject reference, expected revision and recorded decision. Lock the line and candidate ledger rows, compare remaining amounts and prohibit reuse of a settled balance.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The reconciliation clerk sees assigned work and can call `stageStatement`. A reviewer can inspect the source and call `confirmMatch` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On import propose opposite transfer legs across owned accounts. Hold ambiguous pairs and fees for separate review.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Blindly pairing equal amounts can hide unrelated transactions. Check account ownership, direction, reference and date.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Statement records by scope, reviewer and pending decision. Open one by `key`.
- Detail. Show the source, related Match records, changes since review and any failed check. Offer `confirmMatch` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `reconciles` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Statement relationships. Verify that a second account cannot enumerate them.
2. Implement `stageStatement` and the [decision](code/reconciles.ts). Replay the first [fixture](code/reconciles.test.ts) against the real action.
3. Add `confirmMatch`, review and recovery. Import both sides of an internal transfer. Clear the two bank legs without creating sales or expenses.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `reconciles`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Statement before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
