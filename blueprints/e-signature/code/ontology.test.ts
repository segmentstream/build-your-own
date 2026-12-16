import { createHash } from "node:crypto";
import { PDFDocument } from "pdf-lib";
import { afterAll, beforeAll, expect, test, vi } from "vitest";
import { openOntology, type TestOntology } from "../../../kernel/ontology/test/ontology-harness";
import { signingExample } from "./ontology";

let db: TestOntology;
let pdf: Uint8Array;

beforeAll(async () => {
  const document = await PDFDocument.create();
  document.addPage().drawText("Paper sample, revision 1");
  pdf = await document.save();
  db = await openOntology(signingExample(pdf));
}, 120_000);
afterAll(async () => db?.close());

async function fixture() {
  const sender = await db.member("sender@example.com", ["sender"]);
  const signer = await db.member("ada@example.com", ["recipient"]);
  const deadline = Math.floor(Date.now() / 1000) + 600;
  const offered = await db.ok<{ envelope: string; digest: string }>(sender, "envelope", "offer", {
    recipient: signer.id, deadline,
  });
  const input = { ...offered, consent: true, consentVersion: 1, typedName: "Ada Example" };
  return { sender, signer, input, deadline };
}

test("1 and 9. consent binds the version and the exact PDF bytes", async () => {
  const { signer, input } = await fixture();
  expect(input.digest).toBe(createHash("sha256").update(pdf).digest("hex"));
  const changed = await PDFDocument.load(pdf);
  changed.getPage(0).drawText("A new clause");
  const digest = createHash("sha256").update(await changed.save()).digest("hex");
  for (const delta of [{ digest }, { consent: false }, { consentVersion: 0 }, { typedName: " " }]) {
    expect((await db.run(signer, "envelope", "accept", { ...input, ...delta })).ok).toBe(false);
  }
  expect((await db.record("envelope", input.envelope)).accepted).toBe(false);
  expect(await db.find("receipt", { key: JSON.stringify([input.envelope, signer.id]) })).toHaveLength(0);
});

test("3. identical retry returns the same receipt, altered intent fails", async () => {
  const { signer, input } = await fixture();
  const result = await db.ok(signer, "envelope", "accept", input);
  expect(result.receipt).toBeTruthy();
  expect(await db.ok(signer, "envelope", "accept", input)).toEqual(result);
  expect((await db.run(signer, "envelope", "accept", { ...input, typedName: "Grace Example" })).ok).toBe(false);
  expect(await db.find("receipt", { key: JSON.stringify([input.envelope, signer.id]) })).toHaveLength(1);
  expect((await db.record("envelope", input.envelope)).accepted).toBe(true);
});

test("5. sender, other recipient and service cannot act for Ada", async () => {
  const { sender, input } = await fixture();
  const other = await db.member("grace@example.com", ["recipient"]);
  const { principal } = await db.apiKey("tester", ["recipient"]);
  for (const actor of [sender, other, principal]) {
    expect((await db.run(actor, "envelope", "accept", input)).ok).toBe(false);
  }
  expect((await db.record("envelope", input.envelope)).accepted).toBe(false);
});

test("17. the deadline closes acceptance even without a timer", async () => {
  const { signer, input, deadline } = await fixture();
  const now = vi.spyOn(Date, "now").mockReturnValue(deadline * 1000);
  try {
    expect(await db.run(signer, "envelope", "accept", input)).toMatchObject({ ok: false, message: "Expired." });
  } finally {
    now.mockRestore();
  }
});
