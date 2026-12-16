# Company agent: variations

Where companies legitimately differ. Each variation lists the options, what
each changes, and the default this blueprint takes.

## Channels

| Option | Changes |
| --- | --- |
| Telegram | One or several bots, direct messages, groups and topics. Choose which groups the bot joins and who can start a turn. |
| Slack | Connect a Slack app. Preserve the thread when replying. Verify team notices against the declared destination. |
| WhatsApp | Each number is a channel. Check the provider and adapter. Standard free-form replies are subject to the 24-hour window. Outside it, verify a permitted template or hand off. |
| Gmail | Each mailbox is a channel. Choose senders and threads to admit, how to treat lists and forwarded mail, and who reviews recipients and replies. |
| App or website | Members sign in. Optional guests get only explicitly allowed tools and limits. Web replies stream live. |
| Several | One workspace agent with a distinct name and connection per channel. Keep each reply, draft and attachment bound to its source. |
| Personal assistant | A separate OAuth grant for the workspace's MCP server. No messaging channel needed. |

Start with one staff channel. Add another when a different sender, queue or
audience warrants it. Use [the examples](../../docs/agent-examples.md).
A workspace-defined adapter needs its own delivery and recovery tests.

## Reply review

- Staff-only questions can receive immediate replies. For customer sales,
  configure `review.default.mode` as `always` and grant exceptions only to
  verified staff. Review follows roles in declaration order. Keep customer
  review first where roles overlap. A sales persona alone does not hold drafts.
- `whenUnsure` permits some replies without a person. Exclude it where every
  quote requires approval. Keep irreversible actions separately guarded.
- For web chat, provide public facts and an explicit handoff to staff.

## Group routing

- **Conversation routing** (default): a small decision model reads the last
  messages and replies only when the agent is the likely addressee and an answer
  is needed. Tune with `thresholds.reply`, and add a `defer` band to let the
  main model decide doubtful messages (each costs a turn).
- **Mention only** (`groups.mode: "mention"`, where your channel honours it;
  see `docs/agent.md`): quieter, but people must tag the agent; for large, busy
  groups.
- **Per chat**: `groups.chats` specializes one chat, such as a stricter
  threshold in the all-hands group.

## Conversation history

- Keep the supported session scope from the installed SDK. Telegram groups
  and forum topics can share context among participants. Slack replies stay
  in their thread. Never rely on a new persona to clear private material.
- Optional long work needs a job reference, the authorised project and the
  input revision. After a lost response check the existing job before retrying.
  Verify the final saved file and current delivery permission separately.

## File intake

- **On request** (default): file when asked, when the file answers the agent's
  request, or in a `filing` chat.
- **Automatic in every chat**: every business document is filed on arrival.
  Right for a small team that forwards everything; add the private-data rule
  below.
- **Submission only**: members without finance access may submit an invoice
  file through a narrow action that files it privately and returns only a
  status, with no reads of bills or bank lines.

## Private documents in groups

- **Direct message only** (default): in a group the agent asks for a direct
  message and does not describe the file.
- **File, never echo**: in a small trusted group the agent files identity papers
  or payslips through a restricted action and replies with the link only, never
  repeating numbers or dates of birth in text.

## Confirmation strictness

- **Platform classes** (default): routine reversible actions run at once;
  destructive, irreversible and external ones show a card.
- **Stricter**: mark more actions irreversible (stage changes in a regulated
  sale, price changes). Expect more cards.
- **Four eyes**: a proposal record that one member prepares and another
  approves, with the action run on approval. Build it in the domain blueprint
  that needs it, not in the agent.

## Routine autonomy

- **Propose only** (default): routines read, write a message, raise questions.
- **Act on certain cases**: a routine role gains a few named actions whose
  rules make the case certain, such as posting a bank line that matches an
  approved bill exactly. Every action it took is listed in the message so a
  member can reply "undo that one".

## Routine delivery

- **Post to the purpose's chat** (default).
- **Direct messages**: each addressee gets their own items
  through a verified, authorised personal destination, useful when people do not read the group.
- **Record only**: the routine run is kept and shown in the app; nobody is
  messaged. The fallback where the channel cannot take exact posts.
- **Fewer messages**: one team summary that only links to each job chat's own
  summary, for teams that want a single morning message to read first.

## Questions to people

- **Ad hoc** (default): the agent or a routine raises a question when it needs
  one.
- **Batches**: an owner queues several questions for one person; the agent
  sends one at a time, waits for the answer, records it verbatim, clarifies if
  needed, then sends the next. Add `batch` and `order` properties and a "next
  open question" read.

## Models and cost

- **One model** (default): the starter's model for every session; preview
  deployments use a small model.
- **By role**: `models.chat.byRole` gives, say, finance a stronger model. The
  model is chosen when a session starts and never changes inside it.
- **Reasoning and caps**: `reasoning` in `agent.ts`; `limits.sessionUsage` for
  the cost cap, or no cap for a small trusted team.
- Voice messages: on by default (`models.stt`), off with `false`.

## Links in replies

- **App links** (default): labeled links to the record's page, from reads or
  the navigation catalog.
- **Open inside the chat app**: on Telegram, a small agent tool turns an app
  URL into a Mini App link after checking, as the member, that the record exists
  and is readable. The tool returns finished Markdown so the model never
  rebuilds the encoded link.

## Replies while working

- **Final reply only**: quiet chats; long tasks look silent.
- **Interim messages** (`channels.telegram.interimMessages: true`, default in
  this blueprint): one short line before a task of minutes. The instructions
  must forbid text alongside `segmentstream__no_reply`.

## Voice in gendered languages

Where the team's language marks the speaker's grammatical gender, choose one
form for the agent and state it in the voice section, so the agent does not
switch between forms.

## Sandbox

- **Base toolset** (default): PDFs, scans, spreadsheets, archives, OCR.
- **Documents toolset**: also edits and converts DOCX and PDF; switch
  `sandbox.ts` when the agent drafts documents.
- **Off**: `"sandbox": false` when the agent never works with files.

## Observability depth

- Start with daily counts by channel and audience. Keep private chat text,
  customer files and contact details out of reports and fixtures.
- For a reported fault, limit authorised diagnostics to the relevant run.
  Agree retention, access and redaction before collecting extra traces.

## Country and time

Nothing in the agent is country-specific. Routines need the company's time
zone, working days and public holidays; cron expressions are UTC, so a step
computes the local business day, and a holiday calendar (a small entity or a
list in code) skips days off.

## Personal or shared connections

Keep the team inbox on a shared connection. Add [member-owned accounts](../personal-mail-calendar/BLUEPRINT.md) only when each user should act through their own credentials. A personal mailbox cannot serve as a bot channel. Offer [cloud routines](../cloud-routines/BLUEPRINT.md) for a narrowly scoped task using a member's trigger. Keep task approval and verification separate from deployment.

## A design studio with long-running work

For a complete design workflow see [Architecture and interiors](../architecture-interiors/), [Materials library](../materials-library/) and [Visual review](../design-review/).

A designer asks for a preview of a room. Save the job ID, project, input
revision, licensed materials, destination and acceptance criteria before
starting. On a lost response look up that job and its artifacts. Resume only
unfinished steps, never a cancelled run. Render a private preview, then reopen
the exact saved output and verify its digest, dimensions and revision.

A reviewer accepts that output for one audience. At delivery recheck project,
role, current revision, file access and target chat or topic. Changes require
fresh review. Editing a project alone cannot delegate its access. Share only
the approved result or a checked link. Keep source models and failed previews
private. Test a lost response, cancellation, a swapped file, a revoked grant
and a changed group before enabling delivery.
