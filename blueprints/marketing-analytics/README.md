# Marketing analytics: build your own Google Analytics alternative

Web, product and marketing analytics as one data chain you own: your own tracker,
sessions, an identity graph, ad costs stitched to visits, declared conversions and
attribution. It is built to replace Google Analytics and the attribution reports inside ad
platforms.

**Alternative to** Google Analytics (GA4), Adobe Analytics, Mixpanel, Heap, Matomo, Plausible, PostHog, Triple Whale, Northbeam, Rockerbox, Hyros, Dreamdata, HockeyStack and Google Ads and Meta Ads attribution reports: built by your own coding agent on [SegmentStream](https://segmentstream.com), shaped to how your company works.

## What you get

- Every page view and conversion lands in your own warehouse, collected by your own
  first-party tracker on the browser and the server, with no third-party tag.
- Channel reports you can explain row by row: each session's source, medium and
  campaign follow written rules, and each conversion shows the visits it was credited to.
- Paid ROAS with its attribution model and an optional separate ratio of all net sales to spend.
- Spend, clicks, CPC, CTR, CPA and ROAS per platform, campaign and channel, from Google
  Ads and Meta costs joined to the sessions they paid for.
- First-click and last-click attribution computed side by side, over one identity graph
  that links a person's browsers when they sign in or leave an email.
- A report of which AI assistants, AI crawlers and search bots read which pages, kept
  apart from human traffic so bots never inflate your numbers.
- Data-quality pages that show tracking gaps, unmatched paid traffic and identity
  conflicts before they turn into wrong decisions.
- A parity kit for the weeks you run your previous tool side by side, so every
  difference is measured and explained rather than argued about.
- Answers from the workspace agent, such as "what did paid social cost per lead last
  month under last click?", computed from the same metrics as the reports.

## What the platform runs for you

- Real-time event collection: one endpoint, served by the nearest healthy
  collector in the US or EU, streams page views and server request evidence from
  the first-party tracker into warehouse tables in your region, with no
  ingestion job and no third-party tag.
- A warehouse in your region where events, ad costs and your CRM records meet
  without exports.
- Connections to Google Ads and Meta Ads with OAuth; credentials stay in
  SegmentStream, and cost ingestion runs through them.
- Managed pipelines for sessions, the identity graph, cost stitching and
  attribution: daily partitions, backfills when a rule changes, retries, checks
  and lineage.
- A metrics layer, so reports, the API and the company agent answer from the
  same definitions.

## Run the code

- Compare paid ROAS by click date with MER by order date. [Source](code/ratios.ts) · [Test](code/ratios.test.ts)

[Local setup](../../examples/README.md) · `npm test -- blueprints/marketing-analytics/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Build our Marketing analytics from the marketing-analytics blueprint.
```

## How it fits

- **crm**: website leads carry a submission ID that the CRM's lead records too, so a
  lead in the CRM shows its first click and campaign, and won deals can become offline
  conversions.
- **ad-fraud-detection**: adds the full invalid-traffic rules on top of the same hits
  and sessions; this blueprint ships only the basic split of people, agents and bots.
- **email-marketing**: campaign links carry UTM tags, so email shows up as its own
  channel with its conversions.
- **company-agent**: the workspace agent answers analytics questions in chat with the
  metrics declared here.

## What it is not

- Not a tag manager or an audience tool: it does not fire third-party pixels, build
  remarketing audiences or send conversions back to ad platforms by default.
- Not real time: reports are rebuilt on a schedule, by default once a day after the
  ad platforms settle the previous day's costs.
- Advanced attribution models, budget and portfolio optimization, and incrementality
  experiments are not part of this blueprint; SegmentStream offers them as a service.
- Not legal advice. Tracking, cookies and identity matching are regulated (GDPR,
  ePrivacy and others); your version follows the consent rules you choose, so
  check them with whoever advises you on privacy.

## Authors

- [SegmentStream](https://github.com/segmentstream)
