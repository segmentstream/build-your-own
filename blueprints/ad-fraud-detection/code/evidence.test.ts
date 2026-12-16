import { expect, test } from "vitest";
import { badge } from "./evidence";

test("a missing or stale check cannot establish identity or a mismatch", () => {
  expect(badge(null, true)).toBe("unchecked");
  expect(badge(false, false)).toBe("unchecked");
  expect(badge(true, false)).toBe("unchecked");
  expect(badge(false, true)).toBe("mismatch");
  expect(badge(true, true)).toBe("verified");
});
