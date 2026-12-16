import { expect, test } from "vitest";
import { overlap } from "./overlap";

test("turnover day", () => {
  expect(overlap(1, 5, 5, 9)).toEqual(false);
});

test("conflicting leases", () => {
  expect(overlap(1, 6, 5, 9)).toEqual(true);
});
