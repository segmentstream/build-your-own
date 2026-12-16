# Build your own company software with an AI agent

**Which parts of the software you pay for could you build yourself?** Give your agent the [workflow catalog](docs/catalog.md) or start with a [product you use](docs/alternatives.md). Try one decision with invented data before connecting a real account.

[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-black)](LICENSE)
![Works with Claude Code](https://img.shields.io/badge/works%20with-Claude%20Code-black)
![Works with Codex](https://img.shields.io/badge/works%20with-Codex-black)
![Works with Cursor](https://img.shields.io/badge/works%20with-Cursor-black)

Each blueprint describes the records, decisions, permissions and tests for one workflow. A preview gives you a design to try. A stable design has been used in production. Every project needs its own validation.

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md.
Start with a read-only assessment. Ask which tools and features we use.
Match our recurring work to the catalog. For each candidate, show what
we could automate, what we still need to keep and one test we can run
with fictional data. Suggest the smallest useful pilot. Stop before setup.
```

Give your coding agent this repository and say what
you want. It asks about your company, shows you a plan, and builds your own
version on [SegmentStream](https://segmentstream.com), the platform for a
company's custom software and AI agents. Your agent writes the business logic;
the platform runs everything underneath it, from the database and permissions
to the warehouse, event collection and pipelines.

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
I want our own CRM, shaped to how we sell.
```

Paste that into Claude Code, Codex or Cursor. Other things to ask for:

- *Build our own marketing analytics on our own tracker, instead of Google Analytics.*
- *Replace Mailchimp with email marketing on our own customer data.*
- *Set up our bookkeeping: ledger, invoices, P&L and balance sheet.*
- *Give us a DocuSign alternative and send contracts from deals.*

![The deals pipeline in SegmentStream's own CRM](assets/screens/hq-deals.webp)

<sub>A deals pipeline built from these designs on the SegmentStream platform. Demo data.</sub>

## Blueprints

[All workflows](docs/catalog.md) · [Agents](docs/catalog.md#agents) · [Service](docs/catalog.md#service) · [Design](docs/catalog.md#design) · [Sales](docs/catalog.md#sales) · [Commerce](docs/catalog.md#commerce) · [Finance](docs/catalog.md#finance) · [Marketing](docs/catalog.md#marketing) · [People](docs/catalog.md#people) · [Operations](docs/catalog.md#operations) · [Industry](docs/catalog.md#industry)

Try one of these combinations.

- [Personal mail and calendar](blueprints/personal-mail-calendar/) for private availability checks and unsent drafts.
- [Tasks from chat](blueprints/chat-tasks/) with [cloud routines](blueprints/cloud-routines/) for an approved task and a verifiable result.
- [Support desk](blueprints/support-desk/) with [incident response](blueprints/incident-response/) for separate customer tickets linked to one incident.
- [Architecture and interiors](blueprints/architecture-interiors/), [materials](blueprints/materials-library/) and [visual review](blueprints/design-review/) for a revision-bound client delivery.
- [Booking](blueprints/booking-scheduling/), [shared inbox](blueprints/shared-inbox/) and [proposals](blueprints/sales-proposals/) for an enquiry that becomes a meeting and a reviewed offer.

### Core blueprints

| Blueprint | Build your own… | Instead of | Status |
| --- | --- | --- | --- |
| [Marketing analytics](blueprints/marketing-analytics/) | Web, product and marketing analytics on your own tracker: sessions, an identity graph, ad spend stitched to visits, conversions, attribution, and which AI agents read your site | Google Analytics, ad-platform reports | stable |
| [CRM](blueprints/crm/) | Companies, contacts, leads and a deal pipeline shaped to how you sell | HubSpot, Salesforce | preview |
| [Email marketing](blueprints/email-marketing/) | Consent, audiences on your own CRM data, campaigns with approval, delivery events | Mailchimp, Klaviyo | stable |
| [Bookkeeping](blueprints/bookkeeping/) | One journal, invoices, bills, fixed assets, multi-currency, P&L and balance sheet | Xero, QuickBooks | stable |
| [Ad fraud detection](blueprints/ad-fraud-detection/) | A verdict with evidence for every website session: bots, automation, data-centre and proxy traffic, AI agents; the full rule set we run in production | ClickCease, traffic verification vendors | stable |
| [Company agent](blueprints/company-agent/) | [One agent, several bots and inboxes](docs/agent-examples.md), with each person’s permissions and reviewed sales replies | Microsoft 365 Copilot, Slack AI | preview |
| [Drive](blueprints/drive/) | Folders, online documents, versions, sharing and comments, linked to your records | Google Drive, Google Docs | stable |
| [E-signature](blueprints/e-signature/) | Envelopes, signers, a signing page and sealed, timestamped PDFs | DocuSign | stable |

Compare the features you actually use. Keep the current system until a pilot has verified permissions, migration, operating costs and recovery.

Most blueprints build on the shared [foundation](foundation/FOUNDATION.md):
companies, contacts, members and the conventions they all follow.

## The platform does the heavy lifting

A blueprint tells your agent what to build. The
[SegmentStream platform](https://segmentstream.com) is where it runs, and it
takes on the parts of company software that are hardest to build and to keep
running. Your agent writes only your business logic: the records, rules,
screens and reports that make the software yours.

| SegmentStream runs | So your agent never builds or operates |
| --- | --- |
| **A company database.** Every write is an action with a permission check on the server, for people, apps and agents alike. Every change is kept in history. Schema changes are planned, tried on a copy first, and refused when unsafe. | A database, migrations, an API, an authorization layer and an audit log |
| **Sign-in and roles.** Members you invite sign in; you can open sign-up by email, Telegram or WhatsApp, keep chosen pages public, and let a website's visitors chat with the agent as guests. Roles are written in code and enforced on every record. | An identity provider and an access model |
| **An API and MCP server for every record.** Claude, ChatGPT and your own agents work with your software through the same permission checks as people. | An integration layer for agents |
| **Real-time event collection.** One endpoint, served by the nearest healthy collector in the US or EU, streams events into warehouse tables in your region with no ingestion job. A first-party tracker covers the browser and the server. | A tag pipeline, collectors and queues |
| **A warehouse with a metrics layer.** Your records replicate into it automatically, next to event and provider data. The same metrics answer screens, the API and agents. | A data warehouse, replication from your database and a semantic layer |
| **Pipelines.** Managed orchestration of ingestions and models: schedules, daily partitions, backfills, retries, checks and lineage, each step in its own isolated worker. | An orchestrator, its workers and a transformation tool |
| **Secure connections.** OAuth and API-key connections to the tools you use, in and out. Credentials stay in SegmentStream and reach the provider through a proxy; your code never sees them. | A secrets store, token refresh and connectors |
| **Workflows and webhooks.** Durable processes started by an action, a schedule or a webhook, with retries and a record of every run. | A job queue, its workers and webhook endpoints |
| **A company agent.** One agent can answer through multiple Telegram bots, WhatsApp numbers, Gmail mailboxes, Slack apps and web chat. | An agent runtime and chat integrations |
| **Hosting and safe change.** Deploys from your Git repository to your own domain or a segmentstream.app address, previews, and development sessions on a private copy of production data, in the region you choose (EU or US). | Servers, CI and staging environments |

Public pages, your own domain, work that takes minutes, AI models without API
keys, pricing: [what the platform supports](docs/platform.md) answers the
questions people ask before they build, in short.

As with any cloud platform, SegmentStream runs the infrastructure, and what you
build on it is your company's own software, in your company's own Git
repository.

<table>
  <tr>
    <td><img src="assets/screens/console-tables-map.webp" alt="Marketing analytics tables and their checks"><br><sub>Marketing analytics: from raw hits to reports, every table checked</sub></td>
    <td><img src="assets/screens/console-workflows.webp" alt="Email marketing workflows"><br><sub>Email marketing: prepare, send, unsubscribe and delivery workflows</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/hq-documents.webp" alt="Documents filed by company and year"><br><sub>Drive: documents filed by company and year</sub></td>
    <td><img src="assets/screens/hq-revenue.webp" alt="Recognised revenue by client and month"><br><sub>Bookkeeping: revenue by client and month</sub></td>
  </tr>
  <tr>
    <td><img src="assets/screens/console-roles-compare.webp" alt="Roles compared, permission by permission"><br><sub>Roles written in code and checked on the server</sub></td>
    <td><img src="assets/screens/console-agent-groups.webp" alt="The company agent in team chats"><br><sub>The company agent in the team's chats</sub></td>
  </tr>
</table>

## How it works

1. **Pick.** Your agent reads [`registry.json`](registry.json) and chooses the
   blueprints that match what you asked for.
2. **Interview.** It asks the questions in the blueprint's interview: how you
   sell, who approves what, which tools you keep. About ten questions, once.
3. **Plan.** It shows you one page: the records, actions, roles, screens and
   data sources it will build, and what it leaves out. You approve or change it.
4. **Build and test.** It writes your version and turns every invariant into a
   test that runs on your laptop, with no account and no real data.
5. **Deploy.** When you say so, it deploys to your SegmentStream workspace. You
   authorize your own connections; your data never touches this repository.

The full procedure your agent follows is in [AGENTS.md](AGENTS.md).

## Run an open source example

Every blueprint includes a `code/` folder. Open **Run the code** in the
blueprint README for the source and its tests. The [example guide](examples/README.md)
explains what each test covers and how to run it. Coding agents can look up
source files and test commands in [registry.json](registry.json). Try the [E-signature example](examples/README.md#e-signature)
to see how a changed PDF, wrong recipient or mismatched timestamp is rejected.
The local tests use invented data and require no SegmentStream account.
The [agent guide](docs/agent-examples.md) walks through a sale across several
channels. [How it works](docs/how-it-works.md) explains how these examples fit
into a full project.

## Taken from software in production

Every `stable` blueprint is taken from custom software running in production
on the SegmentStream platform. The examples use invented records so you
can test a rule locally. Your application still needs its own checks for
access, integrations and delivery.

![The ontology map of SegmentStream's own workspace](assets/screens/console-ontology.webp)

## Questions

**Is this open source?** The blueprints are Apache-2.0: read, adapt and reuse
them freely. They are written for the SegmentStream platform, which runs the
software your agent builds. The designs, invariants and interviews are useful
on any stack.

**Do I need to be a developer?** No, to get a first version. You need a coding
agent and the ability to answer questions about how your company works. The
agent writes, tests and deploys the code. Before you rely on it, have someone
who can read code review it.

**Can I try it before I have access?** Yes, up to deployment. Your agent builds
the project and runs every invariant test locally, on invented data; deploying
it and opening the screens needs a SegmentStream workspace.

**What does it cost?** The blueprints are free. Running your software on
SegmentStream is billed by usage: see [pricing](https://segmentstream.com/pricing).

**Does anything here touch my data?** Local examples use invented records and test doubles. A deployed project can send data to selected providers. Review the deployed code, recipients, scopes and retention before granting access.

**Who is responsible for the software I build?** Your company, as with any
software it writes. A blueprint is a design and the lessons behind it, not
certified or supported software, and nothing in it is legal, tax or financial
advice. Your agent writes the code into your own repository; you review it,
test it, and decide what it does with money, messages, signatures and personal
data. Have a qualified professional check anything with legal or tax effect
before you rely on it. SegmentStream runs the platform; it does not certify or
warrant software built from these blueprints, which are provided as is. See the
[disclaimer](DISCLAIMER.md).

**Can someone build it for us?** Yes. SegmentStream's engineers build the first
version on your data in a fixed-price pilot: [start a pilot](https://segmentstream.com/enterprise).

## Request a blueprint

Missing something your company needs? [Request a blueprint](https://github.com/segmentstream/build-your-own/issues/new?template=blueprint-request.yml),
or add a thumbs-up to an [open request](https://github.com/segmentstream/build-your-own/issues?q=is%3Aissue+is%3Aopen+%22Blueprint%3A%22+in%3Atitle).
We build the most-wanted ones first. To improve an existing blueprint, see
[CONTRIBUTING.md](CONTRIBUTING.md).

## Contribute a blueprint

Know a business from the inside? If you have built or implemented the software
an industry runs on (an ERP, a booking or practice management system, a field
service tool, the books of a particular kind of company), you know what generic
SaaS gets wrong about it. Write it down as a blueprint and every company's
coding agent can build it from what you know. Your agent does the formatting: it interviews
you and writes the files. See [CONTRIBUTING.md](CONTRIBUTING.md) and the
[areas for further contributions](docs/wanted.md).

## Get started

Install the CLI and give your agent this repository:

```sh
curl -fsSL https://segmentstream.com/install.sh | sh
```

New to SegmentStream? [Request access](https://segmentstream.com/#waitlist).

## License

[Apache License 2.0](LICENSE). The blueprints are provided as is, without
warranties of any kind; software built from them is the responsibility of
whoever builds and runs it. Read the [disclaimer](DISCLAIMER.md) before you rely
on anything here. Screenshots show invented demo data. Product
names are trademarks of their owners, named only to describe what a blueprint
can be compared with.
