import { expect, test } from "vitest";

// The approval snapshot and current record must come from trusted workspace reads.
// outputHash is recomputed after reopening the saved file.
type Output = { project: string; revision: number; outputHash: string; destination: string };
function delivery(approved: Output, current: Output | null, allowed: boolean, cancelled: boolean) {
  if (cancelled || !allowed) return "stop";
  if (!current || !current.outputHash) return "recover original job";
  if (approved.project !== current.project || approved.revision !== current.revision ||
      approved.outputHash !== current.outputHash || approved.destination !== current.destination) {
    return "new approval";
  }
  return "ready";
}

test("a design job delivers the reviewed revision to the intended topic", () => {
  const approved = { project: "room", revision: 1, outputHash: "preview", destination: "review" };
  expect(delivery(approved, approved, true, false)).toBe("ready");
  expect(delivery(approved, null, true, false)).toBe("recover original job");
  expect(delivery(approved, null, true, true)).toBe("stop");
  expect(delivery(approved, approved, false, false)).toBe("stop");
  for (const change of [{ project: "office" }, { revision: 2 }, { outputHash: "other" }, { destination: "public" }]) {
    expect(delivery(approved, { ...approved, ...change }, true, false)).toBe("new approval");
  }
});
