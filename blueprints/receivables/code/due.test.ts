import { expect, test } from "vitest";
import { due } from "./due";

test("past due", () => {
  expect(due(5, 3, 100n, false, null)).toEqual(true);
});

test("promise day", () => {
  expect(due(5, 3, 100n, false, 5)).toEqual(false);
});

test("paid", () => {
  expect(due(5, 3, 0n, false, null)).toEqual(false);
});
