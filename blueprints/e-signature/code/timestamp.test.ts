// OpenSSL is an offline test fixture. A workspace uses its connection and a vetted verifier.
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PDFDocument } from "pdf-lib";
import { expect, test } from "vitest";
import { timestampFixture } from "./timestamp";

test("13. verify the request, embed the token, then verify the stored PDF ranges independently", async () => {
  const pdf = await PDFDocument.create();
  pdf.addPage().drawText("Sample agreement");
  pdf.addPage().drawText("Sample completion record");
  const frozen = await pdf.save();
  const digest = createHash("sha256").update(frozen).digest("hex");
  await expect(timestampFixture(frozen, "0".repeat(64))).rejects.toThrow("changed");
  const fixture = await timestampFixture(frozen, digest);
  expect(() => fixture.embedVerifiedToken(Buffer.alloc(16385))).toThrow("length");

  const cwd = mkdtempSync(join(tmpdir(), "test-tsa-"));
  const write = (file: string, data: string | Buffer) => writeFileSync(join(cwd, file), data);
  const openssl = (...args: string[]) => execFileSync("openssl", args, { cwd, stdio: "pipe" });
  try {
    openssl("req", "-new", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1",
      "-subj", "/CN=Local example only", "-keyout", "test.key", "-out", "test.pem",
      "-addext", "basicConstraints=critical,CA:FALSE", "-addext", "keyUsage=critical,digitalSignature",
      "-addext", "extendedKeyUsage=critical,timeStamping");
    write("serial", "01\n");
    write("tsa.cnf", `[tsa]
default_tsa = local
[local]
serial = serial
signer_cert = test.pem
signer_key = test.key
signer_digest = sha256
default_policy = 1.2.3.4.1
digests = sha256
ess_cert_id_chain = no
ess_cert_id_alg = sha256
`);
    write("covered", fixture.covered);
    const query = (file: string) => openssl("ts", "-query", "-data", "covered", "-sha256", "-cert", "-out", file);
    query("request");
    openssl("ts", "-reply", "-config", "tsa.cnf", "-queryfile", "request", "-out", "reply");
    const verifyReply = (file: string) =>
      openssl("ts", "-verify", "-queryfile", file, "-in", "reply", "-CAfile", "test.pem");
    verifyReply("request");
    query("another-request");
    expect(() => verifyReply("another-request")).toThrow(); // same digest, different nonce

    const token = openssl("ts", "-reply", "-in", "reply", "-token_out");
    const { sealed, sha256 } = fixture.embedVerifiedToken(token);
    expect(createHash("sha256").update(sealed).digest("hex")).toBe(sha256);
    const opened = await PDFDocument.load(sealed);
    expect(opened.getPageCount()).toBe(2);
    const match = /\/ByteRange\s*\[ 0 (\d+) (\d+) (\d+) \]/.exec(sealed.toString("latin1"))!;
    const [start, end, size] = match.slice(1).map(Number);
    expect(end + size).toBe(sealed.length);
    const contents = sealed.toString("ascii", start, end);
    expect(contents).toMatch(/^<[a-f0-9]+>$/);
    expect(contents.slice(1 + 2 * token.length, -1)).toMatch(/^0+$/);
    write("token", Buffer.from(contents.slice(1, 1 + 2 * token.length), "hex"));
    const restored = Buffer.concat([sealed.subarray(0, start), sealed.subarray(end)]);
    const verifyFile = () => openssl("ts", "-verify", "-token_in", "-in", "token",
      "-data", "restored", "-CAfile", "test.pem");
    write("restored", restored);
    verifyFile();
    restored[10] ^= 1;
    write("restored", restored);
    expect(() => verifyFile()).toThrow();
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}, 30_000);
