import { expect, test } from "vitest";
import { nextStep } from "./review";

const reviewed = {
  deal: "invitations", revision: 1, channel: "quotes_mail", thread: "order",
  recipientSet: "ada@example.com", bodyDigest: "first", attachmentDigest: "quote",
};
const request = {
  reviewed, current: reviewed, verified: true, mayApprove: true, delivery: "none",
  newerMessage: false, staffTookOver: false,
} as const;

test("a WhatsApp correction to the same deal invalidates a reviewed email", () => {
  expect(nextStep(request)).toBe("reserve delivery");
  for (const edit of [{ revision: 2 }, { recipientSet: "other@example.com" }, { channel: "order_phone" },
    { thread: "new" }, { attachmentDigest: "changed" }, { bodyDigest: "new" }]) {
    expect(nextStep({ ...request, current: { ...reviewed, ...edit } })).toBe("review again");
  }
});

test("missing authority, handover and unknown delivery all stop sending", () => {
  expect(nextStep({ ...request, mayApprove: false })).toBe("deny");
  expect(nextStep({ ...request, verified: false })).toBe("deny");
  expect(nextStep({ ...request, staffTookOver: true })).toBe("supersede");
  expect(nextStep({ ...request, newerMessage: true })).toBe("supersede");
  expect(nextStep({ ...request, delivery: "unknown" })).toBe("reconcile");
  expect(nextStep({ ...request, delivery: "reserved" })).toBe("reconcile");
  expect(nextStep({ ...request, delivery: "sent" })).toBe("already sent");
});
