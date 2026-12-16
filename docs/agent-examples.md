# One workspace, several ways to ask

A customer emails a print shop. “Can you deliver 200 invitations by Friday?”
A salesperson asks in Telegram, “Which orders need a decision today?”
The manager opens Claude and asks, “What did we quote for this order?”

All three questions can use the same order. The customer can ask about their
own request. The salesperson can work the queue. The manager can use a
personal assistant with read-only access. The shop chooses who sees what.

## What is the company agent?

The company agent is the assistant the workspace runs. It can look up an
order, use the shop's pricing rules, draft a reply and ask a person to decide.
The company supplies the instructions and the actions it can take. A language
model helps it understand the request. The workspace checks permission on each
read and action.

| What you choose | What it controls | Print shop example |
| --- | --- | --- |
| Workspace | Records, business rules, actions and permissions | Orders, availability and quotes |
| Channel | Where a message arrives and which account replies | A Telegram bot, a WhatsApp number, a Slack app or a Gmail mailbox |
| Persona | How the agent approaches a conversation | Ask a customer about paper size, give staff a checklist |
| Identity and roles | Whose authority applies and which records and actions they can use | A customer sees their order, an estimator sees the queue |
| Review | Who checks a proposed reply before it leaves | A salesperson checks the quote and recipients |
| Workflow | Which task runs on a schedule or after an event, with its own role | Remind staff of quotes due today |
| MCP connection | How another assistant can use this workspace's tools | A manager connects ChatGPT to read order totals |

A bot is one way to reach the agent. Adding a bot gives you another conversation
and sender. Granting a role gives a person access. Changing a persona changes
the instructions the agent follows. These are three separate decisions.

## Which setup fits?

### One Telegram bot for several roles

A community workshop uses one bot. A visitor can ask about opening hours.
After signing in, an applicant can check their own application. A member can
book a bench. A coordinator can review applications and confirm an invitation.
If the coordinator loses that permission, their next attempt must fail even
in an old conversation. Keep individual applications out of the group.

Choose this when people already know where to write and need different actions.
Decide separately whether visitors may start a conversation.

### Two bots for one workspace

The print shop gives clients an orders bot and staff a production bot. Both
use the same orders. One person may use both. The two bots have separate
conversations, files and reply routes. The person's verified account can be
the same across both bots. Someone who finds the production bot still needs
staff access to use staff actions.

Choose this when the sender, audience or instructions should differ. The same
idea works for several WhatsApp numbers or several mailboxes. Give each a
name and its own connection. Share the order through permitted record reads.
Keep private chat history in its original conversation.

### Sell through email and WhatsApp

1. **Receive.** A customer emails the invitation request. The inbox recognises
   a new thread and records one enquiry, even if the provider retries.
2. **Qualify.** The agent checks the linked deal and asks for the missing
   paper size. It uses the customer's stated quantity and requested date.
3. **Check.** An availability action checks the production calendar. A pricing
   action returns the amount and currency. If either source is unavailable,
   the draft leaves that promise open.
4. **Review.** The salesperson sees a proposed reply, the verified facts,
   any open question, the recipients and the exact attachment. An internal
   note stays private. The salesperson can edit, return or reject the draft.
5. **Send.** If a newer message changed the quantity, stop and revise the
   quote. Otherwise an authorised approval sends once through the original
   mailbox and thread. Track delivery separately from approval.
6. **Continue.** A WhatsApp message asks about the order. Verify the link to
   the customer before showing order details. If it is unclear, let staff
   resolve it. A shared display name is insufficient. Keep the WhatsApp reply
   on the right number and check its reply window.
7. **Follow up.** Staff see the deal, owner and next step. A reminder prompts
   the owner. The customer receives no marketing sequence by signing up for a
   quote. Staff can propose a better sales rule after editing a draft and
   test it on invented enquiries before approving it.

Build this with [Company agent](../blueprints/company-agent/) and the
[reviewed sales inbox](../blueprints/crm/BLUEPRINT.md#reviewed-sales-inbox).
An inbox, a pricing action and a calendar need to be connected or built.
Enabling a channel alone does not supply them.

### Use an assistant you already have

MCP stands for Model Context Protocol. It lets a compatible assistant call
the tools a workspace exposes. You can use this without setting up a chat bot.
The external assistant keeps its own conversation and instructions. Connecting
it does not import the company agent's personas, sessions or review settings.

1. Copy the MCP address from the workspace app's Start page. It looks like
   `https://app.example.com/mcp`. Choose the intended workspace.
2. Add a remote MCP connection in ChatGPT or Claude where enabled. For
   [Grok Bot](https://docs.grok.com/grok-bot/mcp.md), check that your account
   allows a custom remote server with OAuth. Verify the chosen client with a
   harmless read before relying on it.
3. Sign in to that workspace, check the app and return address on the consent
   page and start with **read only**. Ask for a sample order you may see.
   Check that another customer's order stays private and an edit is refused.
4. Repeat with a separate, clearly named connection for each workspace.
   Select only the intended connection for a conversation. Review the client's
   data handling policy before sending company information to it. Revoke the
   grant when no longer needed.

A client can only use tools allowed by the current member and the grant.
Enforce required approvals in the workspace action itself for every client.
Keep a shared bot off a person's private connector. A service with a narrow
role and a bot that verifies each speaker need different setups.

## Two personal connections to try

**“Read the thread I selected. When could I meet tomorrow? Draft a reply for me.”**
Use [personal mail and calendar](../blueprints/personal-mail-calendar/BLUEPRINT.md).
Each member connects their own accounts in the app. Return suggested times
and an unsent reply privately. A shared inbox uses its own credentials.
Ask separately before sharing times, sending mail or inviting anyone.
The member can disable background use without losing interactive access.

**“Find out why the example test fails and bring me a report.”**
Use [tasks from chat](../blueprints/chat-tasks/) and [cloud routines](../blueprints/cloud-routines/BLUEPRINT.md).
Review the exact text, target and cost before launching the member's Claude Code
routine. If the provider accepts the job, save the launch receipt. Check the
result separately. A timeout calls for reconciliation. Require separate
approval for a merge or deployment.

Both examples depend on the workspace builders' handling of credentials.
Keep the routine isolated from personal messages and calendar data.

## Other jobs for the same design

| Request | What to connect | Where to stop |
| --- | --- | --- |
| “Have we paid this invoice?” | Documents, bills and reconciled payments | Link the evidence. Ask finance to resolve ambiguous matches |
| “Why did paid sales change?” | Governed reporting metrics | State dates, attribution model and currency. Label sample data |
| “Send the approved drawing” | Project permissions and versioned files | Check the saved revision and recipients before sending |
| “Please help with my order” | A public help chat and a support queue | Verify identity for account details. Hand over unresolved issues with permission |
| “What needs doing on my shift?” | Assigned tasks and a calendar | Show the caller's tasks. Keep personnel details private |
| “What failed overnight?” | A scheduled check and a team destination | Alert once, update on recovery and keep sensitive details behind sign-in |

## Ask your coding agent

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md.
Use company-agent and crm. Plan a reviewed sales inbox for a print shop.
Start with email and a private Telegram bot for staff. Explain who may see
each order and who may send a quote. Show one invented enquiry through the
whole process, including a changed quantity. Keep messages in test mode.
Ask me before connecting a real account or sending anything.
```
