# Digital product delivery

## 1. Purpose

Issue a buyer-specific download for a paid digital product and revoke future access after a refund.
Build the first review screen for the fulfillment operator. Start with [drive](../drive/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| ProductEdition | `code` | `fileDigest` (text), `license` (text) |
| Entitlement | `line` | `buyer` (Contact), `edition` (ProductEdition), `state` (text) |
| Download | `grant` | `entitlement` (Entitlement), `expires` (instant) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `recordPurchase` (fulfillment operator). Accept the source key and permitted input fields. Validate settlement with the provider and match the order line to the licensed edition.
- `issueDownload` (a reviewer). Require the subject reference, expected revision and recorded decision. Check current entitlement and verified buyer before issuing a short-lived access grant.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The fulfillment operator sees assigned work and can call `recordPurchase`. A reviewer can inspect the source and call `issueDownload` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On refund revoke derived grants and purge cached download authorization. Track reissues separately.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Long-lived direct file URLs bypass entitlement checks. Reauthorize each download through the app.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter ProductEdition records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Download records, changes since review and any failed check. Offer `issueDownload` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `download` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the ProductEdition relationships. Verify that a second account cannot enumerate them.
2. Implement `recordPurchase` and the [decision](code/download.ts). Replay the first [fixture](code/download.test.ts) against the real action.
3. Add `issueDownload`, review and recovery. Replay a valid download request after refund. Reject it even before the original link expires.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `download`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the ProductEdition before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
