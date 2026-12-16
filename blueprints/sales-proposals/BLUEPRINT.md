# Sales proposals

## 1. Purpose

Compare available options for a deal and prepare a time-limited quote whose PDF matches the reviewed price.
Build the first review screen for the sales rep. Start with [crm](../crm/), [drive](../drive/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Proposal | `reference` | `deal` (Deal), `currency` (text), `expires` (instant), `revision` (int) |
| QuoteLine | `position` | `proposal` (Proposal), `sku` (text), `quantity` (int), `unitMinor` (int), `rateEdition` (text) |
| QuoteFile | `digest` | `proposal` (Proposal), `edition` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `prepareQuote` (sales rep). Accept the source key and permitted input fields. Resolve requested quantities against the active price book and inventory. Keep rejected options with reasons and freeze selected lines.
- `approveQuote` (a reviewer). Require the subject reference, expected revision and recorded decision. Recalculate lines from the trusted source, verify availability and expiry, then bind the PDF digest to the deal, recipient and quote version.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The sales rep sees assigned work and can call `prepareQuote`. A reviewer can inspect the source and call `approveQuote` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

Invalidate approvals on tariff or stock changes. At dispatch check terms again, then record the delivery receipt on the deal.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A rounded display total can hide a changed unit rate. Compare line identities, tax treatment and exact amounts before release.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Proposal records by scope, reviewer and pending decision. Open one by `reference`.
- Detail. Show the source, related QuoteFile records, changes since review and any failed check. Offer `approveQuote` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `quoteTotal` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Proposal relationships. Verify that a second account cannot enumerate them.
2. Implement `prepareQuote` and the [decision](code/quote-total.ts). Replay the first [fixture](code/quote-total.test.ts) against the real action.
3. Add `approveQuote`, review and recovery. Change a rate after PDF generation. The old bytes must never be sent as a new offer.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `quoteTotal`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Proposal before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
