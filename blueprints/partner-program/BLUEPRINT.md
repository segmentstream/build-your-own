# Partner program

## 1. Purpose

Review partner applications, attribute a converted customer and calculate an eligible reward basis.
Build the first review screen for the partner manager. Start with [crm](../crm/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| PartnerAgreement | `reference` | `partner` (Company), `starts` (instant), `ends` (instant) |
| Referral | `key` | `agreement` (PartnerAgreement), `buyer` (Company), `captured` (instant) |
| Reward | `event` | `referral` (Referral), `netMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `registerReferral` (partner manager). Accept the source key and permitted input fields. Validate the signed agreement window and reject self-referrals. Preserve the original evidence.
- `confirmAttribution` (a reviewer). Require the subject reference, expected revision and recorded decision. Lock the buyer and plan, resolve competing claims and link one eligible conversion.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The partner manager sees assigned work and can call `registerReferral`. A reviewer can inspect the source and call `confirmAttribution` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

For each settled sale or reversal create a linked adjustment draft. Route negative balances for review.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Merging duplicate companies can turn a referral into self-credit. Repeat eligibility checks before payout.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter PartnerAgreement records by scope, reviewer and pending decision. Open one by `reference`.
- Detail. Show the source, related Reward records, changes since review and any failed check. Offer `confirmAttribution` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `eligible` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the PartnerAgreement relationships. Verify that a second account cannot enumerate them.
2. Implement `registerReferral` and the [decision](code/eligible.ts). Replay the first [fixture](code/eligible.test.ts) against the real action.
3. Add `confirmAttribution`, review and recovery. Submit a referral for the partner’s own company and verify no reward accrues.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `eligible`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the PartnerAgreement before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
