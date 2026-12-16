# Inventory and purchasing

## 1. Purpose

Track lot balances by location, reserve units and replenish stock from purchase orders.
Build the first review screen for the stock controller. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| StockLot | `key` | `location` (text), `sku` (text), `lot` (text) |
| Movement | `event` | `lot` (StockLot), `units` (int), `costMinor` (int) |
| Reservation | `line` | `lot` (StockLot), `held` (int) |
| PurchaseLine | `reference` | `vendor` (Company), `ordered` (int), `received` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `reserveUnits` (stock controller). Accept the source key and permitted input fields. Lock location and lot, subtract active holds and reject excess demand. Track purchase requests separately.
- `receiveStock` (a reviewer). Require the subject reference, expected revision and recorded decision. Match the purchase line and append a receipt with lot and landed cost. Require review of overdelivery.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The stock controller sees assigned work and can call `reserveUnits`. A reviewer can inspect the source and call `receiveStock` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

After each movement recompute available stock and suggest a reorder net of open inbound quantities. Reconcile valuation with the ledger before posting.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Counting ordered goods as physical stock creates false availability. Include them only in purchase planning.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter StockLot records by scope, reviewer and pending decision. Open one by `key`.
- Detail. Show the source, related PurchaseLine records, changes since review and any failed check. Offer `receiveStock` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `reorder` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the StockLot relationships. Verify that a second account cannot enumerate them.
2. Implement `reserveUnits` and the [decision](code/reorder.ts). Replay the first [fixture](code/reorder.test.ts) against the real action.
3. Add `receiveStock`, review and recovery. Reserve the last units twice concurrently. Only one reservation succeeds and no movement disappears.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `reorder`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the StockLot before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
