# Wholesale buyer portal

## 1. Purpose

Show company-specific prices and validate wholesale orders against buyer authority and pack sizes.
Build the first review screen for the trade coordinator. Start with [product-orders](../product-orders/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| BuyerGrant | `pair` | `buyer` (User), `company` (Company), `expires` (instant) |
| TradeTerm | `edition` | `company` (Company), `currency` (text), `minimumMinor` (int) |
| PackRule | `key` | `term` (TradeTerm), `sku` (text), `pack` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `previewBasket` (trade coordinator). Accept the source key and permitted input fields. Resolve the buyer company from active grants before loading its price list. Group quantities per SKU.
- `submitBasket` (a reviewer). Require the subject reference, expected revision and recorded decision. Recheck access, pack multiples, minimum order, credit status and the current tariff before accepting.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The trade coordinator sees assigned work and can call `previewBasket`. A reviewer can inspect the source and call `submitBasket` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On grant or tariff changes expire cached quotes and require confirmation of changed baskets.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Caching by SKU alone exposes negotiated prices. Include company and term edition and prevent shared caching.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter BuyerGrant records by scope, reviewer and pending decision. Open one by `pair`.
- Detail. Show the source, related PackRule records, changes since review and any failed check. Offer `submitBasket` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `validPacks` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the BuyerGrant relationships. Verify that a second account cannot enumerate them.
2. Implement `previewBasket` and the [decision](code/valid-packs.ts). Replay the first [fixture](code/valid-packs.test.ts) against the real action.
3. Add `submitBasket`, review and recovery. Switch companies in a second tab before checkout. Block the first basket from using the second company’s terms.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `validPacks`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the BuyerGrant before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
