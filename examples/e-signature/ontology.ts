// Local example. One pre-rendered PDF, one invited recipient, no network or legal effect.
// The test supplies bytes in place of a permission-checked immutable Drive snapshot.
import { createHash } from "node:crypto";
import { ActionRejected, User, action, defineOntology, entity, me, p, rel, role } from "@segmentstream/ontology";
import { Effect, Schema } from "effect";

const receipt = entity("receipt", {
  id: "ent_receipt",
  label: "Receipt",
  plural: "Receipts",
  title: "key",
  description: "One immutable demonstration of consent per envelope and recipient.",
  writes: "actions",
  properties: {
    key: p.text({ managed: true, unique: true, description: "Envelope and recipient ids." }),
    digest: p.text({ managed: true, description: "SHA-256 of the displayed PDF." }),
    typedName: p.text({ managed: true, description: "Name entered when accepting." }),
    consentVersion: p.integer({ managed: true, description: "Version of the agreed wording." }),
  },
});

const reject = (message: string) => new ActionRejected({ message });
const consentVersion = 1;

export function signingExample(frozenPdf: Uint8Array) {
  const digest = createHash("sha256").update(frozenPdf).digest("hex");
  const Envelope = entity("envelope", {
    id: "ent_envelope",
    label: "Envelope",
    plural: "Envelopes",
    title: "digest",
    description: "A single frozen PDF offered to one member.",
    writes: "actions",
    properties: {
      digest: p.text({ managed: true, description: "SHA-256 calculated on the server." }),
      deadline: p.integer({ managed: true, description: "Exclusive deadline in Unix seconds." }),
      accepted: p.boolean({ managed: true, default: false, description: "The member has accepted." }),
    },
    relationships: {
      recipient: rel.one(User, {
        inverse: "offers", onDelete: "restrict", phrase: ["is for", "received"],
        description: "The only member who can accept this envelope.",
      }),
    },
  }).actions((self) => ({
    offer: action({
      description: "Offer the test PDF to one member without sending a message.",
      input: Schema.Struct({ recipient: p.ref(User, { description: "Invited member." }), deadline: self.properties.deadline }),
      writes: [self],
      handler: ({ input }) => Effect.gen(function* () {
        if (input.deadline <= Date.now() / 1000) return yield* reject("Choose a future deadline.");
        const row = yield* self.create({ recipient: input.recipient, deadline: input.deadline, digest });
        return { envelope: row.id, digest: row.digest };
      }),
    }),
    accept: action({
      description: "Record demonstration consent to the displayed PDF. Local tests only.",
      input: Schema.Struct({
        envelope: self.ref, digest: Schema.String, typedName: Schema.String,
        consent: Schema.Boolean, consentVersion: Schema.Int,
      }),
      hints: { irreversible: true, destructive: false, idempotent: true },
      writes: [self, receipt],
      handler: ({ input, principal }) => Effect.gen(function* () {
        const row = yield* self.get(input.envelope, { forUpdate: true });
        if (principal.kind !== "member" || row.recipientId !== principal.id) return yield* reject("Wrong recipient.");
        if (!input.consent || input.consentVersion !== consentVersion) return yield* reject("Review consent.");
        if (input.digest !== row.digest) return yield* reject("Reload the PDF.");
        const typedName = input.typedName.trim();
        if (typedName.length < 2 || typedName.length > 200) return yield* reject("Check the name.");
        const key = JSON.stringify([row.id, principal.id]);
        if (row.accepted) {
          const [prior] = yield* receipt.find({ where: { key }, limit: 1 });
          if (!prior || prior.typedName !== typedName || prior.digest !== input.digest ||
              prior.consentVersion !== input.consentVersion) return yield* reject("Different acceptance.");
          return { receipt: prior.id };
        }
        if (Date.now() / 1000 >= row.deadline) return yield* reject("Expired.");
        const saved = yield* receipt.create({ key, typedName, digest: row.digest, consentVersion });
        yield* self.update(row, { accepted: true });
        return { receipt: saved.id };
      }),
    }),
  }));

  return defineOntology({
    entities: [Envelope, receipt],
    roles: [
      role("sender", { description: "Makes the test offer.", permissions: ["envelope:offer"] }),
      role("recipient", {
        description: "Access to this person's envelopes only.",
        permissions: [
          { permission: "envelope:read", where: { recipient: me } },
          { permission: "envelope:accept", where: { recipient: me } },
        ],
      }),
    ],
  });
}
