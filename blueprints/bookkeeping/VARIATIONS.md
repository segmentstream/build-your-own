# Bookkeeping: variations

Where companies legitimately differ. Each variation lists its options, what each
changes, and the default this blueprint takes. Country law (tax, invoicing rules,
retention, payroll) is always a variation, decided with the company's accountant,
never a default.

## Chart of accounts

- **Neutral starter chart** (default when not migrating). Codes and names, with the
  system role or evidence policy in brackets: 1000 Bank, 1010 Cash, 1100 Accounts
  receivable (`receivables`), 1200 Prepayments, 1500 Equipment, 1510 Accumulated
  depreciation, 2000 Accounts payable (`payables`), 2100 Tax payable, 2110 Tax
  recoverable, 2300 Owed to people (`owedToPeople`), 2900 Opening balance clearing
  (`openingBalance`), 3000 Owner's capital, 3100 Retained earnings
  (`retainedEarnings`), 4000 Sales, 4900 Other income, 5000 Cost of sales, 6000
  General expenses, 6100 Rent, 6200 Software, 6300 Travel, 6400 Bank fees
  (`statement`), 6500 Depreciation, 7000 Realised currency gains (`realisedFx`), 7010
  Unrealised currency gains (`unrealisedFx`), 7020 Rounding (`rounding`), 7100 Gain or
  loss on disposal (`assetDisposal`).
- **The previous system's chart** (default when migrating): imported with
  `ledger_account.importChart`, then each system role assigned.
- **A national or industry standard chart**: some countries prescribe one. The
  accountant provides it as a file; it is imported the same way. Nothing in the
  posting path depends on codes, only on classes, types and system roles.

## Legal entities

Each own legal entity is a foundation `Company` marked `isOwn`, and has at most one
book. Its legal identity is kept on the company in every option below.

- **One own company, one book** (default).
- **Several own companies**, one book each, each with its own base currency,
  numbering and lock date. An admin marks each company own before its book is opened.
  An own company that keeps no books here (a dormant entity, one whose books an
  outside firm keeps) simply has no book. Pages and reports gain a book filter; when different teams keep
  different entities, scope roles to books through a path from `me` (such as a
  book-assignment record): a scope cannot name a literal book id, and metric
  queries refuse path scopes, so those teams read figures through the report
  actions, which check the caller's book themselves.
- **Intercompany and consolidation**: postings between entities are ordinary
  journals in each book against intercompany accounts. Consolidated reports and
  eliminations are out of scope.

## Tax on documents and tax returns

- **No tax** builds no tax rates; tax columns are hidden.
- **Tax on lines** (default): a rate's percent and the account its tax posts to;
  invoices compute tax per line; bills and expenses take the tax the document prints.
- **Tax returns** (future blueprint): extend `tax_rate` with a treatment that maps to
  return boxes (standard, zero-rated, exempt, reverse charge, outside scope), add a
  `tax_return` record that sums `journal_line.taxAmount` and net amounts by treatment
  for a period, stamps the lines it reported so a late line is reported once, freezes
  the filed figures and moves the lock date to the period end. Reverse charge posts
  the notional tax on the tax account both ways. Filing to a tax authority, its
  formats and its correction limits are country-specific.
- **Tax-inclusive prices**, **rounding per document instead of per line**, compound
  and withholding taxes: changes to how lines compute tax, decided with the
  accountant.

## Bank feeds and reconciliation (future blueprint)

The first version records payments from documents and statements typed in by
people. The extension points:

- A `bank_account` record behind each money account, and a `bank_line` record per
  real bank movement, imported by a workflow that reads the bank or aggregator page by
  page through a connection, keyed by the bank's own id so reruns add nothing.
- A reconciliation link joins a bank line to the posted line on its money account
  and records the amount matched in the account currency. A movement is
  reconciled when its matched amounts sum to its signed statement amount.
- `journal.recordPayment` can accept a bank line and write the link alongside
  the new posting in the same transaction. A payment already in the ledger
  uses the matching action below.
- Reconciliation compares the bank's balance with the ledger balance and lists bank
  lines not yet posted and ledger lines that name no bank line.
- Suggestions (same amount as an open document, the payee's earlier coding) are a
  read action that stores nothing; posting stays a person's decision or a narrow,
  rule-bound workflow.

### Matching a bank movement to an existing posting

Import through a read-only connection. Key a movement by source account and
provider transaction ID. Two equal debits on one day can be two purchases.
Preserve both IDs, the account currency and the signed minor-unit amount.

When money has already been posted, record a reconciliation link through an
ontology action. Keep the posted journal immutable. For a one-to-one match,
scope candidates to the same book, bank account, currency, direction and amount.
Use the statement date window and available references to narrow the candidates.
Show ambiguous candidates for review. If a book permits interchangeable rows,
define the evidence that makes them equivalent and a stable order for pairing
them. A tie on amount and date alone goes to review.

The action checks that both sides are still available and saves the pair in one
transaction. Enforce uniqueness on each side of a one-to-one link. A replay of
the same pair returns its link. A competing claim must reread the candidates.
For a split payment, use explicit allocations that sum to the movement in its
own currency. Keep reconciliation separate from the decision to post a payment.

## Payroll (future blueprint)

Pay runs are posted as ordinary journals through `journal.post` (gross pay, employer
costs and the liabilities to employees and authorities) and paid with
`journal.recordPayment`. Payslips are `restricted_document` files and employee records
restricted entities. Both reach the warehouse like every stored record (a payslip's
bytes stay in file storage), so only people who may read pay get warehouse access.
Pay calculation is country law.

## Exchange rates

- **Source**: a public central-bank style source (default), the bank's own rates,
  monthly average rates, or manual rates only.
- **Lookback**: how many days back a posting may take the latest earlier rate
  (default 7).
- **Bank's own conversion**: `recordPayment` takes `baseAmountMinor` when the bank
  states what it charged in base currency (default: accepted when given).

## Revaluation method

- **Cumulative adjustment** (default, runs in production at SegmentStream): each month
  end brings the carrying amount to the current rate; settlements realise the
  difference from the carrying amount.
- **Reversing**: post the revaluation at month end and its reversal on the next day.
  Simpler to read per month; requires the reversal to post even when the next period
  is locked soon after.
- **No revaluation**: for books with no foreign money.

## Depreciation

- **Methods**: straight line by months (default), declining balance by an annual
  rate, units of production (add a usage input per month), or none.
- **Conventions**: depreciation from the month of purchase (default) or the month
  after; nothing in the month of disposal (default) or a full or partial month.
- **Capitalisation threshold**: below an amount the accountant sets, purchases are
  expensed, not registered.
- **Asset classes** with default accounts and lives, so registering an asset needs
  fewer inputs.

## Approval and separation of duties

- **One approver** (default): a member with `accountant` approves bills and expenses,
  including ones they entered.
- **Four eyes**: the approver must differ from the person who entered it, always or
  above an amount set on the book.
- **Owner approval above a threshold**: a second approval action that a role holds.

## Invoices

- **Numbering**: one series per book and kind (default), a series per year, or a
  prefix per legal requirement. Some jurisdictions require registered numbering,
  e-invoicing through an authority, or a fiscal device; those are country variations.
- **Printed content**: what the law requires on an invoice (tax identifiers,
  wording, language) comes from the accountant. The seller's identity always comes
  from the book's company; a trading name or a different address for one series is
  a property of the series, never a second copy of the legal name.
- **Delivery**: a print view the member downloads and sends (default), or email
  through the email blueprint, always confirmed by a member.
- **Sales recorded elsewhere**: a shop or payment provider issues its own documents;
  a workflow records each with `sales_invoice.record` under its number and settles it
  with the payout.

## Supplier invoices received through several channels

For an optional inbox or billing connection, have a workflow read one page per
step and file each original through the same intake action used for uploads.
Resolve the book from the configured source and verified buyer identity. Route
an ambiguous buyer to review before creating a bill.

Use a key scoped to the source account and invoice ID for delivery retries.
Within the book, compare the supplier, its invoice number and the original
file's digest with evidence already filed. Attach a second delivery to an exact
match. A reused number with different contents requires review. A digest match
in another book grants no access to that book's document.

Read the invoice total, tax and currency from the invoice. A provider's balance
due may be zero after settlement. Keep the invoice and its settlement as separate
facts. File a genuine zero-total document as evidence and leave the posting
decision to the book's accounting policy.

## Evidence policy

- **Source document makes evidence complete** (default).
- **Source document and proof of payment** both required for `complete`, as some tax
  authorities expect.
- **Thresholds**: below an amount, no receipt is needed.
- **Retention**: how long files are kept is country law; the default keeps them.

## Moving from another system

- **Opening balances** (default): an `opening` journal at the conversion date carries
  every balance except receivables and payables; each open invoice and bill is
  recorded individually (`sales_invoice.record`, `bill.enter` and `bill.approve`) on
  its original date, coded to the opening balance clearing account; fixed assets are
  registered with `openingDate` and `openingAccumulatedMinor` and their opening cost
  and depreciation lines name them. The clearing account must end at zero.
- **Full history**: every month's journals through `journal.post` with the old
  system's number in `sourceRef` and a key per old journal, then the migration check
  month by month.
- **No migration**: a new company starts with an opening capital journal.

At a migration cutover, record the last source boundary, reconcile through it
and hand each write path to one owner. Retire scheduled imports for records the
new system now owns. Replaying the last imported batch must preserve a later
authorised edit as well as the posted balances.

## Accounting basis and period-end entries

- **Accrual basis** (default): income when invoiced, costs when billed.
- **Cash basis reporting**: a report that counts revenue and costs when paid, from
  the payment journals' settled documents. The ledger stays the same.
- **Accruals and deferred revenue** can also use a line-level plan and
  accountant-approved period-end postings through the ledger posting path.
- **Monthly prepayment releases** are optional. For supplier prepayments, an accountant
  identifies the part of a booked bill line carried on the prepayment account,
  the expense account and the service months. One schedule belongs to one
  source line. Use its original base-currency carrying amount. If the cost was
  already expensed, the accountant first authorises the reclassification.
- Drafting a schedule lays out monthly amounts in minor units. Assign the
  rounding remainder to the final month. Activation checks the reviewed revision.
  Editing future months creates a new draft revision and preserves posted months.
  A month-end workflow calls the posting action for due months of active schedules.
  Key each release by schedule and accounting month across all revisions. Post a debit to expense and a credit to the prepayment asset. Write
  the balanced journal and its link to the instalment atomically. Respect the
  book's time zone and lock date. A refused release stays outstanding for review.
  Compute the unreleased amount from the original amount and posted releases.
- **Year-end closing journal**: by default retained earnings are computed, not
  posted; some accountants want an explicit closing journal.

## Analysis on lines

Departments, projects, classes or locations as tracking options on journal lines,
with report filters. Not built by default.

## Reconciliation at scale

Apply currency, account, party, date, sign, reference and **remaining**
balance checks to the full candidate set before truncating a screen. Stream
pages until exhaustion or the second qualifying candidate. Missing pages,
ties and stale balances go to review. Re-read balances in the same locked
transaction as any authorised allocation. Keep the original receipt and its
caption together for review. A caption can inform a proposal, never post it.

## Prepaid fixed assets

Optionally match a supplier advance to an asset receipt. Preserve separate
payment, evidence and receipt IDs. On approved receipt clear the advance
against the asset acquisition using the accountant's account mapping. Only
an unpaid balance can create a payable. Keep the in-service date separate.
Reverse by a linked correcting entry in an open period with human approval.
Confirm tax treatment and depreciation policy with the accountant.
