import { expect, test } from "vitest";
import { remaining } from "./remaining";

test("partial order", () => {
  expect(remaining(10n, 4n, 1n)).toEqual(5n);
});

test("overdelivery", () => {
  expect(remaining(10n, 9n, 2n)).toEqual(null);
});
