# Incident response

## 1. Purpose

Group repeated alerts into an incident with an owner, an acknowledgement deadline and a verified recovery.
Build the first review screen for the responder. Start with [Foundation](../../foundation/FOUNDATION.md).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Signal | `sourceKey` | `service` (text), `environment` (text), `fingerprint` (text), `observed` (instant) |
| Incident | `episode` | `owner` (User), `state` (text), `deadline` (instant) |
| Update | `sequence` | `incident` (Incident), `reason` (text), `evidence` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `recordSignal` (responder). Accept the source key and permitted input fields. Validate source and timestamp. Deduplicate by source event and group by service, environment and fingerprint within an active episode.
- `resolveIncident` (a reviewer). Require the subject reference, expected revision and recorded decision. Require an assigned responder, a recovery check newer than the last failure and a disposition. Preserve the timeline.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The responder sees assigned work and can call `recordSignal`. A reviewer can inspect the source and call `resolveIncident` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

At each deadline recheck the active episode and acknowledgement. Reserve one escalation per episode and level. Track provider acceptance separately.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Identical messages can describe different services. Include environment and service in grouping and give each recurrence a fresh episode.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Signal records by scope, reviewer and pending decision. Open one by `sourceKey`.
- Detail. Show the source, related Update records, changes since review and any failed check. Offer `resolveIncident` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `escalate` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Signal relationships. Verify that a second account cannot enumerate them.
2. Implement `recordSignal` and the [decision](code/escalate.ts). Replay the first [fixture](code/escalate.test.ts) against the real action.
3. Add `resolveIncident`, review and recovery. Replay an old healthy event after a newer failure. Keep the incident open and preserve the escalation deadline.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `escalate`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Signal before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
