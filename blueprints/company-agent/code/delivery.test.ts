import { expect, test } from "vitest";
import { delivery } from "./delivery";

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
