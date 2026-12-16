# Sales commissions

## 1. Purpose

Calculate seller shares for paid deals and retain the original split when a refund arrives.
Build the first review screen for the compensation analyst. Start with [crm](../crm/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Plan | `edition` | `rateBps` (int) |
| Credit | `allocation` | `deal` (Deal), `seller` (User), `plan` (Plan), `shareBps` (int) |
| Earning | `sourceKey` | `credit` (Credit), `amountMinor` (int), `period` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `freezeSplit` (compensation analyst). Accept the source key and permitted input fields. Require unique active sellers and shares totaling ten thousand basis points. Snapshot the plan at settlement.
- `approveStatement` (a reviewer). Require the subject reference, expected revision and recorded decision. Reconcile earnings against receipts and prior reversals in the same currency.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The compensation analyst sees assigned work and can call `freezeSplit`. A reviewer can inspect the source and call `approveStatement` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On refund recompute cumulative entitlement using the original plan and append only the delta.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Rounding each partial payment separately drifts from lifetime earnings. Compute cumulative minor units before subtracting prior credit.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Plan records by scope, reviewer and pending decision. Open one by `edition`.
- Detail. Show the source, related Earning records, changes since review and any failed check. Offer `approveStatement` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `adjustment` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Plan relationships. Verify that a second account cannot enumerate them.
2. Implement `freezeSplit` and the [decision](code/adjustment.ts). Replay the first [fixture](code/adjustment.test.ts) against the real action.
3. Add `approveStatement`, review and recovery. Refund a sale after the seller changes teams. Reverse the original split exactly once.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `adjustment`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Plan before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
