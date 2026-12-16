# Run a blueprint example

These Apache-2.0 examples use invented records. They exercise specific decisions
that are easy to get wrong. A passing example covers only the assertions in
its test. The full build still needs the interview, design, invariant suite,
screen checks and a review of any action with real-world effects.

Use Node.js 24, npm and OpenSSL 3 on Linux. From a clean checkout of
[build-your-own](https://github.com/segmentstream/build-your-own) at the same
revision as the blueprint, run the following commands.

```sh
npm ci --ignore-scripts
npm run check
```

Installation fetches the locked public packages. The tests run locally
without a workspace, cloud credentials or external providers. To run a
single blueprint after installation use `npm test -- blueprints/e-signature/code`
with the chosen folder. Each blueprint has a `code/` directory with source and matching tests.
The `code` entries in [the registry](../registry.json) give the paths, limits and a
command for running one case. Use this checkout for reference and testing.
Build the company project in its own directory.

## E-signature

Start with [Foundation](../foundation/FOUNDATION.md), [Drive](../blueprints/drive/BLUEPRINT.md)
and [E-signature](../blueprints/e-signature/BLUEPRINT.md), in that order.
Two examples isolate different parts of the design.

1. [The ontology](../blueprints/e-signature/code/ontology.ts) and [its tests](../blueprints/e-signature/code/ontology.test.ts)
   run the real SDK, actions, scoped roles and migrations against local PGlite.
   One sender offers a generated PDF to one recipient. Try changing the PDF,
   typed name, deadline, consent or caller. Read the immutable receipt after a
   retry. This isolates parts of invariants 1, 3, 5, 9 and 17.
2. [The PDF fixture](../blueprints/e-signature/code/timestamp.ts) and [its test](../blueprints/e-signature/code/timestamp.test.ts)
   create a fresh PDF and timestamp its byte ranges. OpenSSL generates an
   ephemeral signer, verifies an RFC 3161 reply and checks the embedded token
   against the reconstructed ranges. A second nonce and a modified document
   must fail. Only the test trusts this certificate. This exercises part of
   invariant 13. Never use the test trust anchor for a real document.

### From example to a workspace

| Milestone | What to build and how to check it |
| --- | --- |
| First local build | Replace the fixture bytes with an authorised immutable Drive revision. Persist the frozen file, hash, recipient, consent text and evidence. Test direct file access as an outsider. |
| Interactive signing | Build the page and a trusted human confirmation step bound to the document and recipient. Reject actions without proof, even through a personal MCP connection. Test parallel signers, waiting recipients, decline, expiry, changed fields and revoked access. |
| Sealing and recovery | Stamp actual values and a completion record, use a supported timestamp provider and a reviewed verification library. Persist an immutable signed edition and verify its bytes after reopening. Interrupt each step and replay it. Expect one completion per envelope. |
| Before live use | Verify the PDF independently, exercise the intended clients and test accounts, review trust, retention and legal requirements with qualified specialists and obtain approval for any real delivery. |

The ontology fixture accepts test input directly. It omits the signing page,
proof issuer, real storage, notification and orchestration. The timestamp
example assumes a newly generated, unsigned fixture without forms. It omits
arbitrary PDF handling and production certificate policy. OpenSSL runs only
on the test machine. Neither module is a deployable signing service.

## Try an agent workflow

- [Personal account tests](../blueprints/personal-mail-calendar/code/owned.test.ts) use two synthetic transport owners and an in-memory ontology. The [private brief tests](../blueprints/personal-mail-calendar/code/can-brief.test.ts) exercise destination and background restrictions.
- [Cloud launch tests](../blueprints/cloud-routines/code/launch.test.ts) simulate concurrent requests and a lost response. No cloud session starts.
- [All examples by job](../docs/catalog.md) links each blueprint and test. Use [the action pattern](../docs/action-pattern.md) when adapting a local decision to a project.

## More examples

| Blueprint | Runnable example | Main check |
| --- | --- | --- |
| Company agent | [Roles](../blueprints/company-agent/code/roles.test.ts) and [design work](../blueprints/company-agent/code/delivery.test.ts) | Explicit roles and legacy grants in the SDK, followed by an independent delivery decision for saved work |
| CRM | [Reviewed reply](../blueprints/crm/code/review.test.ts) | A correction in another channel invalidates an old quote |
| Drive | [Edition selection](../blueprints/drive/code/edition.test.ts) | Approved template, signed bytes, expiry through a chain of grants |
| Marketing analytics | [Paid ROAS and MER](../blueprints/marketing-analytics/code/ratios.test.ts) | Paid, organic and unattributed sales with different dates and currencies |
| Bookkeeping | [Open balances](../blueprints/bookkeeping/code/match.test.ts) | A second match on the next page prevents an ambiguous allocation |
| Email marketing | [Scheduled step](../blueprints/email-marketing/code/wake.test.ts) | Recheck consent and the approved content when a sequence wakes |
| Ad fraud detection | [Evidence](../blueprints/ad-fraud-detection/code/evidence.test.ts) | A stale or absent check leaves identity unknown |

The small decision examples are independent test cases. Reimplement the
guards in server actions or warehouse metrics, with live permission checks,
locking, deduplication and delivery receipts where applicable. To test your
implementation, replace the example function with the real entry point.
Run all relevant [invariants](../docs/testing.md) against your project.
