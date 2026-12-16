# Bookkeeping: invariants

Rules that hold in every version, whatever the company. Each one becomes a test in
the project, run on the harness in [testing](../../docs/testing.md) with invented records (a book `main` of
Northwind, an own company, in a two-decimal base currency, a starter chart, rates for one foreign currency). Amounts
below are minor units.

## The ledger

### 1. Every posted journal balances to zero in base currency

- **Why**: an unbalanced entry makes the trial balance and balance sheet wrong for
  ever, and nothing downstream can find it.
- **Test**: post lines of +1000 and −999. Expect a rejection that names the
  difference and no journal. Post +1000 and −1000: expect `posted`. Also reject one
  line, more than 200 lines, and lines that are all zero.

### 2. A posted journal never changes; corrections are new journals

- **Why**: the books are evidence. A silent edit destroys the audit trail that the
  record history and the reversal provide.
- **Test**: post a journal, then call every action that writes `journal` or
  `journal_line` with it as input. Expect each to refuse or to write a new journal,
  and the original's date, lines, accounts and amounts to be unchanged.

### 3. A reversal is the exact opposite, posted once, and never itself reversed

- **Why**: a second reversal, or a reversal of a reversal, silently re-posts or
  doubles an entry.
- **Test**: reverse a journal on a later date. Expect each account's net effect of
  the pair to be zero and `reversalOf` set. Reverse it again: refused. Reverse the
  reversal: refused. Reverse dated before the original: refused.

### 4. A journal a document or asset owns is undone only through its owner

- **Why**: reversing an invoice's recognition directly leaves an `issued` invoice
  with nothing owed, and the next payment over-settles it.
- **Test**: issue an invoice and call `journal.reverse` on its recognition. Expect a
  refusal that names `sales_invoice.void`. The same for a bill, an expense and an
  asset disposal.

### 5. Nothing posts on or before the lock date

- **Why**: a closed period has been reported to someone; a late posting changes
  figures they already rely on.
- **Test**: close through 31 March. Expect a refusal from every posting path dated 31
  March (manual journal, draft post, reversal, issue, approve, void, payment,
  allocation, depreciation, revaluation, disposal), and success on 1 April.

### 6. Only `book.reopenTo` moves the lock date earlier, with a reason

- **Why**: reopening a closed period is the most dangerous change in the books and
  must be deliberate, attributed and explained.
- **Test**: call `book.closeThrough` with an earlier date: refused. Call
  `book.reopenTo` without a reason: refused. With a reason and `financeAdmin`: the
  lock date moves and the history shows the member and the reason. A member with
  only `financeOwner` is refused.

### 7. Journal numbers are unique and consecutive per book, given only at posting

- **Why**: gaps and duplicates are what auditors look for first.
- **Test**: post three journals concurrently in one book. Expect numbers n, n+1, n+2
  with no duplicate. A saved draft has no number. A refused posting consumes none.

### 8. Every line belongs to its journal's book, on an active account, with the journal's date and status

- **Why**: metrics filter lines alone; a line in another book or with a stale
  `posted` flag moves money between companies or into drafts.
- **Test**: post a line on another book's account: refused. Post on an archived
  account: refused. After `postDraft`, expect every line's `posted`, `date` and
  `book` to equal the journal's.

### 9. A repeated key returns the first journal and never posts twice

- **Why**: retries, workflows and imports call again after uncertain answers.
- **Test**: post with key `k` twice: one journal, the second answer `replayed`. Post
  key `k` with a different amount: refused, naming the key. Run `monthEndClose` twice
  for the same month: one depreciation journal and one revaluation journal per book.

## Money and currencies

### 10. Money is integer minor units with each currency's exponent

- **Why**: floats drift, and a fixed factor of 100 is wrong for currencies with zero
  or three decimals.
- **Test**: in a two-decimal base book, convert 1000 units of a zero-decimal currency
  at a rate of 150 per base unit: expect 667 base minor units (6.67). Convert 1000
  minor units of a three-decimal currency at 0.5: expect 200. No money property is
  `p.number`.

### 11. A foreign posting uses a recorded rate, or is refused

- **Why**: a guessed rate of 1, or a rate fetched mid-transaction, makes amounts
  unrepeatable and unauditable.
- **Test**: post a foreign line with no rate within `rateLookbackDays`: refused,
  naming the currency and date. Record a rate four days earlier: the posting uses
  it. Replace that rate afterwards: the posted line's `amountMinor` is unchanged.

### 12. Currency amounts travel with their lines

- **Why**: revaluation and foreign outstanding amounts are sums of currency amounts;
  a line without one silently drops money from them.
- **Test**: a line with `currency` but no `currencyAmountMinor`, or the opposite:
  refused. Opposite signs: refused. A line on an account whose `currency` is set,
  without that currency: refused. A control line naming a base-currency invoice still
  carries the invoice's currency and amount.

### 13. Revaluation brings every foreign monetary balance to the date's rate, and nothing else

- **Why**: unrevalued foreign money misstates the balance sheet; revaluing
  non-monetary items invents gains.
- **Test**: a foreign bank account holds 100000 foreign minor units carried at 80000
  base, and a foreign invoice is open. Revalue at 1.2 foreign per base: the account's
  balance becomes 83333 with −3333 on `unrealisedFx`; the invoice's base outstanding
  moves to the new rate and its currency outstanding is unchanged. A fixed asset
  bought in that currency is not touched. A book without foreign money posts nothing
  and needs no currency accounts.

## Documents and payments

### 14. Outstanding amounts are computed from posted lines, never stored

- **Why**: a stored "paid" flag drifts the moment a payment is reversed.
- **Test**: issue an invoice of 1200, pay 500, then reverse the payment. Expect
  outstanding 1200 in the document's currency from the `currencyBalance` metric, and
  no property on `sales_invoice` that changed during the payment or reversal.

### 15. Nothing settles more than is outstanding, or in the wrong direction

- **Why**: over-settlement hides money received twice or paid to the wrong document.
- **Test**: an invoice of 1200 with 1000 already paid: a payment settling 300
  against it is refused; 200 succeeds. Two concurrent payments of 200 each against
  the remaining 200: exactly one succeeds. A payment out settling a sales invoice is
  refused.

### 16. Settling a foreign document relieves its base carrying amount and posts the difference to realised gains

- **Why**: otherwise the control account keeps a base balance on a document owing
  nothing.
- **Test**: a bill of 10000 foreign minor units is recognised at 8000 base and paid in
  full when they cost 7692 base. Expect the bill's payables lines to total 0 in both
  currencies, the bank line −7692, and −308 (a credit: a gain) on `realisedFx`.

### 17. An issued invoice never changes; it is corrected by a credit note

- **Why**: the customer holds the issued document; the books must hold the same one.
- **Test**: issue an invoice, then rename its customer company and call every
  `sales_invoice` action that edits drafts. Expect refusals for the invoice, and its
  number, date, lines, totals and bill-to details unchanged.

### 18. Invoice numbers are consecutive per book and series, never reused

- **Why**: many jurisdictions require gapless numbering, and a reused number is two
  documents with one identity.
- **Test**: issue two invoices, void the first, issue a third: numbers are
  `INV-0001`, `INV-0002`, `INV-0003` and the voided one keeps `INV-0001`. Discarding a
  draft consumes nothing. Credit notes run in their own series.

### 19. Only a member issues an invoice, and only when nothing settles it can it be voided

- **Why**: an invoice is a legal document sent in the company's name; unattended
  programs must not create one, and voiding a paid invoice loses the payment's match.
- **Test**: call `sales_invoice.issue` as a workflow user or an API key: refused. As a
  member with `bookkeeper`: issued. Part-pay it and void: refused. Reverse the payment
  and void: voided, recognition reversed in the same transaction.

### 20. A supplier's document number is entered once per book

- **Why**: entering the same supplier invoice twice pays it twice.
- **Test**: enter a bill numbered `A-100` from a supplier; enter it again with a new
  key: refused, naming the existing bill. A voided or discarded bill does not block it.

## Reports, assets and evidence

### 21. The trial balance is in balance at every date, and the balance sheet balances

- **Why**: this is the check accountants run first; it proves the ledger is whole.
- **Test**: after the full demo seed, for each month end of the year,
  `book.trialBalance` returns `outOfBalance` 0, and assets equal liabilities plus
  equity plus retained and current earnings. Revenue and expense accounts open the
  next fiscal year at zero, and the year's result appears in retained earnings.

### 22. Drafts appear in no report and no metric

- **Why**: a draft is a proposal; counting it reports money that does not exist.
- **Test**: save a draft journal of 5000 to revenue. Expect `balance`, the trial
  balance, profit and loss and ageing unchanged until it is posted.

### 23. Depreciation never goes below residual and posts once per month

- **Why**: over-depreciation misstates assets; double posting halves the asset.
- **Test**: an asset costing 3600, residual 0, life 3 months, depreciated for four
  months: accumulated depreciation is exactly 3600 and the fourth month posts nothing.
  Repeat a month: the same journal is returned. An asset whose cost is not in the
  ledger is skipped and listed. Disposal removes cost and accumulated depreciation and
  posts the difference to `assetDisposal`.

### 24. Evidence status is computed by actions, and answers change no books

- **Why**: an evidence level a caller can type in, or an owner's chat answer that
  posts, removes the control it exists for.
- **Test**: `expense.record` with an `evidenceStatus` in its input: refused or
  ignored. Attach a receipt: `complete`. Detach it: `missing`. Record an answer on a
  question about that expense: no `journal`, `journal_line`, `expense` or `bill` write
  appears in history.

### 25. Finance records are readable only through finance roles

- **Why**: books hold salaries, margins and personal data; the platform's default
  member read covers every entity. The warehouse is outside this rule: whoever can
  query it reads every finance record, so only people who may read them all get
  warehouse access.
- **Test**: a member with no finance role calls `journal_find`, `query_metrics` on
  `journal_line.balance` and `book.trialBalance`: each is refused. A `financeViewer`
  reads them and cannot post. Only a role that names `restricted_document:read` (or
  Drive's role for the confidential class) reads a restricted document.

## Own companies

### 26. A book belongs to one own company, and an own company has at most one book

- **Why**: a book is the books of a legal entity. A book for a company that is not
  ours, two books for one entity, or a book whose entity changes splits or mixes the
  ledger of one legal person.
- **Test**: `book.open` for a company with `isOwn` false: refused, naming the
  company. An admin calls `company.setOwn` on it with a reason: `isOwn` is true and
  the history shows the member and the reason. Open its book: opened. Open a second
  book for the same company: refused, naming the first. `book.configure` with a
  `company`: refused or ignored, and the book's company is unchanged. `company.setOwn`
  clearing `isOwn` while the book exists: refused. Deleting the company: refused. A
  member holding every finance role but not `admin` calls `company.setOwn`: refused.

### 27. The seller is read from the book's company, and an issued invoice keeps what it printed

- **Why**: one identity in one place cannot disagree with itself, and the customer
  holds the invoice as it was issued.
- **Test**: assert from the manifest that `book` has no property for the seller's
  name, address, tax id or registration. Issue an invoice: its `sellerName` and
  `sellerAddress` equal the company's `legalName` and `registeredAddress`. An admin
  changes the company's registered address: the issued invoice's seller copy is
  unchanged, and the next issued invoice prints the new address. Clear the company's
  `legalName`, then issue: refused, naming the missing field.

## Invoice artifacts and delivery

### 28. Issuing and producing an invoice are distinct, recoverable steps

- **Why**: a saved ledger entry or editable document is not the invoice a customer receives.
- **Test**: a draft with no number shows a trusted confirmation; cancellation leaves
  its number and recognition empty. Confirm once, inject a print failure, then retry
  printing. Expect one invoice number and one recognition journal, and a downloadable
  invoice-owned PDF. Inspect its actual text and rendered pages: correct seller and
  bill-to snapshots, full lines, totals, currency, no clipped text or draft label.
  Repeating the request returns the same artifact identity under the freeze policy.

### 29. An invoice's amount, current balance and delivery each have their own evidence

- **Why**: a positive total does not mean unpaid; a ledger's base currency does not
  change an invoice's currency; printing does not prove delivery.
- **Test**: issue a USD invoice in a GBP book, settle it, then print. The invoice
  retains its USD total, shows a dated zero due and no payment request. A partially
  paid case shows the remaining amount. A draft is visibly marked and has no number.
  Fail attachment delivery: no "sent" claim or receipt is recorded. Retry using the
  original delivery identity, without another invoice or posting. A caller without
  finance access cannot retrieve the PDF via the UI, agent or storage grant.

## Tests for the optional bookkeeping extensions

- **A bank movement can claim an existing posting once.** Import two statement
  IDs with the same amount and date. Match each to a different eligible
  journal line. Repeat the import and match concurrently. Expect two movements,
  two links and the original journal count. Two workers claiming the same
  journal line for different movements can establish only one link. A tie
  between different payees stays open for review.
- **A prepayment releases exactly its carrying amount.** Spread 1,000 minor
  units across three months. The draft posts nothing. Replaying an approved
  month's release returns its journal. Edit the remaining months, try the old
  approval and close a period before its due run. Assert that the old approval
  is refused, the closed month has no posting and the earlier journal still
  has its original lines. After authorised completion, releases sum to 1,000.
- **A paid invoice can have a positive total.** Deliver an invented invoice
  for 800 minor units with a zero balance due, first through a billing
  connection and then by file upload. Approve it once. Expect one bill for 800 and one original
  linked as evidence. A different file with the same supplier number goes to
  review. Repeat the import after cutover and check the ledger totals again.

- **A page boundary cannot decide a match.** Put the second matching open
  balance on page two, or fail the page fetch. Neither permits allocation.
  With only one match, change its balance before approval and refuse the
  stale proposal. Keep the original receipt caption visible to the reviewer.
- **An advance is cleared once.** For the fixed asset option pay 800 minor
  units in advance, receive the asset, repeat the event and reverse. Expect
  no duplicate payable. Reject closed periods and roll back the entire
  journal on a failed line. Verify equal debits and credits after each step.
