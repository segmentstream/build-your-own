# Booking and scheduling

## 1. Purpose

Offer available appointments across people and rooms, hold a slot and move a confirmed booking without losing the old slot on failure.
Build the first review screen for the scheduler. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Resource | `code` | `zone` (text), `bufferMinutes` (int) |
| Booking | `request` | `guest` (Contact), `starts` (instant), `ends` (instant), `state` (text) |
| Hold | `token` | `booking` (Booking), `resource` (Resource), `expires` (instant) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `holdSlot` (scheduler). Accept the source key and permitted input fields. Resolve a local time with an explicit offset. Lock all required resources in key order and check busy intervals including buffers and active holds.
- `confirmSlot` (a reviewer). Require the subject reference, expected revision and recorded decision. Verify the hold owner and expiry, then reserve every resource together. Move the old reservation in the same transaction. Record cancellation or no-show separately.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The scheduler sees assigned work and can call `holdSlot`. A reviewer can inspect the source and call `confirmSlot` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

Expire holds by token and deadline. Reconcile changed calendar events by provider revision and surface conflicts for review before notifying a guest.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A calendar free/busy response can go stale between display and commit. Recheck under a shared lock and reconcile external conflicts.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Resource records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Hold records, changes since review and any failed check. Offer `confirmSlot` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `available` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Resource relationships. Verify that a second account cannot enumerate them.
2. Implement `holdSlot` and the [decision](code/available.ts). Replay the first [fixture](code/available.test.ts) against the real action.
3. Add `confirmSlot`, review and recovery. Race two guests for the same room and different hosts. Exactly one confirms. A repeated move keeps the same booking.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `available`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Resource before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
