# Support desk

## 1. Purpose

Follow a customer ticket from first response through engineering escalation, release verification and reopening.
Build the first review screen for the support rep. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Ticket | `submission` | `requester` (Contact), `owner` (User), `state` (text), `due` (instant) |
| Escalation | `issueKey` | `release` (text), `verified` (flag) |
| Link | `pair` | `ticket` (Ticket), `issue` (Escalation) |
| Reply | `event` | `ticket` (Ticket), `audience` (text), `draftVersion` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `openTicket` (support rep). Accept the source key and permitted input fields. Deduplicate by channel and submission. Set a response deadline using the queue calendar. Keep how-to questions in chat unless someone requests a ticket or a platform fault is confirmed.
- `linkIssue` (a reviewer). Require the subject reference, expected revision and recorded decision. Link a scrubbed reproduction to an engineering issue. A shared issue can have several independent tickets.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The support rep sees assigned work and can call `openTicket`. A reviewer can inspect the source and call `linkIssue` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

After release verification queue one review per ticket and release. A human checks the reply and recipient. Close on reporter confirmation with evidence. Reopen on a failed retest.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Marking an issue done closes unresolved requests. Keep engineering status separate and hide other reporters and internal notes even in search.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

### One defect, two independent outcomes

| Actor | Action | Expected result |
| --- | --- | --- |
| Reporter | Submit an authenticated report through the app or a verified thread | One private ticket per submission identity. An ordinary how-to question stays in chat. |
| Triage owner | Claim a queue item, choose priority and assign a deadline | A concurrent claim fails. Escalation does not reset the first-response timer. |
| Reviewer | Attach two reports to one engineering issue | Share only a minimal reproduction. The engineering link and other customers remain invisible to each reporter. |
| Engineer | Mark an issue fixed | Both tickets remain open until release evidence is checked. |
| Support rep | Verify the deployed release for each affected customer | Move the applicable tickets to checking. Draft separate retest requests. |
| Reporter | Confirm the fix or report a failed retest | Confirmation closes that reporter's ticket. Failure reopens only the affected ticket. |

Run `ticketState` per ticket after checking caller, event evidence and affected release. A rejected transition must have no notification side effect. Deduplicate delivery on ticket, event and recipient. Keep internal notes in a separate permission scope. Macros and AI replies are previews until an authorized person approves the exact text, recipient and channel.

For an SLA view record the policy edition, queue calendar, first response timestamp and each waiting interval. Review open age, overdue count, elapsed response time and reopen count per queue. Define how holidays, transfers and paused time affect each metric before exporting reports. Use a separate [incident](../incident-response/) for operational recovery.

## 7. Screens (app)

- Work queue. Filter Ticket records by scope, reviewer and pending decision. Open one by `submission`.
- Detail. Show the source, related Reply records, changes since review and any failed check. Offer `linkIssue` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `ticketState` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Ticket relationships. Verify that a second account cannot enumerate them.
2. Implement `openTicket` and the [decision](code/ticket-state.ts). Replay the first [fixture](code/ticket-state.test.ts) against the real action.
3. Add `linkIssue`, review and recovery. Link two tickets to one issue. Confirm one fix and reopen the other. Only the second returns to the queue.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `ticketState`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Ticket before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
