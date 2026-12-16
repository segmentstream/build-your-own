# Browse by job

Pick the smallest workflow that meets your needs. Also see the [product index](alternatives.md).
Each preview covers a design and local examples. Test the full project and its integrations separately.
Read [the build procedure](../AGENTS.md), [review rules](action-pattern.md) and [example setup](../examples/README.md).

## Agents

| Blueprint | Scope | Status | Local tests |
| --- | --- | --- | --- |
| [Tasks from chat](../blueprints/chat-tasks/) | Capture a task in a conversation, assign work and return a verified progress report to an authorized destination. | preview | [current-report](../blueprints/chat-tasks/code/current-report.test.ts) |
| [Cloud routines](../blueprints/cloud-routines/) | Turn a request in chat into a reviewed cloud task, launch the member’s Claude Code routine and track its result. | preview | [next-step](../blueprints/cloud-routines/code/next-step.test.ts), [launch](../blueprints/cloud-routines/code/launch.test.ts) |
| [Model evaluation](../blueprints/model-evaluation/) | Compare model revisions on frozen synthetic cases and block a rollout when required behavior regresses. | preview | [regressions](../blueprints/model-evaluation/code/regressions.test.ts) |
| [Personal mail and calendar](../blueprints/personal-mail-calendar/) | Let a signed-in member ask about their own Gmail and Google Calendar, find free time and review a reply in private. | preview | [can-brief](../blueprints/personal-mail-calendar/code/can-brief.test.ts), [owned](../blueprints/personal-mail-calendar/code/owned.test.ts) |

## Commerce

| Blueprint | Scope | Status | Local tests |
| --- | --- | --- | --- |
| [Digital product delivery](../blueprints/digital-delivery/) | Issue a buyer-specific download for a paid digital product and revoke future access after a refund. | preview | [download](../blueprints/digital-delivery/code/download.test.ts) |
| [Inventory and purchasing](../blueprints/inventory/) | Track lot balances by location, reserve units and replenish stock from purchase orders. | preview | [reorder](../blueprints/inventory/code/reorder.test.ts) |
| [Light manufacturing](../blueprints/manufacturing/) | Turn a versioned bill of materials into a production batch with component traceability and recorded yield. | preview | [required-units](../blueprints/manufacturing/code/required-units.test.ts) |
| [Point-of-sale settlement](../blueprints/pos-settlement/) | Reconcile register shifts and calculate brand balances from sales, returns and consignment agreements. | preview | [cash-gap](../blueprints/pos-settlement/code/cash-gap.test.ts) |
| [Catalog and orders](../blueprints/product-orders/) | Publish product variants, capture an order at a known price and let buyers track only their own orders. | preview | [remaining](../blueprints/product-orders/code/remaining.test.ts) |
| [Wholesale buyer portal](../blueprints/wholesale-portal/) | Show company-specific prices and validate wholesale orders against buyer authority and pack sizes. | preview | [valid-packs](../blueprints/wholesale-portal/code/valid-packs.test.ts) |

## Core

| Blueprint | Scope | Status | Local tests |
| --- | --- | --- | --- |
| [Marketing analytics](../blueprints/marketing-analytics/) | Your own tracker, sessions, identity graph, ad costs, conversions and attribution in a warehouse you own, with reports on people, channels, spend and the AI agents that read your site. | stable | [ratios](../blueprints/marketing-analytics/code/ratios.test.ts) |
| [CRM](../blueprints/crm/) | Leads from your forms, triage, deal pipelines and customers on your own companies and contacts, shaped to how you sell. | preview | [review](../blueprints/crm/code/review.test.ts) |
| [Email marketing](../blueprints/email-marketing/) | Consent by topic, audiences on your own customer records, campaigns with a separate approval, and delivery events that keep your list clean. | stable | [wake](../blueprints/email-marketing/code/wake.test.ts) |
| [Bookkeeping](../blueprints/bookkeeping/) | One general ledger for invoices, bills, expenses with receipts, fixed assets and multi-currency, with the reports your accountant reads. | stable | [match](../blueprints/bookkeeping/code/match.test.ts) |
| [Ad fraud and bot detection](../blueprints/ad-fraud-detection/) | A verdict with its evidence for every website session and conversion: the full rule set SegmentStream runs in production for bots, spoofed crawlers, automation, data-centre traffic and AI agents. | stable | [evidence](../blueprints/ad-fraud-detection/code/evidence.test.ts) |
| [Company agent](../blueprints/company-agent/) | One workspace agent for your bots, inboxes and web chats, with roles for each person and human review for sales replies. | preview | [roles](../blueprints/company-agent/code/roles.test.ts), [delivery](../blueprints/company-agent/code/delivery.test.ts) |
| [Drive](../blueprints/drive/) | Company files and online documents in one folder tree, with versions, PDFs, sharing, comments and an access log. | stable | [edition](../blueprints/drive/code/edition.test.ts) |
| [E-signature](../blueprints/e-signature/) | Envelopes, signers, a signing page and sealed, timestamped PDFs. | stable | [ontology](../blueprints/e-signature/code/ontology.test.ts), [timestamp](../blueprints/e-signature/code/timestamp.test.ts) |

## Design

| Blueprint | Scope | Status | Local tests |
| --- | --- | --- | --- |
| [Architecture and interiors](../blueprints/architecture-interiors/) | Coordinate room selections, drawings and client delivery against an exact revision of a design model. | preview | [can-issue](../blueprints/architecture-interiors/code/can-issue.test.ts) |
| [Visual review and delivery](../blueprints/design-review/) | Collect comments on a specific render, compare revisions and release only the approved image or drawing. | preview | [signed-off](../blueprints/design-review/code/signed-off.test.ts) |
| [Materials library](../blueprints/materials-library/) | Compare finish samples and furniture variants against room dimensions, placement constraints and usage rights. | preview | [fits](../blueprints/materials-library/code/fits.test.ts) |

## Finance

| Blueprint | Scope | Status | Local tests |
| --- | --- | --- | --- |
| [Bank reconciliation](../blueprints/bank-reconciliation/) | Extend the journal with bank statement controls, transfer pairing and reviewed matching exceptions. | preview | [reconciles](../blueprints/bank-reconciliation/code/reconciles.test.ts) |
| [Supplier bill intake](../blueprints/bill-intake/) | File incoming supplier invoices, check duplicates across channels and prepare a reviewed bill. | preview | [classify](../blueprints/bill-intake/code/classify.test.ts) |
| [Cloud cost allocation](../blueprints/cloud-costs/) | Allocate a cloud invoice across products by measured usage and flag unexplained margin changes. | preview | [split-cost](../blueprints/cloud-costs/code/split-cost.test.ts) |
| [Equity and options](../blueprints/equity/) | Reconstruct ownership and vested options at a chosen date from approved corporate events. | preview | [vested](../blueprints/equity/code/vested.test.ts) |
| [Receivables follow-up](../blueprints/receivables/) | Prioritize overdue invoices and suspend collection drafts when receipts, disputes or payment promises change. | preview | [due](../blueprints/receivables/code/due.test.ts) |
| [Contract revenue schedules](../blueprints/revenue-schedules/) | Map contract obligations to invoice dates and proposed revenue periods while keeping billing separate from recognition. | preview | [allocate](../blueprints/revenue-schedules/code/allocate.test.ts) |
| [Spend and approvals](../blueprints/spend-approvals/) | Reserve budget for expenses and advances, then reconcile card receipts and cash returns. | preview | [reserve](../blueprints/spend-approvals/code/reserve.test.ts) |
| [Subscription billing](../blueprints/subscription-billing/) | Convert plan changes into reviewed invoice adjustments and track failed renewals separately from service delivery. | preview | [prorate](../blueprints/subscription-billing/code/prorate.test.ts) |

## Industry

| Blueprint | Scope | Status | Local tests |
| --- | --- | --- | --- |
| [Construction projects](../blueprints/construction-projects/) | Track requests for information, submittals, signed changes and retained balances by construction package. | preview | [committed](../blueprints/construction-projects/code/committed.test.ts) |
| [Courses and cohorts](../blueprints/courses-cohorts/) | Enroll learners into a dated cohort, track required lessons and prepare completion certificates. | preview | [complete](../blueprints/courses-cohorts/code/complete.test.ts) |
| [Field service](../blueprints/field-service/) | Schedule technician visits with travel time, capture work and parts on mobile and prepare a billable handover. | preview | [fits-route](../blueprints/field-service/code/fits-route.test.ts) |
| [Nonprofit fundraising](../blueprints/fundraising/) | Track pledges, settled gifts and restricted fund allocations without counting commitments as cash. | preview | [outstanding](../blueprints/fundraising/code/outstanding.test.ts) |
| [Hotel and short-stay operations](../blueprints/hotel-operations/) | Manage room nights, rate plans, check-in and housekeeping readiness across direct and channel bookings. | preview | [free-stay](../blueprints/hotel-operations/code/free-stay.test.ts) |
| [Insurance agency operations](../blueprints/insurance-agency/) | Track policy terms, carrier responses, claim follow-ups and renewal work without inferring coverage. | preview | [renewal](../blueprints/insurance-agency/code/renewal.test.ts) |
| [Legal practice intake](../blueprints/legal-practice/) | Screen new matters for conflicts before opening a restricted case file, deadline calendar and time register. | preview | [clearance](../blueprints/legal-practice/code/clearance.test.ts) |
| [Practice scheduling and packages](../blueprints/practice-management/) | Coordinate appointment packages and administrative eligibility while keeping clinical notes outside the scheduling workflow. | preview | [credits](../blueprints/practice-management/code/credits.test.ts) |
| [Property management](../blueprints/property-management/) | Manage unit leases, rent schedules, maintenance and owner statements with separate tenant access. | preview | [overlap](../blueprints/property-management/code/overlap.test.ts) |
| [Real estate brokerage](../blueprints/real-estate/) | Coordinate listings, private showings and competing offers with clear representation boundaries. | preview | [present](../blueprints/real-estate/code/present.test.ts) |
| [Restaurant operations](../blueprints/restaurant-operations/) | Route kitchen tickets by station and reconcile menu modifiers, ingredient consumption and shift totals. | preview | [voided](../blueprints/restaurant-operations/code/voided.test.ts) |

## Marketing

| Blueprint | Scope | Status | Local tests |
| --- | --- | --- | --- |
| [Cohort and lifetime value analysis](../blueprints/cohort-analytics/) | Measure returning customers and lifetime net sales by acquisition cohort using a consistent order history. | preview | [net-per-buyer](../blueprints/cohort-analytics/code/net-per-buyer.test.ts) |
| [Editorial CMS and changelog](../blueprints/editorial-cms/) | Review page revisions, schedule an edition and derive a public changelog from published material. | preview | [visible](../blueprints/editorial-cms/code/visible.test.ts) |
| [Mention monitoring](../blueprints/mention-monitoring/) | Track public mentions from permitted sources, group duplicates and review possible responses. | preview | [unseen](../blueprints/mention-monitoring/code/unseen.test.ts) |
| [Social publishing](../blueprints/social-publishing/) | Plan a campaign across channels and publish only the approved version for each account. | preview | [pending](../blueprints/social-publishing/code/pending.test.ts) |

## Operations

| Blueprint | Scope | Status | Local tests |
| --- | --- | --- | --- |
| [Data import kit](../blueprints/data-import/) | Dry-run historical imports, restore relationships and prove parity at a controlled cutover. | preview | [plan](../blueprints/data-import/code/plan.test.ts) |
| [Projects and billable time](../blueprints/projects-time/) | Track project budgets, time entries and retainer consumption before preparing invoice lines. | preview | [overage](../blueprints/projects-time/code/overage.test.ts) |
| [Recurring checklists](../blueprints/recurring-checklists/) | Create recurring duties from versioned checklists and keep evidence of each completed occurrence. | preview | [missing](../blueprints/recurring-checklists/code/missing.test.ts) |

## People

| Blueprint | Scope | Status | Local tests |
| --- | --- | --- | --- |
| [HR and time off](../blueprints/hr-leave/) | Keep employment terms private and reconcile leave requests against effective policies and working calendars. | preview | [leave-minutes](../blueprints/hr-leave/code/leave-minutes.test.ts) |
| [Payroll preparation](../blueprints/payroll-preparation/) | Assemble approved time, contract terms and deductions into a private draft pay statement. | preview | [net-draft](../blueprints/payroll-preparation/code/net-draft.test.ts) |
| [Recruiting](../blueprints/recruiting/) | Coordinate applications and structured interviews while keeping scorecards independent and retention time-limited. | preview | [ready-for-debrief](../blueprints/recruiting/code/ready-for-debrief.test.ts) |
| [Time and attendance](../blueprints/time-attendance/) | Compare planned shifts with actual attendance, unpaid breaks and reviewed corrections. | preview | [minutes](../blueprints/time-attendance/code/minutes.test.ts) |

## Sales

| Blueprint | Scope | Status | Local tests |
| --- | --- | --- | --- |
| [Lead qualification and routing](../blueprints/lead-routing/) | Qualify incoming leads against explicit territory rules and preserve an existing account owner. | preview | [route](../blueprints/lead-routing/code/route.test.ts) |
| [Partner program](../blueprints/partner-program/) | Review partner applications, attribute a converted customer and calculate an eligible reward basis. | preview | [eligible](../blueprints/partner-program/code/eligible.test.ts) |
| [Sales coaching](../blueprints/sales-coaching/) | Compare responses to fictional sales conversations using a common rubric and turn reviewed lessons into guidance. | preview | [qualifies](../blueprints/sales-coaching/code/qualifies.test.ts) |
| [Sales commissions](../blueprints/sales-commissions/) | Calculate seller shares for paid deals and retain the original split when a refund arrives. | preview | [adjustment](../blueprints/sales-commissions/code/adjustment.test.ts) |
| [Sales proposals](../blueprints/sales-proposals/) | Compare available options for a deal and prepare a time-limited quote whose PDF matches the reviewed price. | preview | [quote-total](../blueprints/sales-proposals/code/quote-total.test.ts) |
| [Shared inbox](../blueprints/shared-inbox/) | Bring email and chat conversations into a deal queue where one teammate can take over an approved draft. | preview | [may-claim](../blueprints/shared-inbox/code/may-claim.test.ts) |

## Service

| Blueprint | Scope | Status | Local tests |
| --- | --- | --- | --- |
| [Booking and scheduling](../blueprints/booking-scheduling/) | Offer available appointments across people and rooms, hold a slot and move a confirmed booking without losing the old slot on failure. | preview | [available](../blueprints/booking-scheduling/code/available.test.ts) |
| [Incident response](../blueprints/incident-response/) | Group repeated alerts into an incident with an owner, an acknowledgement deadline and a verified recovery. | preview | [escalate](../blueprints/incident-response/code/escalate.test.ts) |
| [Knowledge base](../blueprints/knowledge-base/) | Answer questions from approved articles while preserving citations and source permissions. | preview | [can-cite](../blueprints/knowledge-base/code/can-cite.test.ts) |
| [Membership and classes](../blueprints/membership-classes/) | Review club applications, invite members and allocate class seats against active passes. | preview | [promote](../blueprints/membership-classes/code/promote.test.ts) |
| [Product feedback](../blueprints/product-feedback/) | Collect in-app suggestions, combine duplicate requests and follow up with each reporter privately. | preview | [supporters](../blueprints/product-feedback/code/supporters.test.ts) |
| [Support desk](../blueprints/support-desk/) | Follow a customer ticket from first response through engineering escalation, release verification and reopening. | preview | [ticket-state](../blueprints/support-desk/code/ticket-state.test.ts) |
