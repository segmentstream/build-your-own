# Equity and options

## 1. Purpose

Reconstruct ownership and vested options at a chosen date from approved corporate events.
Build the first review screen for the equity administrator. Start with [drive](../drive/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| ShareClass | `code` | `authorized` (int) |
| Grant | `key` | `holder` (Contact), `issued` (int), `cliffMonths` (int), `termMonths` (int) |
| EquityEvent | `reference` | `grant` (Grant), `units` (int), `effective` (date), `evidenceEdition` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `draftEvent` (equity administrator). Accept the source key and permitted input fields. Link the decision document and security class. Distinguish grants, exercises, cancellations and transfers.
- `recordEvent` (a reviewer). Require the subject reference, expected revision and recorded decision. Check available units and corporate approvals before appending a dated event. Balance both sides of transfers.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The equity administrator sees assigned work and can call `draftEvent`. A reviewer can inspect the source and call `recordEvent` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At each reporting date replay approved events in effective order and flag unmatched units.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A fully diluted view can count exercised units twice. Reconcile grants against exercises and cancellations separately.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter ShareClass records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related EquityEvent records, changes since review and any failed check. Offer `recordEvent` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `vested` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the ShareClass relationships. Verify that a second account cannot enumerate them.
2. Implement `draftEvent` and the [decision](code/vested.ts). Replay the first [fixture](code/vested.test.ts) against the real action.
3. Add `recordEvent`, review and recovery. Exercise a vested option once. Decrease the option balance and add issued shares without double counting ownership.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `vested`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the ShareClass before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
