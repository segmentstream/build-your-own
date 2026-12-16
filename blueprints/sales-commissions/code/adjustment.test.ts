import { expect, test } from "vitest";
import { adjustment } from "./adjustment";

test("first earning", () => {
  expect(adjustment(1000n, 500n, 0n)).toEqual(50n);
});

test("partial refund", () => {
  expect(adjustment(600n, 500n, 50n)).toEqual(-20n);
});

test("replay", () => {
  expect(adjustment(600n, 500n, 30n)).toEqual(0n);
});
