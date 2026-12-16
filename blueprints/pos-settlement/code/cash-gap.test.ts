import { expect, test } from "vitest";
import { cashGap } from "./cash-gap";

test("cash sale and return", () => {
  expect(cashGap(100n, [50n, -20n], 130n)).toEqual(0n);
});

test("short drawer", () => {
  expect(cashGap(100n, [50n], 140n)).toEqual(-10n);
});
