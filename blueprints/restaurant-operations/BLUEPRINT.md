# Restaurant operations

## 1. Purpose

Route kitchen tickets by station and reconcile menu modifiers, ingredient consumption and shift totals.
Build the first review screen for the service lead. Start with [inventory](../inventory/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| MenuItem | `code` | `station` (text), `recipeEdition` (text) |
| CheckLine | `key` | `item` (MenuItem), `quantity` (int), `modifiers` (text), `shift` (text) |
| KitchenTicket | `key` | `line` (CheckLine), `station` (text), `status` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `sendOrder` (service lead). Accept the source key and permitted input fields. Validate modifier combinations and freeze station routing and ingredient quantities per line.
- `finishTicket` (a reviewer). Require the subject reference, expected revision and recorded decision. Record actual portions and stock consumption. Separate waste from voids and attach the responsible shift.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The service lead sees assigned work and can call `sendOrder`. A reviewer can inspect the source and call `finishTicket` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On shift close reconcile tenders and tips to the register. Keep unpaid checks visible for handover.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Reprinting a ticket can duplicate food preparation. Preserve the original kitchen identity on reprints.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter MenuItem records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related KitchenTicket records, changes since review and any failed check. Offer `finishTicket` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `voided` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the MenuItem relationships. Verify that a second account cannot enumerate them.
2. Implement `sendOrder` and the [decision](code/voided.ts). Replay the first [fixture](code/voided.test.ts) against the real action.
3. Add `finishTicket`, review and recovery. Cancel one prepared and one untouched dish. Release only the untouched ingredients and record waste for the other.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `voided`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the MenuItem before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
