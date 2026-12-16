# Review and execution across blueprints

Use these rules with the [foundation](../foundation/FOUNDATION.md) when a design calls for review, reservations, retries or external work. The [local examples](../examples/README.md) operate on validated inputs. Your project supplies the boundary that obtains them.

## State held by the application

| Record | Managed fields | Identity and meaning |
| --- | --- | --- |
| Subject | scope, revision (integer), reviewer (User), reviewState | The business object being changed. Advance its revision whenever an input to approval changes. |
| Decision | subject, revision, actor (User), action, scope, intentDigest, decidedAt, reason | One interactive decision about an exact proposed effect. Keep previous decisions immutable. |
| Attempt | decision, step, destinationRef, state, claimedAt | One outbound operation per approved step and destination. Use an opaque internal destination reference. |
| Receipt | attempt, outcome, providerRef, recordedAt | A verifiable outcome. Restrict the reference and keep raw payloads out of history. |

Reuse domain records with equivalent semantics. Namespace entities by module when composing designs. For example, keep a payroll period separate from a register shift, and reuse the CRM's routing rules and the journal's existing bank lines. Use stable IDs for relationships. A source key is unique within the owning account and source. Build a collision-safe composite key, such as a serialized array, from those components. Store an index for each queue's scope, state and due time.

## Implement the action

1. Resolve identity from the trusted caller and verify the action grant. Load only records in scope. Recheck access to referenced objects and underlying files, including indirect reads, exports and agent tools. Keep private work in an owner-only scope. Deny guests and delegated services by default.
2. Read the subject for update. For a shared resource such as stock or a time slot, lock the common parent even if there are no children yet. Acquire multiple locks in stable key order. Read every matching page. Validate types, ranges, time zones, currency and units before invoking a local decision rule.
3. Derive the approved intent from server state. Bind action, actor, scope, version, relevant content digests, target, recipient, money and expiry to its canonical representation. Compare the entire intent on retry. A reused key with different input is a conflict. Check current permissions before returning even a prior receipt.
4. Require an interactive authorized decision for access changes, communications, purchases, signatures, deletion and release. Persist the decision and any pending attempt atomically. Keep status transitions in named actions. A reviewer can return a draft with a reason. A return never undoes a completed transaction.
5. Restrict workers to permitted transitions. An owned workflow can run with all of its user's current permissions. Enforce the narrower business rules inside actions. Before any effect recheck that the source is current, the decision still applies and access remains valid.

## Recover from interruptions

Use a workflow triggered by the committed change. Persist the claim in an action before the network call. One successful claimant can dispatch. A later worker finding an unresolved claim must reconcile it against the provider. Reuse an idempotency key only where the provider guarantees its semantics. Store a receipt on confirmed success. If acceptance is uncertain, stop and show a reviewer the attempt, time and evidence needed. Never turn a timeout into an automatic second payment, message or session.

For a local-only decision use one transaction and omit outbound records. For external work, separate acceptance from completion. Only expose a result to an audience that still has access when it is delivered.

## Exercise the boundary

Use the [ontology action example](../blueprints/e-signature/code/ontology.ts) and [role tests](../blueprints/company-agent/code/roles.test.ts) with the [project harness](testing.md). Race two callers, change a grant between preview and commit, replay an identical decision, change the recipient on a duplicate key and interrupt a provider after acceptance. Assert stored state, visibility and exact call counts. Use separate synthetic accounts and a local provider double. Never import live records to demonstrate a rule.
