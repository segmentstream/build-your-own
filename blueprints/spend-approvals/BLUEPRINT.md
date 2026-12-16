# Spend and approvals

## 1. Purpose

Reserve budget for expenses and advances, then reconcile card receipts and cash returns.
Build the first review screen for the expense clerk. Start with [bookkeeping](../bookkeeping/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Budget | `period` | `currency` (text), `limitMinor` (int) |
| SpendRequest | `reference` | `budget` (Budget), `claimant` (User), `amountMinor` (int) |
| Evidence | `digest` | `request` (SpendRequest), `kind` (text), `appliedMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `submitSpend` (expense clerk). Accept the source key and permitted input fields. Check the category, amount, currency and receipt digest. Mark cash advances outstanding until reconciled.
- `approveSpend` (a reviewer). Require the subject reference, expected revision and recorded decision. Lock the budget, include existing reservations and require a different approver with the right limit.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The expense clerk sees assigned work and can call `submitSpend`. A reviewer can inspect the source and call `approveSpend` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

Match card events to receipts by merchant, currency and reference. Queue ambiguous matches and unused advances.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Ignoring outstanding advances makes the budget look available twice. Include them until settled.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Budget records by scope, reviewer and pending decision. Open one by `period`.
- Detail. Show the source, related Evidence records, changes since review and any failed check. Offer `approveSpend` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `reserve` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Budget relationships. Verify that a second account cannot enumerate them.
2. Implement `submitSpend` and the [decision](code/reserve.ts). Replay the first [fixture](code/reserve.test.ts) against the real action.
3. Add `approveSpend`, review and recovery. Submit two requests that fit individually but exceed the remaining budget together. Reserve only one.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `reserve`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Budget before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
