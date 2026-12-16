import { expect, test } from "vitest";
import { allocate } from "./allocate";

test("preserve remainder", () => {
  expect(allocate(100n, 3)).toEqual([33n, 33n, 34n]);
});

test("empty calendar", () => {
  expect(allocate(100n, 0)).toEqual(null);
});
