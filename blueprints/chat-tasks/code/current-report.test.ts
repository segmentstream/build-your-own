import { expect, test } from "vitest";
import { currentReport } from "./current-report";

test("active attempt", () => {
  expect(currentReport(2, 2, "a", "a", false)).toEqual(true);
});

test("late attempt", () => {
  expect(currentReport(2, 1, "a", "a", false)).toEqual(false);
});

test("duplicate completion", () => {
  expect(currentReport(2, 2, "a", "a", true)).toEqual(false);
});
