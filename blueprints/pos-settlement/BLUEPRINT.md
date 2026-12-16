# Point-of-sale settlement

## 1. Purpose

Reconcile register shifts and calculate brand balances from sales, returns and consignment agreements.
Build the first review screen for the settlement clerk. Start with [bookkeeping](../bookkeeping/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| RegisterShift | `key` | `store` (text), `currency` (text), `openingMinor` (int) |
| TillEvent | `key` | `shift` (RegisterShift), `brand` (Company), `kind` (text), `amountMinor` (int) |
| BrandStatement | `key` | `brand` (Company), `period` (text), `agreementVersion` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `loadShift` (settlement clerk). Accept the source key and permitted input fields. Verify source sequence, tender and signed transaction lines. Link returns to original sales.
- `approveSettlement` (a reviewer). Require the subject reference, expected revision and recorded decision. Reconcile counted cash and noncash tenders separately before allocating each brand’s net proceeds.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The settlement clerk sees assigned work and can call `loadShift`. A reviewer can inspect the source and call `approveSettlement` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At shift close compare control totals and queue differences. Reopen brand calculations through adjustment entries.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Treating card sales as drawer cash creates false shortages. Reconcile each tender independently.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter RegisterShift records by scope, reviewer and pending decision. Open one by `key`.
- Detail. Show the source, related BrandStatement records, changes since review and any failed check. Offer `approveSettlement` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `cashGap` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the RegisterShift relationships. Verify that a second account cannot enumerate them.
2. Implement `loadShift` and the [decision](code/cash-gap.ts). Replay the first [fixture](code/cash-gap.test.ts) against the real action.
3. Add `approveSettlement`, review and recovery. Return an item from an earlier shift. Reverse the original brand share once and keep the earlier statement intact.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `cashGap`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the RegisterShift before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
