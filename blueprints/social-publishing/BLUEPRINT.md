# Social publishing

## 1. Purpose

Plan a campaign across channels and publish only the approved version for each account.
Build the first review screen for the social editor. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| CampaignPost | `code` | `owner` (User) |
| Placement | `key` | `post` (CampaignPost), `account` (text), `due` (instant), `digest` (text) |
| Delivery | `receipt` | `placement` (Placement), `status` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `planPlacement` (social editor). Accept the source key and permitted input fields. Validate media rights and account-specific limits. Preview the exact rendered copy per destination.
- `authorizePlacement` (a reviewer). Require the subject reference, expected revision and recorded decision. Bind the account, content digest and delivery time to the decision.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The social editor sees assigned work and can call `planPlacement`. A reviewer can inspect the source and call `authorizePlacement` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At the scheduled instant recheck permissions and reserve each placement separately. Reconcile provider timeouts before retry.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A shared campaign status hides partial success. Display receipts per account and version.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter CampaignPost records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Delivery records, changes since review and any failed check. Offer `authorizePlacement` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `pending` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the CampaignPost relationships. Verify that a second account cannot enumerate them.
2. Implement `planPlacement` and the [decision](code/pending.ts). Replay the first [fixture](code/pending.test.ts) against the real action.
3. Add `authorizePlacement`, review and recovery. Publish to one channel and simulate a timeout on the second. Never repeat the first delivery.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `pending`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the CampaignPost before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
