// For a newly generated, unsigned fixture only. Reject anything outside that contract.
// Production code needs a PDF implementation that handles its supported input formats.
import { createHash } from "node:crypto";
import { PDFDocument, PDFHexString, PDFName, PDFString } from "pdf-lib";

const capacity = 16 * 1024; // DER bytes
const marker = "[ 0 1111111111 2222222222 3333333333 ]";
const placeholder = "0".repeat(capacity * 2);
const hash = (data: Uint8Array) => createHash("sha256").update(data).digest("hex");

function unique(bytes: Buffer, value: string) {
  const first = bytes.indexOf(value);
  if (first < 0 || first !== bytes.lastIndexOf(value)) throw new Error("Missing or ambiguous placeholder");
  return first;
}

export async function timestampFixture(frozen: Uint8Array, expectedDigest: string) {
  if (hash(frozen) !== expectedDigest) throw new Error("Frozen document changed");
  const pdf = await PDFDocument.load(frozen, { updateMetadata: false });
  if (pdf.catalog.has(PDFName.of("AcroForm"))) throw new Error("Expected a fresh fixture");
  const page = pdf.getPage(0);
  const { context } = pdf;
  const signature = context.register(context.obj({
    Type: "DocTimeStamp", Filter: "Adobe.PPKLite", SubFilter: "ETSI.RFC3161",
    ByteRange: [0, 1111111111, 2222222222, 3333333333],
    Contents: PDFHexString.of(placeholder),
  }));
  const widget = context.register(context.obj({
    Type: "Annot", Subtype: "Widget", FT: "Sig", T: PDFString.of("SampleTimestamp"),
    F: 132, Rect: [0, 0, 0, 0], P: page.ref, V: signature,
  }));
  page.node.addAnnot(widget);
  pdf.catalog.set(PDFName.of("AcroForm"), context.obj({ SigFlags: 3, Fields: [widget] }));
  const bytes = Buffer.from(await pdf.save({ useObjectStreams: false }));
  const offset = unique(bytes, marker);
  const start = unique(bytes, "<" + placeholder + ">");
  const end = start + placeholder.length + 2;
  const range = `[ 0 ${start} ${end} ${bytes.length - end} ]`;
  if (range.length > marker.length || offset >= start) throw new Error("Unsafe byte range");
  bytes.write(range.padEnd(marker.length), offset, "ascii");
  const covered = Buffer.concat([bytes.subarray(0, start), bytes.subarray(end)]);

  return {
    covered,
    // Call only after verifying the RFC 3161 response against the original request and trust policy.
    embedVerifiedToken(token: Buffer) {
      if (token.length === 0 || token.length > capacity) throw new Error("Invalid token length");
      const sealed = Buffer.from(bytes);
      sealed.write(token.toString("hex"), start + 1, "ascii");
      return { sealed, sha256: hash(sealed) };
    },
  };
}
