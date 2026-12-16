# Architecture and interiors

## 1. Purpose

Coordinate room selections, drawings and client delivery against an exact revision of a design model.
Build the first review screen for the designer. Start with [drive](../drive/).

## 2. Records (ontology)

| Entity | Unique text key in scope | Fields and relationships |
| --- | --- | --- |
| DesignProject | `code` | `client` (Contact), `lead` (User), `head` (Revision) |
| Revision | `digest` | `project` (DesignProject), `modelEdition` (text), `units` (text) |
| RoomChoice | `slot` | `revision` (Revision), `room` (text), `materialEdition` (text), `furnitureEdition` (text) |
| Drawing | `sheet` | `revision` (Revision), `choicesDigest` (text), `view` (text), `edition` (text) |

Scope keys to the owning account. Use a stable compound key for child rows, including their parent and local identifier. Capitalized types are references. Use UTC instants, local calendar dates, integer counts and boolean flags. Make state, evidence and derived values managed. Resolve members through User. Follow the [transaction and access rules](../../docs/action-pattern.md) for revisions, scope, receipts and audit fields.

## 3. Actions

- `importRevision` (designer). Accept the source key and permitted input fields. Verify the model file digest, coordinate system and units. Snapshot room geometry and approved finishes. Fork choices for alternatives and mark inherited sheets pending review.
- `issueSet` (a reviewer). Require the subject reference, expected revision and recorded decision. Compare the model, choice set and sheet digests with the signed-off manifest. Check reproduction rights and the client grant before releasing a frozen edition.
- `returnForReview` (reviewer). Record a reason, invalidate pending authorization and create a fresh draft. Keep completed effects and their receipts intact.

## 4. Roles

The designer sees assigned work and can call `importRevision`. A reviewer can inspect the source and call `issueSet` within the same scope. A worker can process a reserved operation and record its outcome. It must never approve its own work. Deny raw writes, unrestricted lists and cross-account joins. An owner-only decision always requires that owner.

## 5. Workflows

After a revision change invalidate queued renders and approvals. Attach each returned image to its original input tuple. Route superseded work to internal history.
Persist the subject, revision and step as the retry key. Use separate keys for each destination. On wake, reload current permissions and inputs. A view labelled latest can mix old dimensions with a new model. Compare immutable editions even when filenames match.

## 6. Data flow

Use ontology actions and scoped reads for the first build. No warehouse ingestion is required. Resolve references server-side. Keep raw provider data and secrets out of logs and workflow inputs.

### Walk through a room revision

1. Import a synthetic room model as a private Drive edition. Record the import scale, axes and file digest. For native files, keep a link to the source edition and derive a separate viewable export with a trusted converter. Reject missing units. Immediately after project creation the head may be empty.
2. Save two alternatives for the same room. Bind each object to an asset edition, position, rotation and dimensions. Compare finishes with fixed camera, light and crop settings. Use the [materials library](../materials-library/) to check selection constraints.
3. Request a plan, elevation and render. Key each output by revision, ordered selection digest, drawing settings and view. A late result can attach only to its own inputs. Store previews privately. Follow [visual review](../design-review/) for comments and sign-off.
4. Construct the ordered manifest used by the example. Its first entry identifies the model, its second identifies the full selection and its third hashes the sorted list of sheet IDs and exact output digests. Recompute all three on release. Store the recipient, license decision and approval evidence separately.
5. Change the floor finish and regenerate one elevation. Show which sheets are stale, require fresh review of the set and preserve the prior delivered edition and access history. Give the client only a scoped Drive grant on released artifacts.

## 7. Screens (app)

- Work queue. Filter DesignProject records by scope, reviewer and pending decision. Open one by `code`.
- Detail. Show the source, related Drawing records, changes since review and any failed check. Offer `issueSet` only after a fresh server preview.
- History. Follow an intent to its receipt or exception. Show the last successful step before offering recovery.

## 8. The company agent

Ask “What would prevent approval here?” Explain the result of `canIssue` from permitted inputs. Suggest a correction and show the source. Keep approval, credential use, deletion and dispatch out of default agent permissions.

## 9. Build order

1. Add the prerequisites and the DesignProject relationships. Verify that a second account cannot enumerate them.
2. Implement `importRevision` and the [decision](code/can-issue.ts). Replay the first [fixture](code/can-issue.test.ts) against the real action.
3. Add `issueSet`, review and recovery. Approve one finish and change only the chair placement. Keep the old PDF in history and block the new package until review.
4. Run the [remaining tests](INVARIANTS.md) with a fake worker before connecting providers. Verify the screens with two restricted users.

## 10. Sketch

Inside the action generator use a locked read before evaluating `canIssue`.

```ts
const row = yield* self.get(input.subject, { forUpdate: true })
if (row.revision !== input.expectedRevision) {
  return yield* new ActionRejected({ message: "Reload the DesignProject before review." })
}
```


See the [SDK example](../e-signature/code/ontology.ts) for the surrounding action and role definitions. Use the current project's SDK for the full implementation.
