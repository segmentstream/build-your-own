import { expect, test } from "vitest";
import { quoteTotal } from "./quote-total";

test("combine distinct SKUs in minor units", () => {
  expect(
    quoteTotal(
      [
        [2n, 3n, 100n],
        [1n, 1n, 50n],
      ],
      1,
      2,
    ),
  ).toEqual(250n);
});

test("insufficient units", () => {
  expect(quoteTotal([[2n, 1n, 100n]], 1, 2)).toEqual(null);
});

test("expiry boundary", () => {
  expect(quoteTotal([[1n, 1n, 100n]], 2, 2)).toEqual(null);
});
