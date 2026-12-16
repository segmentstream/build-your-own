# Tasks from chat

Capture a task in a conversation, assign work and return a verified progress report to an authorized destination.

**Alternative to** Linear, Jira, Asana, Trello for this workflow. Preview.

## What you get

- Deduplicate the source message, clarify acceptance criteria and bind the private return destination.
- Check the current attempt and reporting identity.
- On reassignment invalidate old attempts.
- Assign a named member with a due date.
- Check the result with a worked example (active attempt).

## Run the code

[Decision](code/current-report.ts) · [Tests](code/current-report.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/chat-tasks/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the chat-tasks blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Reassign an unfinished task and deliver a late success from the old assignee. Keep the new attempt active.
```

## How it fits

Start with [company-agent](../company-agent/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [cloud-routines](../cloud-routines/), [projects-time](../projects-time/).

## Limits

Task capture creates no execution privileges. Connect external workers and delivery channels separately.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
