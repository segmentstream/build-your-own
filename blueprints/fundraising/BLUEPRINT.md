# Nonprofit fundraising

## 1. Purpose

Track pledges, settled gifts and restricted fund allocations without counting commitments as cash.
Build the first review screen for the fundraising officer. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Campaign | `code` | `fund` (text) |
| Pledge | `reference` | `donor` (Contact), `promisedMinor` (int) |
| Gift | `event` | `pledge` (Pledge), `settledMinor` (int) |
| Allocation | `key` | `gift` (Gift), `campaign` (Campaign), `amountMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `recordGift` (fundraising officer). Accept the source key and permitted input fields. Verify settlement and donor restrictions before linking a pledge. Preserve anonymity preferences.
- `allocateGift` (a reviewer). Require the subject reference, expected revision and recorded decision. Check that approved fund allocations equal the settled gift in a single currency before drafting a receipt.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The fundraising officer sees assigned work and can call `recordGift`. A reviewer can inspect the source and call `allocateGift` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On reversal prepare a matching adjustment and flag issued receipts for review. Keep household reporting separate from donor identity.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Household rollups can duplicate a gift. Keep one legal donor per receipt and separate recognition credits.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Campaign records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Allocation records, changes since review and any failed check. Offer `allocateGift` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `outstanding` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Campaign relationships. Verify that a second account cannot enumerate them.
2. Implement `recordGift` and the [decision](code/outstanding.ts). Replay the first [fixture](code/outstanding.test.ts) against the real action.
3. Add `allocateGift`, review and recovery. Record a partial installment. Increase cash only by the settled amount and leave the remaining pledge open.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `outstanding`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Campaign before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
