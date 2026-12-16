# Company agent: build your own AI agent for your business

A company agent is the assistant your workspace runs. It answers questions
from your records and can take actions your company defines. One agent can
answer through several bots and inboxes. One bot can serve people with
different permissions. It is built to replace stand-alone business assistants.

**Alternative to** Microsoft 365 Copilot, ChatGPT Enterprise, Gemini for Google Workspace, Slack AI, Glean, Lindy, Dust and Zapier Agents: built by your own coding agent on [SegmentStream](https://segmentstream.com), shaped to how your company works.

## What does that look like?

A customer emails a print shop asking about a Friday delivery. The agent
checks the order and drafts a quote. A salesperson checks the price and
approves the reply in the app. The customer hears back in the same thread.
The manager can ask a personal assistant about the sales pipeline over MCP.

[See the full example and choose a setup](../../docs/agent-examples.md).

## What you get

- Ask in the chat you already use and get answers from your own records, each
  with a link to the record it came from.
- Use a Telegram bot for orders and another for production, or give one bot
  both jobs. A verified customer's own order and a coordinator's queue have
  different access rules. Personas guide the conversation. Roles and actions
  enforce access.
- Optionally hold email and messaging replies for a colleague to review.
  Keep the team's notes private and check for newer messages before sending.
- Connect ChatGPT, Claude or another compatible assistant to the workspace's
  MCP server as yourself. Start with read-only access.
- It changes records only through your actions. Anything destructive,
  irreversible or external requires human approval in this design.
- Send it an invoice, a contract, a scan or a spreadsheet: it reads the file and
  files it on the right record.
- Every group has a purpose, so the agent knows what each chat is for, where to
  post, and when to stay quiet.
- Routines run on a schedule: a morning summary of what needs attention,
  bookkeeping proposals, follow-ups. They report in the right chat and keep a
  record of every run.
- When a decision belongs to a person, it asks that person and keeps the answer.
- Every blueprint you build becomes a new skill.

## What the platform runs for you

- The workspace agent in web chat, Telegram, Slack, WhatsApp and Gmail,
  with a separate connection for each configured bot, app, number or mailbox.
- A permission check on the server for everything the agent reads or changes,
  with the asking member's own roles, and a history entry for every change.
- MCP tools generated from your records and actions, so the agent knows your
  company's software without custom integration.
- Logs of what the agent did, for review.

## Run the code

- Compare an explicit staff role, an invited visitor and legacy grants in the SDK. [Source](code/roles.ts) · [Test](code/roles.test.ts)
- Check approval against the saved output and chat destination. [Source](code/delivery.ts) · [Test](code/delivery.test.ts)

[Local setup](../../examples/README.md) · `npm test -- blueprints/company-agent/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Build our company agent from the company-agent blueprint.
```

## How it fits

It needs the `foundation` for members, companies and contacts. On its own it
answers questions about those records. Each other blueprint adds skills:
`crm` (pipeline questions, follow-ups), `bookkeeping` (bank lines, bills and
proposals), `drive` (filing documents sent in chat), `e-signature` (sending for
signature), `email-marketing` (campaign drafts), `marketing-analytics` and
`ad-fraud-detection` (answers from metrics). Build those first or later; the
agent picks up their actions when they deploy.

For individual accounts, add [personal mail and calendar](../personal-mail-calendar/).
For delegated work, start with [tasks from chat](../chat-tasks/) and
[cloud routines](../cloud-routines/). See the [two walkthroughs](../../docs/agent-examples.md#two-personal-connections-to-try).

## What it is not

- Not a general chatbot. It can search the web when your role allows it. To
  use a browser, your workspace must enable it and your role must allow it.
  The file sandbox has no network access.
- A reviewed sales inbox needs review configured. Web chat streams live.
  Keep it limited to safe answers and hand off quotes for staff approval.
- Connecting a personal assistant gives it the tools its grant and your
  current permissions allow. Its own chat history, instructions and approval
  interface stay with that client. Check the client and your company's policy
  before connecting.

## Authors

- [SegmentStream](https://github.com/segmentstream)
