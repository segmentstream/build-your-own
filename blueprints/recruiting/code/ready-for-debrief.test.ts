import { expect, test } from "vitest";
import { readyForDebrief } from "./ready-for-debrief";

test("panel ready", () => {
  expect(readyForDebrief(["a", "b"], ["a", "b"])).toEqual(true);
});

test("duplicate card", () => {
  expect(readyForDebrief(["a", "b"], ["a", "a"])).toEqual(false);
});
