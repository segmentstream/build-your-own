import { expect, test } from "vitest";
import { splitCost } from "./split-cost";

test("rounding remainder", () => {
  expect(splitCost(101n, [1n, 1n])).toEqual({ shares: [50n, 50n], residual: 1n });
});

test("no usage", () => {
  expect(splitCost(100n, [0n])).toEqual({ shares: [0n], residual: 100n });
});
