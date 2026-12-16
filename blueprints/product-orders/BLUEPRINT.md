# Catalog and orders

## 1. Purpose

Publish product variants, capture an order at a known price and let buyers track only their own orders.
Build the first review screen for the order coordinator. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Product | `slug` | `title` (text) |
| ItemVariant | `sku` | `product` (Product), `option` (text), `imageEdition` (text), `active` (flag) |
| SalesOrder | `reference` | `buyer` (Contact), `currency` (text) |
| OrderLine | `key` | `order` (SalesOrder), `variant` (ItemVariant), `units` (int), `priceMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `buildCart` (order coordinator). Accept the source key and permitted input fields. Resolve an active SKU per selection and load current prices server-side. Reject unknown variants.
- `acceptOrder` (a reviewer). Require the subject reference, expected revision and recorded decision. Reprice the complete cart, confirm any change with the buyer and reserve stock before confirming.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The order coordinator sees assigned work and can call `buildCart`. A reviewer can inspect the source and call `acceptOrder` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

After confirmation send a unique fulfillment request per order line. Track partial shipments and remaining quantities.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Resolving orders through the current catalog changes historical statements. Keep immutable line snapshots.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Product records by scope, reviewer and pending decision. Open one by `slug`.
- Detail. Show the source, related OrderLine records, changes since review and any failed check. Offer `acceptOrder` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `remaining` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Product relationships. Verify that a second account cannot enumerate them.
2. Implement `buildCart` and the [decision](code/remaining.ts). Replay the first [fixture](code/remaining.test.ts) against the real action.
3. Add `acceptOrder`, review and recovery. Change the catalog price after order confirmation. Historical totals stay fixed and another buyer cannot open the order.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `remaining`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Product before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
