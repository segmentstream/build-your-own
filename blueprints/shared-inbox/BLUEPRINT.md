# Shared inbox

## 1. Purpose

Bring email and chat conversations into a deal queue where one teammate can take over an approved draft.
Build the first review screen for the inbox operator. Start with [crm](../crm/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| Thread | `channelKey` | `deal` (Deal), `owner` (User), `generation` (int) |
| Message | `providerKey` | `thread` (Thread), `direction` (text), `received` (instant) |
| Draft | `key` | `thread` (Thread), `destination` (text), `revision` (int), `generation` (int) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `ingestMessage` (inbox operator). Accept the source key and permitted input fields. Verify the channel and external thread identity. Suspend ambiguous contact matches and append each provider event once.
- `claimReply` (a reviewer). Require the subject reference, expected revision and recorded decision. Require current ownership and approval of the exact channel, recipient and draft digest. Reserve a unique delivery intent.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The inbox operator sees assigned work and can call `ingestMessage`. A reviewer can inspect the source and call `claimReply` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

A takeover or new inbound message increments the generation. Withdraw pending replies and reconcile any submission with unknown delivery status.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Sending from a merged conversation can expose private mail to a group. Pin the destination to a verified thread and preview its audience.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter Thread records by scope, reviewer and pending decision. Open one by `channelKey`.
- Detail. Show the source, related Draft records, changes since review and any failed check. Offer `claimReply` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `mayClaim` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the Thread relationships. Verify that a second account cannot enumerate them.
2. Implement `ingestMessage` and the [decision](code/may-claim.ts). Replay the first [fixture](code/may-claim.test.ts) against the real action.
3. Add `claimReply`, review and recovery. Approve an email, receive a correction in chat and try to send. Require review of the changed deal timeline.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `mayClaim`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the Thread before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
