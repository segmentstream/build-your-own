import { expect, test } from "vitest";
import { complete } from "./complete";

test("all required", () => {
  expect(complete(["a", "b"], ["a", "b"], true)).toEqual(true);
});

test("duplicate lesson", () => {
  expect(complete(["a", "b"], ["a", "a"], true)).toEqual(false);
});
