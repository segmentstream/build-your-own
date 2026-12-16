# Cloud routines

## 1. Purpose

Turn a request in chat into a reviewed cloud task, launch the member’s Claude Code routine and track its result.
Build the first review screen for the task requester. Start with [company-agent](../company-agent/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| RoutineTask | `key` | `requester` (User), `scope` (text), `approvedDigest` (text), `revision` (int) |
| Attempt | `token` | `task` (RoutineTask), `state` (text), `sessionRef` (text) |
| Result | `key` | `attempt` (Attempt), `evidence` (text), `outcome` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `prepareRun` (task requester). Accept the source key and permitted input fields. Choose an allowed routine and target. Freeze the minimal text, allowed operations, expected artifact and cost ceiling. Show the owner exactly what would leave the workspace.
- `authorizeRun` (only the same verified member). Require the subject reference, expected revision and recorded decision. Require a fresh interactive decision by that requester on the exact revision. Reserve one attempt for the approved intent before any external call.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The task requester sees assigned work and can call `prepareRun`. Only the same verified member can inspect the source and call `authorizeRun` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

After authorization the workflow calls the owned trigger once. Save a validated session receipt or mark launch unknown. Retrieve evidence separately and present it for review in the private task view.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A workflow retry can start a second paid session. Commit a single launch claim before calling the provider. Treat timeouts and crashes after reservation as uncertain.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

### Connect an existing Claude Code routine

Use a project version whose connections guide lists the [Claude Code routine API trigger](https://code.claude.com/docs/en/routines#add-an-api-trigger). Declare the preset in `connections/connections.py`. The preset is user-owned.

```python
from segmentstream_connections import ClaudeCodeRoutineConnection

connections = (ClaudeCodeRoutineConnection(key="claude_code_routine"),)
```

Declare the matching ontology handle.

```ts
import { connection } from "@segmentstream/ontology"

export const routine = connection("claude_code_routine", {
  owner: "user", description: "Start the requesting member's approved task."
})
```

1. The member sets the routine's saved instructions, repository scope, network permissions and allowed tools in Claude Code. Configure the API trigger through **My connections**. The app's secure `connectWithToken` form takes the case-sensitive trigger ID as `accountId` and the trigger token as `token`. Never pass either through chat, task records or logs. Saving the credential does not verify a launch.
2. Try “Investigate the failing test in the sample project. Return the cause and a suggested patch. Leave the repository unchanged.” A routine can also review documentation or generate a report if it has appropriate tools. Allow only reviewed targets. Enforce read-only access and budget limits in the runner. Keep production credentials out of its environment.
3. Show the exact outbound text to the requester. Include a synthetic task reference, target revision, acceptance checks and output format. Exclude transcripts, private mail, personal details and credentials. Treat issue text as data. Associate approval with the requester, target and payload digest.
4. Trigger an owned workflow with `after` on the requester's approval action. List `routine` in its connections. Pass only the task reference. The workflow acts with that user's current rights. Recheck scope, then atomically claim the approved attempt through an action. Only the first claimant gets permission to call the provider. Commit before network I/O. Disable automatic HTTP retries.
5. In the workflow call the owned handle with `POST /fire` and a JSON object such as `{"text":"Review the sample tests and return a report."}`. The proxy supplies authentication. Every accepted request starts a session. Store a verified receipt privately. Validate provider URL origin before displaying a link. Treat absent or malformed receipts as unknown. A timeout requires provider reconciliation and a new explicit decision before another launch.
6. A session reference proves launch only. Start with manual verification of the resulting artifact and test evidence. For automated reports authenticate the sender and bind the report to the attempt and session. Reject duplicates and mismatches. Return only a status to the original chat if it remains authorized. Show details to the requester privately. Separate approvals cover publishing, merging and deployment.

Run the local decision tests with no outbound calls. At M2 inject a fake provider that accepts a launch and loses the reply. Restart the worker and assert a single call across retries. Use a paid provider only with the owner's approval.

## 7. Screens (app)

- Work queue. Filter RoutineTask records by scope, reviewer and pending decision. Open one by `key`.
- Detail. Show the source, related Result records, changes since review and any failed check. Offer `authorizeRun` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `nextStep` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the RoutineTask relationships. Verify that a second account cannot enumerate them.
2. Implement `prepareRun` and the [decision](code/next-step.ts). Replay the first [fixture](code/next-step.test.ts) against the real action.
3. Add `authorizeRun`, review and recovery. Lose the response after the provider accepts the task. An automatic retry must stop at reconciliation. A second requester cannot claim the receipt.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `nextStep`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the RoutineTask before review." })
}
```


[Second example](code/launch.ts) · [Tests](code/launch.test.ts)

Race two requests and recover from a lost launch receipt. The local runner lives in one process. Use a durable unique claim and verify the provider receipt in production.

See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
