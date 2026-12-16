# Cloud routines

Turn a request in chat into a reviewed cloud task, launch the member’s Claude Code routine and track its result.

**Alternative to** Manual cloud task dispatch, Custom coding task bots for this workflow. Preview.

## What you get

- Choose an allowed routine and target.
- Require a fresh interactive decision by that requester on the exact revision.
- After authorization the workflow calls the owned trigger once.
- Start with a read-only review in a disposable repository.
- Check the result with a worked example (confirmed scope).

## Run the code

[Decision](code/next-step.ts) · [Tests](code/next-step.test.ts) · [Setup](../../examples/README.md)

[Second example](code/launch.ts) · [Tests](code/launch.test.ts)

Race two requests and recover from a lost launch receipt. The local runner lives in one process. Use a durable unique claim and verify the provider receipt in production.

`npm test -- blueprints/cloud-routines/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the cloud-routines blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Lose the response after the provider accepts the task. An automatic retry must stop at reconciliation. A second requester cannot claim the receipt.
```

## How it fits

Start with [company-agent](../company-agent/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [chat-tasks](../chat-tasks/), [incident-response](../incident-response/).

## Limits

A trigger supplies a launch receipt. Verify completion separately. Check provider access, cost controls and repository permissions before enabling a runner.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
