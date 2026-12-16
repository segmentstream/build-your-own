import { expect, test } from "vitest";
import { clearance } from "./clearance";

test("current clearance", () => {
  expect(clearance("a", "a", 0, true)).toEqual(true);
});

test("new party", () => {
  expect(clearance("a", "b", 0, true)).toEqual(false);
});
