import { expect, test } from "vitest";
import { uniqueMatch } from "./match";

test("all pages must be complete and contain exactly one open match", () => {
  const a = { id: "a", remaining: 800 };
  expect(uniqueMatch(800, [[a], [{ id: "b", remaining: 800 }]])).toBeUndefined();
  expect(uniqueMatch(800, [[a], null])).toBeUndefined();
  expect(uniqueMatch(800, [[{ id: "settled", remaining: 0 }], [a]])).toBe("a");
});
