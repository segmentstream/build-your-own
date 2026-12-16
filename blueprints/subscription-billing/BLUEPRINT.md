# Subscription billing

## 1. Purpose

Convert plan changes into reviewed invoice adjustments and track failed renewals separately from service delivery.
Build the first review screen for the billing analyst. Start with [bookkeeping](../bookkeeping/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| PlanRate | `edition` | `currency` (text), `periodMinor` (int) |
| Subscription | `code` | `customer` (Company), `rate` (PlanRate), `renews` (date) |
| Change | `reference` | `subscription` (Subscription), `effective` (date), `nextRate` (PlanRate) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `scheduleChange` (billing analyst). Accept the source key and permitted input fields. Freeze old and new prices, billing anchor and effective date. Reject conflicting changes for the same period.
- `approveProration` (a reviewer). Require the subject reference, expected revision and recorded decision. Verify the remaining interval, currency and rounding rule before creating an adjustment draft.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The billing analyst sees assigned work and can call `scheduleChange`. A reviewer can inspect the source and call `approveProration` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

Per renewal generate one invoice draft. On failed payment open follow-up and apply the reviewed grace policy independently.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Using the latest plan price to recompute history changes credits. Preserve both price editions.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter PlanRate records by scope, reviewer and pending decision. Open one by `edition`.
- Detail. Show the source, related Change records, changes since review and any failed check. Offer `approveProration` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `prorate` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the PlanRate relationships. Verify that a second account cannot enumerate them.
2. Implement `scheduleChange` and the [decision](code/prorate.ts). Replay the first [fixture](code/prorate.test.ts) against the real action.
3. Add `approveProration`, review and recovery. Replay a mid-period downgrade. The same credit appears once and the original invoice stays intact.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `prorate`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the PlanRate before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
