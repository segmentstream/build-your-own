import { expect, test } from "vitest";

// Each page already matches account, party, direction, reference and currency.
// null represents a missing page. A result is a proposal awaiting approval.
function uniqueMatch(amount: number, pages: Iterable<{ id: string; remaining: number }[] | null>) {
  let candidate: string | undefined;
  for (const page of pages) {
    if (!page) return undefined;
    for (const row of page) {
      if (row.remaining !== amount) continue;
      if (candidate !== undefined) return undefined;
      candidate = row.id;
    }
  }
  return candidate;
}

test("all pages must be complete and contain exactly one open match", () => {
  const a = { id: "a", remaining: 800 };
  expect(uniqueMatch(800, [[a], [{ id: "b", remaining: 800 }]])).toBeUndefined();
  expect(uniqueMatch(800, [[a], null])).toBeUndefined();
  expect(uniqueMatch(800, [[{ id: "settled", remaining: 0 }], [a]])).toBe("a");
});
