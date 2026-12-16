# Lead qualification and routing

## 1. Purpose

Qualify incoming leads against explicit territory rules and preserve an existing account owner.
Build the first review screen for the sales coordinator. Start with [crm](../crm/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| RoutingRule | `code` | `region` (text), `priority` (int), `assignee` (User) |
| Assignment | `submission` | `lead` (Lead), `ruleVersion` (int), `reason` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `qualifyLead` (sales coordinator). Accept the source key and permitted input fields. Deduplicate the submission and record the verified region and current account owner.
- `assignLead` (a reviewer). Require the subject reference, expected revision and recorded decision. Check active membership and reject tied routes. Keep a manual queue for conflicts.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The sales coordinator sees assigned work and can call `qualifyLead`. A reviewer can inspect the source and call `assignLead` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

On an unassigned lead evaluate the current rules once. Never reassign an accepted deal during a replay.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. Selecting the first matching rule hides conflicts. Compare all rules at the winning priority.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

## 7. Screens (app)

- Work queue. Filter RoutingRule records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Assignment records, changes since review and any failed check. Offer `assignLead` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `route` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the RoutingRule relationships. Verify that a second account cannot enumerate them.
2. Implement `qualifyLead` and the [decision](code/route.ts). Replay the first [fixture](code/route.test.ts) against the real action.
3. Add `assignLead`, review and recovery. Send the same lead through a form and chat. Existing ownership survives both arrivals.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `route`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the RoutingRule before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
