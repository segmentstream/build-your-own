# Hotel and short-stay operations

## 1. Purpose

Manage room nights, rate plans, check-in and housekeeping readiness across direct and channel bookings.
Build the first review screen for the front desk operator. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Room | `code` | `type` (text), `housekeeping` (text) |
| Stay | `reference` | `guest` (Contact), `arrival` (date), `departure` (date) |
| RoomNight | `slot` | `room` (Room), `day` (date), `stay` (Stay), `rateMinor` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `holdStay` (front desk operator). Accept the source key and permitted input fields. Lock each requested local night in order and quote the nightly rate plan. Exclude departure day.
- `checkIn` (a reviewer). Require the subject reference, expected revision and recorded decision. Verify the confirmed guest, room assignment and housekeeping clearance before issuing occupancy status.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The front desk operator sees assigned work and can call `holdStay`. A reviewer can inspect the source and call `checkIn` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

After departure queue a cleaning task and withhold room readiness until inspection. Reconcile channel changes by reservation version.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Counting elapsed hours breaks local night totals around clock changes. Use property-local date ordinals.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Room records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related RoomNight records, changes since review and any failed check. Offer `checkIn` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `freeStay` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Room relationships. Verify that a second account cannot enumerate them.
2. Implement `holdStay` and the [decision](code/free-stay.ts). Replay the first [fixture](code/free-stay.test.ts) against the real action.
3. Add `checkIn`, review and recovery. A middle night is unavailable. Refuse the full stay and release every tentative night.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `freeStay`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Room before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
