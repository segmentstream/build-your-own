# Supplier bill intake

File incoming supplier invoices, check duplicates across channels and prepare a reviewed bill.

**Alternative to** Dext, Hubdoc, GetMyInvoices for this workflow. Preview.

## What you get

- Keep the original file edition and propose vendor and totals with field evidence.
- Check the legal entity, supplier reference, arithmetic and any existing bill before creating a draft.
- On a new file compare the byte digest and business key separately.
- Trim outer spaces and preserve punctuation and case.
- Check the result with a worked example (new bill).

## Run the code

[Decision](code/classify.ts) · [Tests](code/classify.test.ts) · [Setup](../../examples/README.md)

`npm test -- blueprints/bill-intake/code`

## Build it

```text
Read https://github.com/segmentstream/build-your-own/blob/main/AGENTS.md and follow it.
Use the bill-intake blueprint. Begin with invented records.
Walk through this acceptance test before enabling any external action.
Upload a scan and a PDF of the same bill. Route the second to review even when file digests differ.
```

## How it fits

Start with [bookkeeping](../bookkeeping/), [drive](../drive/). See the [design](BLUEPRINT.md) and [rules](INVARIANTS.md).
Related workflows in [spend-approvals](../spend-approvals/).

## Limits

Keep payment execution separate. Have an accountant review tax, credits and posting treatment.
The example covers one decision. It leaves storage, permissions and external calls to the project.

## Authors

[segmentstream](https://github.com/segmentstream)
