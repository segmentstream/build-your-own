# How it works

## Blueprints and executable examples

Each blueprint describes a piece of company software and gives the coding
agent the following information.

- **the design**: records, actions, roles, workflows, data flow and screens;
- **the interview**: what to ask you, and what each answer changes;
- **the invariants**: rules that must hold in every version, each with a test;
- **the variations**: where companies legitimately differ, and the default;
- **the pitfalls** describe recurring mistakes.
- **the code** shows a working decision and its test, with the remaining
  integration work listed in the registry.

Your agent reads the blueprint, asks you the questions, shows you a plan, and
writes the software into your own repository. Two companies that build from the
same blueprint end up with different software, because they sell, invoice and
report differently.

[Runnable examples](../examples/README.md) use open source code and synthetic
data to demonstrate individual rules. Read the tests to see which cases pass.
The application still needs its own integrations, permission checks and tests.

## What SegmentStream provides

The code a blueprint produces is only your business logic. Everything every
company app needs runs on the platform:

| You write (with your agent) | SegmentStream runs |
| --- | --- |
| Entities, actions, roles and workflows in `ontology/` | A company database with a permission check on the server for every write, a history of every change, migrations tried on a copy before they apply, durable workflows and webhooks, and a REST API and MCP tools for any agent |
| Screens in `app/` | Hosting, sign-in, previews, development sessions on a private copy of production data, and deploys from Git |
| Ingestions and models in `pipeline/` | A warehouse in your region with your records replicated into it, a metrics layer, and managed orchestration with schedules, partitions, backfills, retries, checks and lineage |
| Connection declarations in `connections/` | OAuth, credential storage and a proxy to each provider, for data in and out; credentials never reach your code |
| Event streams in `events/` | Real-time collection through the nearest healthy US or EU collector into warehouse tables, with no ingestion job, and a first-party tracker for the browser and the server |
| The workspace agent's instructions in `agent/` | The agent in Telegram, Slack or WhatsApp, acting with each member's permissions |

Everything lives in one Git repository your company owns. `segmentstream
deploy` publishes it.

![The ontology map of SegmentStream's own workspace](../assets/screens/console-ontology.webp)

*A workspace map showing records, relationships, actions and roles. Demo data shown.*

## Data and connections

A blueprint is never connected to anyone's real account.

- **Connections are declarations.** The code names a provider, a key and the
  permissions it needs. You authorize it after deploying, in the console or with
  `segmentstream connection authorize <key>`. Tokens never enter the repository.
- **Every source has two adapters.** A `sample` adapter generates invented,
  deterministic data in code; a `real` adapter reads through a connection. Both
  write the same contract table, so models, reports and tests do not care which
  one ran. Tests, demos and screenshots use `sample`.
- **Records are created by actions.** Demo records for CRM, bookkeeping or
  documents are created by a script that calls the same actions people and
  agents use.

## Built in production first

Every blueprint marked `stable` describes custom software running in production
on the SegmentStream platform: for our own team, for our customers, or for the
company of the expert who contributed it. The blueprints are extracted from that
code, generalized, and stripped of anything specific to one company. `preview`
means the design is not yet taken from production and details are still moving; every new blueprint
starts there. A status describes where a design comes from. It is not a
certification or a warranty of any software built from it.

## What stays with SegmentStream

Blueprints describe software that runs in production. A few things remain products or
services of SegmentStream rather than blueprints: advanced attribution models,
budget optimization and incrementality experiments for marketing analytics, and
engineers who build the first version with you. See https://segmentstream.com.
