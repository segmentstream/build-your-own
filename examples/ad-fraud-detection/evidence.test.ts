import { expect, test } from "vitest";

// A declared host is a grouping key. A current vendor range check supplies the badge.
function badge(rangeCheck: boolean | null, fresh: boolean) {
  if (!fresh || rangeCheck === null) return "unchecked";
  return rangeCheck ? "verified" : "mismatch";
}

test("a missing or stale check cannot establish identity or a mismatch", () => {
  expect(badge(null, true)).toBe("unchecked");
  expect(badge(false, false)).toBe("unchecked");
  expect(badge(true, false)).toBe("unchecked");
  expect(badge(false, true)).toBe("mismatch");
  expect(badge(true, true)).toBe("verified");
});
