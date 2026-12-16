# Contract revenue schedules

## 1. Purpose

Map contract obligations to invoice dates and proposed revenue periods while keeping billing separate from recognition.
Build the first review screen for the revenue analyst. Start with [bookkeeping](../bookkeeping/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Contract | `code` | `buyer` (Company), `currency` (text) |
| Obligation | `line` | `contract` (Contract), `netMinor` (int), `start` (date), `end` (date) |
| Allocation | `key` | `obligation` (Obligation), `period` (text), `amountMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `planSchedule` (revenue analyst). Accept the source key and permitted input fields. Separate invoice milestones from service obligations and lock a reviewed calendar.
- `approveSchedule` (a reviewer). Require the subject reference, expected revision and recorded decision. Check that every obligation ties to its net amount and posted periods stay closed.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The revenue analyst sees assigned work and can call `planSchedule`. A reviewer can inspect the source and call `approveSchedule` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At period end compare proposed and posted rows. Queue corrections for open periods only.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Recognizing an upfront payment immediately can overstate earned income. Keep separate dates for cash, billing and service.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Contract records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Allocation records, changes since review and any failed check. Offer `approveSchedule` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `allocate` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Contract relationships. Verify that a second account cannot enumerate them.
2. Implement `planSchedule` and the [decision](code/allocate.ts). Replay the first [fixture](code/allocate.test.ts) against the real action.
3. Add `approveSchedule`, review and recovery. Spread a non-divisible fee across three periods. The total must equal the original net price.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `allocate`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Contract before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
