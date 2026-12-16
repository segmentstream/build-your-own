# E-signature: invariants

Each rule holds in every version. Each becomes a test in the project, run on the
harness in [testing](../../docs/testing.md), with invented people and PDFs
generated in the test (Northwind, Ada Example,
Grace Sample, `example.com`), and the timestamp authority replaced with
`Connections.test`.

## 1. What is signed is what was frozen

**Rule:** an envelope document's `sha256` is computed from the bytes of its
`frozenPdf`, and `sign` and `approve` refuse when any hash the recipient sends
differs from it.

**Why:** the hash is the proof of what the person saw. Without the check, a
page could show one text and the evidence record another.

**Test:** add a generated PDF; assert `sha256` equals the SHA-256 of the stored
bytes. Sign with one hash changed to 64 zeros: rejected with "differs from the
version sent", no signature row. Sign with the page's hashes: accepted.

## 2. A finished envelope never changes

**Rule:** once an envelope is `completed`, `declined`, `voided` or `expired`,
every action that changes it, its documents, recipients, fields or approvals
refuses; signatures and events are never updated or deleted by any action.

**Why:** a signed record that can still move is not evidence.

**Test:** complete an envelope, then call `updateDraft`, `setRecipients`,
`placeFields`, `submit`, `void`, `resend`, `sign`, `decline`, `remind` and
`expire` on it: each is rejected and nothing changes (a signer repeating their
own earlier signature gets it back, unchanged). Assert from the manifest
that `envelope`, `envelope_document`, `envelope_recipient`,
`envelope_signature`, `envelope_event` and `envelope_approval` have no generated
`update` or `delete`, and that no role grants a write on `envelope_signature`
or `envelope_event`.

## 3. One act per recipient, and a retry is harmless

**Rule:** a recipient has at most one `envelope_signature`; repeating `sign`
with the same complete intent returns the first signature, and anything else after
signing is refused.

**Why:** a double click or a retried request must not create a second
signature or a second hand-over.

**Test:** sign twice with the same input: both answers carry the same
signature id; one row; one `signed` event; the next signer was notified once.
Sign again with different values: rejected "already signed". Two concurrent
signs by the same recipient leave one row.

## 4. Signing order holds

**Rule:** a signer or approver acts only when nobody with a lower order is
still to act; equal orders act in any order, and the next order is notified
only when the whole current order has acted.

**Why:** "the customer signs before we countersign" is often the point of the
order.

**Test:** recipients Grace (1), Ada (1), Northwind signatory (2). The
signatory signs first: rejected "not your turn". Grace signs: the signatory is
still `waiting` and was sent no link. Ada signs: the signatory becomes
`notified` and one sign-in link is recorded for them.

## 5. Only the recipient acts for themselves

**Rule:** `sign`, `approve`, `decline` and `recordView` succeed only for the
member linked to the caller's own recipient row of that envelope.

**Why:** a signature by anyone else, a sender, an admin or an agent acting for
someone, is forgery.

**Test:** the sender, an `esignAdmin` and another recipient each call `sign`
for Grace's envelope: all rejected, no rows written. Assert from the manifest
that no role but `recipient` grants `envelope:sign`, `approve` or `decline`, and
that `recipient` grants them only with the scope `id in
me.visibleEnvelopes.envelope`.

## 6. Outside recipients see only what was sent to them

**Rule:** a member who holds no role but `recipient` reads only the envelopes sent
to them and released for viewing, and sees co-recipients' names and statuses but
never their emails, IP addresses or browsers.

**Why:** outside signers are app members. Anything `recipient` grants, they get.

**Test:** before notification and after withdrawal, test direct file URLs,
MCP reads and the signing page. No document bytes should be returned.
While notified, as Grace with only `recipient`: `company` and `contact` finds and the
drive's `document` find answer 403 or no rows; `envelope` find returns only her
envelope; `signingPage` of another envelope is rejected; her page's JSON
contains no other recipient's email, no `ip` and no `userAgent`. Inspect
the certificate text and metadata of the downloaded PDF for those values
too. The generated summary must not expose private evidence.

## 7. Every signer has somewhere to sign

**Rule:** `submit` refuses unless every field's party has exactly one signer,
every signer has a party with at least one `signature` field, and approvers and
viewers have no party.

**Why:** a signer without a signature field produces a sealed PDF with no
signature on it.

**Test:** a PDF with fields for `customer` and `company` and only a
`customer` signer: rejected naming `company`. Two signers, one without a
signature field: rejected naming that signer. Fix both: submitted.

**Placement test for scans:** use a synthetic two-page PDF with two signing
parties, one image-only page and a rotated page with a printed name. Place and
preview the fields. Check page, party and rectangle against the rendered lines
at two zoom levels, then compare their positions in the sealed PDF. Replacing
the file or changing a rectangle must require review of the revised layout.

## 8. Only authorised people sign for one of our own companies

**Rule:** a recipient with capacity `ownCompany` names in `signsFor` a company
whose `isOwn` is true, and must be an active member with an active
`CompanySignatory` record for that company, at `setRecipients`, at `submit` and
at `sign`. No role name grants it.

**Why:** a company is bound only by people allowed to bind it, and being allowed
to sign for one entity is not being allowed to sign for another.

**Test:** with Northwind and Northwind Labs both own and Ada a signatory of
Northwind only: Ada as `ownCompany` for Northwind Labs is rejected, naming the
company. Ada for a company that is not own: rejected. Ada for Northwind:
accepted; submit; an `esignAdmin` revokes her record; Ada signs: rejected.
Assert from the manifest that no role is named for signing for the company and
that `sign` succeeds for no principal without a signatory record.

## 9. Every signature carries complete evidence

**Rule:** every `envelope_signature` stores the typed name, the email the
sign-in proved, the consent text word for word and its version, the hash of
every document, the IP address and user agent, and the server's time; `sign`
refuses without consent to the current version.

**Why:** investigators need the complete internal evidence even when
the shared certificate contains only a summary.

**Test:** sign with `consentVersion` one below the current: rejected "consent
wording changed". Sign correctly: the row has a hash for each of the two
documents, `consentText` equals the configured text, `ip` and `userAgent` equal
the values captured by the trusted request handler, and `signedAt`
is within a second of the server clock, whatever time the client claims.

## 10. Every change leaves an event, in the same transaction

**Rule:** every action that changes an envelope or a recipient writes the
matching `envelope_event` in its own transaction, and every opened signing page
writes a `viewed` event.

**Why:** the audit trail must match what happened, no more and no less.

**Test:** run the full lifecycle and assert the event kinds in order:
`submitted`, `sent`, `notified` (one per email), `viewed`, `signed`,
`notified`, `signed`, `documentSealed` (one per document), `completed`. Make a
`sign` fail after its event would be written: no event row remains.

## 11. Internal approval binds to the approved content

**Rule:** an envelope an active rule applies to reaches `sent` only after every
required approver role granted an approval whose fingerprint equals the
envelope's, and returning it supersedes every pending approval.

**Why:** an approval of one text must not send another.

**Test:** a rule "50,000.00 EUR and above needs `contractApprover`"; an
envelope worth 60,000.00 EUR is submitted: status `awaitingApproval`, no recipient notified.
A `sender` without the role calls `grant`: rejected. The approver returns it:
status `draft`, approvals `returned` and `superseded`. Change a field, submit,
grant: status `sent`, the fingerprint on the approval equals the envelope's.

## 12. Approval rules fail closed

**Rule:** a rule with a minimum amount applies when the envelope has no value or
a value in another currency.

**Why:** an envelope must not skip approval by leaving out its value or
switching currency.

**Test:** the rule "at least 50,000.00 EUR" (`5000000`, `eur`): an envelope
with no value, and one worth 1,000.00 USD, both go to `awaitingApproval`; one
worth 10,000.00 EUR is sent. Amounts are compared as integers in minor units:
`5000010` applies, `4999999` does not.

## 13. The seal is checked before it is kept

**Rule:** `seal` stores a PDF only when the timestamp authority's answer is
granted, its token's message imprint equals the SHA-256 of the PDF's signed
byte ranges and its nonce equals the one sent; `sealedSha256` equals the hash
of the stored bytes.

**Why:** an unchecked token makes the PDF look sealed while proving nothing.

**Test:** the test connection answers a token for another digest: `seal` is
rejected, `sealedPdf` stays empty, the envelope stays `sealing`. It answers a
token made in the test for the right digest and nonce with a throwaway key:
stored; recompute the byte-range digest and the file hash from the stored bytes
and compare.

## 14. Sealing adds and never alters

**Rule:** the sealed PDF holds every frozen page in order with the values drawn
on top, followed by the certificate pages, and no frozen content is removed.

**Why:** the sealed document must be the document that was signed.

**Test:** seal a generated three-page PDF: the sealed file has three pages plus
the certificate; the text extracted from each of the first three pages
contains the frozen page's text and the signer's typed name where a field was.

## 15. Completion is idempotent and whole

**Rule:** running `seal` and `complete` again changes nothing, and an envelope
is `completed` only when every document has its sealed PDF and its new drive
version.

**Why:** the sweep repeats work by design.

**Test:** seal one of two documents, then call `complete`: rejected. Seal both,
complete, then run the whole workflow again: still one drive version per
document, one `completed` event, one completion email per person.

## 16. Nobody is emailed out of turn

**Rule:** a recipient gets a link only when their turn comes (viewers when the
envelope is sent), notices of a decline, void or expiry go only to people
already notified and the sender, and nothing is emailed for a draft or for an
envelope awaiting approval except to approvers.

**Why:** an early email shows a document to someone before the people ahead of
them agreed to it.

**Test:** record `User.sendSignInLink` calls in the test runtime and assert the
recipients after each step of a three-order envelope, after a decline in the
second order (sender and order-1 and order-2 people only), and after a
submit that needs approval (approver role holders only).

## 17. A due date closes signing at once

**Rule:** `sign` and `approve` refuse after `dueAt`, even before `expire` has
run.

**Why:** the sweep runs once a day; the deadline must not.

**Test:** set `dueAt` one minute in the past on a `sent` envelope: `sign` is
rejected; `expire` then sets `expired` and restores the documents' drive
locks.

## 18. A document out for signature stays as it was sent

**Rule:** while a document's drive lock is `signing`, drive refuses to edit
it, add a version or trash it; `submit` refuses an item whose source version is
no longer the latest; ending the envelope without completion restores the lock
it had.

**Why:** people would otherwise sign one version while the team works on
another, and the sealed version would land on a document that moved on.

**Test:** mark a document `final`, add it, submit, then call drive's edit,
new-version and trash actions: rejected, and `reopen` is refused. Void: the lock
is `final` again. In a draft, add a document, upload a new version in the
drive, then submit: rejected, naming the document.

## 19. Sending never revives a deactivated person

**Rule:** `submit` refuses a recipient whose member account is deactivated, and
never reactivates or changes the roles of an existing account.

**Why:** reactivating restores every role the person had before.

**Test:** deactivate a member, add their email as a recipient, submit:
rejected, the member stays inactive with the same roles. A new outside email is
invited with only `recipient`. An existing account without `recipient` needs
an explicit grant before sending. A deactivation between submit and final
approval also blocks sending.

## 20. Signatory records change only through admin actions, and keep their history

**Rule:** a `CompanySignatory` record is created, reactivated and revoked only
by `company_signatory.grant` and `revoke`, held only by `esignAdmin`, each with a
reason; there is at most one record per company and member, its company is own,
and its member holds a team role.

**Why:** who may bind the company is a decision someone must answer for later.

**Test:** assert from the manifest that `company_signatory` has no generated
`create`, `update` or `delete` and that only `esignAdmin` holds `grant` and
`revoke`. A `sender` calls `grant`: rejected. `grant` without a reason, for a
company that is not own, or for a member holding only `recipient`: rejected. Grant
Ada for Northwind twice: one record, the second refused. Revoke, then grant
again: still one record, `active`, and its history shows both reasons and who
gave them. `company.setOwn` clearing Northwind's `isOwn` while Ada's record is
active: refused.

## 21. An envelope keeps the legal name it was submitted with

**Rule:** `submit` sets the envelope's `ownCompany` from its first `ownCompany`
signer and copies that company's legal name into
`ownCompanyLegalName`, and the legal name of each `ownCompany` recipient's
`signsFor` into
`signsForLegalName`; they are part of the fingerprint, and no later change to the
company or to a signatory record changes them, the signature's capacity or the
certificate.

**Why:** a sent envelope is a finished fact. What the other side was shown and
signed against must not move when the company record is edited.

**Test:** submit an envelope for Northwind with Ada signing for it: both
snapshots equal the company's `legalName`. An admin renames the company's legal
name; Ada signs; seal and complete: the envelope, recipient, signature
`capacity` and certificate text all carry the old name. Submit with an own
company that has no `legalName`: rejected, naming the company. Return a
submitted envelope for changes: the snapshots are cleared, and the next submit
copies the current name.


## 22. An agent cannot consent on a person's behalf

**Rule.** Signing and approving require the server-verified ceremony for this
recipient and exact intent. A fresh action must use a fresh proof.

**Why.** A shared member identity alone cannot prove an interactive decision.

**Test.** Replay from an API key and from a member's MCP session without the
proof. Change a field, add a duplicate digest, substitute a recipient, revoke
company signing rights or expire the proof before submit. Expect no signature
and no hand-over. Repeat a successful identical request and check one receipt.
