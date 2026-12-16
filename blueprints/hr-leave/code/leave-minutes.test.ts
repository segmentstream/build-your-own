import { expect, test } from "vitest";
import { leaveMinutes } from "./leave-minutes";

test("exclude holiday", () => {
  expect(leaveMinutes([240, 480, 0], new Set([1]))).toEqual(240);
});

test("invalid shift", () => {
  expect(leaveMinutes([-1], new Set())).toEqual(null);
});
