# Membership and classes

## 1. Purpose

Review club applications, invite members and allocate class seats against active passes.
Build the first review screen for the club coordinator. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Application | `key` | `applicant` (Contact), `sponsor` (User) |
| Pass | `code` | `holder` (User), `starts` (date), `ends` (date), `state` (text) |
| ClassSession | `slot` | `capacity` (int) |
| Seat | `pair` | `session` (ClassSession), `pass` (Pass), `position` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `reviewApplication` (club coordinator). Accept the source key and permitted input fields. Verify eligibility, issue a single-use invitation and bind the accepted membership to the verified member.
- `assignSeat` (a reviewer). Require the subject reference, expected revision and recorded decision. Lock the session and pass. Check current validity, freezes, prior reservations and capacity before allocating a place.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The club coordinator sees assigned work and can call `reviewApplication`. A reviewer can inspect the source and call `assignSeat` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

After cancellation offer the seat to the earliest eligible waitlisted member. Expire unanswered offers and recheck membership.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A cached roster can admit a suspended account. Recheck at entry and when rendering private materials.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Application records by scope, reviewer and pending decision. Open one by `key`.
- Detail. Show the source, related Seat records, changes since review and any failed check. Offer `assignSeat` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `promote` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Application relationships. Verify that a second account cannot enumerate them.
2. Implement `reviewApplication` and the [decision](code/promote.ts). Replay the first [fixture](code/promote.test.ts) against the real action.
3. Add `assignSeat`, review and recovery. Freeze the first waiting pass before a seat opens. Offer the seat to the next eligible member.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `promote`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Application before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
