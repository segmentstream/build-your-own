# HR and time off

## 1. Purpose

Keep employment terms private and reconcile leave requests against effective policies and working calendars.
Build the first review screen for the people coordinator. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| StaffContract | `key` | `member` (User), `calendar` (text), `policy` (text) |
| LeaveRequest | `reference` | `contract` (StaffContract), `first` (date), `last` (date), `state` (text) |
| LeavePosting | `event` | `request` (LeaveRequest), `minutes` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `requestLeave` (people coordinator). Accept the source key and permitted input fields. Resolve scheduled minutes by local working day, exclude holidays and flag overlap.
- `approveLeave` (a reviewer). Require the subject reference, expected revision and recorded decision. Lock the applicable balance and recheck policy, manager scope and available allowance before debiting.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The people coordinator sees assigned work and can call `requestLeave`. A reviewer can inspect the source and call `approveLeave` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On cancellation append a reversing entry once. Show only absence windows on team calendars.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Displaying leave reasons in team calendars exposes private information. Publish availability changes alone.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter StaffContract records by scope, reviewer and pending decision. Open one by `key`.
- Detail. Show the source, related LeavePosting records, changes since review and any failed check. Offer `approveLeave` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `leaveMinutes` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the StaffContract relationships. Verify that a second account cannot enumerate them.
2. Implement `requestLeave` and the [decision](code/leave-minutes.ts). Replay the first [fixture](code/leave-minutes.test.ts) against the real action.
3. Add `approveLeave`, review and recovery. Book leave across a holiday on a part-time schedule. Debit scheduled working minutes only.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `leaveMinutes`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the StaffContract before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
