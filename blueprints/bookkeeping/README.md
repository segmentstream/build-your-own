# Bookkeeping: build your own QuickBooks and Xero alternative

Your company's own books: one general ledger behind sales invoices, supplier bills,
expenses with their receipts, payments, fixed assets and foreign currencies, with the
reports an accountant reads. It is built to replace the bookkeeping core of Xero, QuickBooks and
similar small-business accounting tools.

**Alternative to** QuickBooks, Xero, Sage, FreshBooks, Zoho Books and Wave Accounting: built by your own coding agent on [SegmentStream](https://segmentstream.com), shaped to how your company works.

## What you get

- Every money event, from an invoice to depreciation, is one balanced journal in one
  ledger, so the trial balance, profit and loss and balance sheet are built from the same entries and agree.
- Posted entries never change. Mistakes are corrected by reversal, and every change
  keeps its author and reason.
- Closed periods stay closed: a lock date stops anything from posting into a month
  your accountant has signed off.
- Invoice numbers are issued in sequence, designed to leave no gaps, and each one shows what is still owed. Aged
  receivables and payables come from the same ledger.
- Expenses carry their receipts, and each shows whether its evidence is complete,
  partial or missing, so the gaps are known long before year end.
- Fixed assets depreciate every month, and foreign-currency balances are revalued at
  each month end, without anyone running a script.
- Your team and the workspace agent work from the same records: "what is overdue?",
  "file this receipt", "post depreciation for March".

## What the platform runs for you

- A transactional company database: a journal posts completely or not at all,
  and every change is kept in history with who made it.
- Roles checked on the server for every posting, approval and lock date.
- File storage for receipts and invoices, uploaded straight from the browser.
- Connections for exchange rates or an import from Xero, with credentials kept
  by SegmentStream.
- Replication into the warehouse, so management reports and metrics read the
  same ledger.

## Run the code

- Propose one matching open balance across several pages. [Source](code/match.ts) · [Test](code/match.test.ts)

[Local setup](../../examples/README.md) · `npm test -- blueprints/bookkeeping/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Build our Bookkeeping from the bookkeeping blueprint.
```

## How it fits

- **CRM**: customers and suppliers are the shared Company records, so a company's
  page can show its invoices, bills and what it owes. Your own companies are Company
  records too, so your legal name and address are kept in one place.
- **Drive**: receipts, supplier invoices and contracts are Drive documents linked to
  the records they evidence. Without Drive, this blueprint builds a minimal document
  store that Drive later extends.
- **Company agent**: the daily bookkeeping assistant. It files receipts sent in chat,
  answers questions about the books, chases missing evidence and asks the owner the
  questions only the owner can answer.

## What it is not

- It is bookkeeping software, not tax or accounting advice. A qualified accountant
  should review the chart of accounts, tax rates, depreciation policies and opening
  balances before you rely on the books.
- The first version has no bank feeds or bank reconciliation, no tax returns and no
  payroll. They are described as extensions and are future blueprints.
- It keeps the books of each of your own legal entities separately, one book per own
  company. It does not consolidate groups, track inventory or replace an audit.

## Authors

- [SegmentStream](https://github.com/segmentstream)
